const Router = require('@koa/router');
const movieService = require('../service/movie');
const validate = require('../core/validation');
const Joi = require('joi'); 
const {requireAuthentication}=require('../core/auth')

/**
 * Get all movies.
 *
 * @param {object} user - User to save.
 * @param {string} [user.name] - Name of the user.
 * @param {string} [user.password] - Password of the user.
 * @param {string} [user.email] - Email of the user.
 */
const getAllMovies = async (ctx) => {
  console.log(ctx.collectionId)
  ctx.body = await movieService.getAll();
};
  getAllMovies.validationScheme = null;


const createMovie = async (ctx) => {
  let releaseDate = ctx.request.body.releaseDate;
  if (releaseDate !== null) {
    releaseDate = new Date(releaseDate);
  }
 
  const newMovie = await movieService.create({
    ...ctx.request.body,
    releaseDate: releaseDate,
  });
  ctx.status = 201;
  ctx.body = newMovie;
};
createMovie.validationScheme = {
  body: { 
    title: Joi.string().required(),
    genre: Joi.string().required(),
    director: Joi.string().required(),
    collectionId: Joi.number().integer().positive(),
    releaseDate: Joi.date().allow(null).optional(),

  },
};

const getMovieByCollectionId = async (ctx) => {
  ctx.body = await movieService.getByCollectionId(ctx.params.id);
  console.log(ctx.params.id);

};
getMovieByCollectionId.validationScheme = {
  params: Joi.object({
    id: Joi.number().integer().positive(),
  }),
};

const updateMovie = async (ctx) => {

  ctx.body = await movieService.updateById(ctx.params.id, {
    ...ctx.request.body,
  });
};
updateMovie.validationScheme={
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    title: Joi.string(),
    genre: Joi.string(),
    director: Joi.string(),
    collectionId: Joi.number().integer().positive(),
    releaseDate:Joi.date().allow(null)

  },
}
const deleteMovie = async (ctx) => {
  await movieService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteMovie.validationScheme={
  params: {
    id: Joi.number().integer().positive(),
  },
}

/**
 * Install transaction routes in the given router.
 *
 * @param {Router} app - The parent router.
 */
module.exports = (app) => {
  const router = new Router({
    prefix: '/movies',
  });
router.use(requireAuthentication);
  router.get('/', validate(getAllMovies.validationScheme),getAllMovies);
  router.get('/:id', validate(getMovieByCollectionId.validationScheme), 
  getMovieByCollectionId);
  router.post('/', validate(createMovie.validationScheme),createMovie);
  router.put('/:id', validate(updateMovie.validationScheme),updateMovie);
  router.delete('/:id', validate(deleteMovie.validationScheme),deleteMovie);

  app.use(router.routes())
     .use(router.allowedMethods());
};
