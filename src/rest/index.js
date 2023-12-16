const Router = require('@koa/router');
const installBookRouter = require('./Book');
const installHealthRouter=require('./health');
const installUserRouter = require('./user');
const installCollectionRouter=require('./collection');
const installMovieRouter=require('./movie');

/**
 * Install all routes in the given Koa application.
 *
 * @param {Koa} app - The Koa application.
 */
module.exports = (app) => {
  const router = new Router({
    prefix: '/api',
  });

  installBookRouter(router);
  installHealthRouter(router);
  installUserRouter(router);
  installCollectionRouter(router);
  installMovieRouter(router);

  app.use(router.routes())
     .use(router.allowedMethods());
};
