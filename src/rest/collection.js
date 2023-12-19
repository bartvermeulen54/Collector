const Router = require('@koa/router');
const collectionService = require('../service/collection');
const validate = require('../core/validation'); 
const Joi = require('joi'); 
const {requireAuthentication}=require('../core/auth')

const getAllCollections = async (ctx) => {
  const { userId } = ctx.state.session;
  console.log('sessioneee',ctx.state.session)
  console.log('userddd',userId)
  ctx.body = await collectionService.getAll(userId);}
getAllCollections.validationScheme = null;


const createCollection = async (ctx) => {
  const newCollection = await collectionService.create({
    ...ctx.request.body,
  });
  ctx.status = 201;
  ctx.body = newCollection;
};
createCollection.validationScheme = {
  body: { 
    collectionName: Joi.string().required(),
    collectionType: Joi.string().valid('book', 'movie').required(),
    userId: Joi.string(),
  },
};

const getCollectionById = async (ctx) => {
  ctx.body = await collectionService.getById(ctx.params.id);

};
getCollectionById.validationScheme = {
  params: Joi.object({
    id: Joi.number().integer().positive(),
  }), 
};

const updateCollection = async (ctx) => {
  ctx.body = await collectionService.updateById(ctx.params.id, {
    ...ctx.request.body,
  });
};


updateCollection.validationScheme={
  params: {
    id: Joi.number().integer().positive(),
  },
  body: { 
    collectionName: Joi.string(),
    collectionType: Joi.string(),
    userId: Joi.string(),
  },
}

const deleteCollection = async (ctx) => {
  await collectionService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteCollection.validationScheme={
  params: {
    id: Joi.number().integer().positive(),
  },
}

/**
 * Install collection routes in the given router.
 *
 * @param {Router} app - The parent router.
 */
module.exports = (app) => {
  const router = new Router({
    prefix: '/collections',
  });
router.use(requireAuthentication);
  router.get('/', validate(getAllCollections.validationScheme),getAllCollections);
  router.get('/:id', validate(getCollectionById.validationScheme), 
  getCollectionById);
  router.post('/', validate(createCollection.validationScheme),createCollection);
  router.put('/:id', validate(updateCollection.validationScheme),updateCollection);
  router.delete('/:id', validate(deleteCollection.validationScheme),deleteCollection);

  app.use(router.routes())
     .use(router.allowedMethods());
};
