const Router = require('@koa/router');
const Joi = require('joi');
const userService = require('../service/user');
const validate = require('../core/validation');
const { requireAuthentication, makeRequireRole } = require('../core/auth'); // 👈 2
const Role = require('../core/roles'); // 👈 4


const getAllUsers = async (ctx) => {
  const users = await userService.getAll();
  ctx.body = users;
};
getAllUsers.validationScheme = null;

const login = async (ctx) => {
    const { email, password } = ctx.request.body; // 👈 2
    const token = await userService.login(email, password); // 👈 3
    ctx.body = token; // 👈 4
  };
  login.validationScheme = { // 👈 5
    body: {
      email: Joi.string().email(),
      password: Joi.string(),
    },
  };

const register = async (ctx) => {
  const token = await userService.register(ctx.request.body);
  ctx.status = 200;
  ctx.body = token;
};
register.validationScheme = {
  body: {
    name: Joi.string().max(255),
    email: Joi.string().email(),
    password: Joi.string().min(8).max(30),
  },
};
const checkUserId = (ctx, next) => {
    const { userId, roles } = ctx.state.session;
    const { id } = ctx.params;
  
    // You can only get our own data unless you're an admin
    if (id !== userId && !roles.includes(Role.ADMIN)) {
      return ctx.throw(
        403,
        "You are not allowed to view this user's information",
        {
          code: 'FORBIDDEN',
        }
      );
    }
    return next();
  };

const getUserById = async (ctx) => {
  const user = await userService.getById(ctx.params.id);
  ctx.status = 200;
  ctx.body = user;
};
getUserById.validationScheme = {
  params: {
    id: Joi.string()
  },
};

const updateUserById = async (ctx) => {
  const user = await userService.updateById(ctx.params.id, ctx.request.body);
  ctx.status = 200;
  ctx.body = user;
  
};
updateUserById.validationScheme = {
  params: {
    id: Joi.string()
  },
  body: {
    name: Joi.string().max(255),
    password: Joi.string().min(8).max(30),

  },
};

const deleteUserById = async (ctx) => {
  await userService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteUserById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};


module.exports = function installUsersRoutes(app) {
    const router = new Router({
      prefix: '/users',
    });
  
    router.post('/login', validate(login.validationScheme), login); // 👈 1
    router.post('/register', validate(register.validationScheme), register); // 👈 1
  
    const requireAdmin = makeRequireRole(Role.ADMIN); // 👈 4
  
    router.get(
      '/',
      requireAuthentication,
      requireAdmin,
      validate(getAllUsers.validationScheme),
      getAllUsers
    ); 
    router.get(
      '/:id',
      requireAuthentication,
      validate(getUserById.validationScheme),
      checkUserId,
      getUserById
    ); 
    router.put(
      '/:id',
      requireAuthentication,
      validate(updateUserById.validationScheme),
      checkUserId,
      updateUserById
    ); 
    router.delete(
      '/:id',
      requireAuthentication,
      validate(deleteUserById.validationScheme),
      checkUserId,
      deleteUserById
    ); 
  
    app.use(router.routes())
      .use(router.allowedMethods());
  };