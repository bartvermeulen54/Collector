const Router = require('@koa/router');
const bookService = require('../service/book');
const validate = require('../core/validation'); 
const Joi = require('joi');
const {requireAuthentication}=require('../core/auth')

const getAllBooks = async (ctx) => {
  console.log(ctx.collectionId)
  // const { collectionId } = ctx.state.session;
  ctx.body = await bookService.getAll();
};
  getAllBooks.validationScheme = null;


const createBook = async (ctx) => {
  let publicationDate = ctx.request.body.publicationDate;
  if (publicationDate !== null) {
    publicationDate = new Date(publicationDate);
  }
 
  const newBook = await bookService.create({
    ...ctx.request.body,
    publicationDate: publicationDate,
  });
  ctx.status = 201;
  ctx.body = newBook;
};
createBook.validationScheme = {
  body: Joi.object({
    title: Joi.string().required(),
    genre: Joi.string().required(),
    author: Joi.string().required(),
    collectionId: Joi.number().integer().positive().required(),
    publicationDate: Joi.date().allow(null).optional(),
  }),
};

const getBookByCollectionId = async (ctx) => {
  ctx.body = await bookService.getByCollectionId(ctx.params.id);
  console.log(ctx.params.id);

};
getBookByCollectionId.validationScheme = {
  params: Joi.object({
    id: Joi.number().integer().positive(),
  }), 
};

const updateBook = async (ctx) => {
  console.log('ttezarest')

  ctx.body = await bookService.updateById(ctx.params.id, {
    ...ctx.request.body,
  });
};
updateBook.validationScheme={
  params: {
    id: Joi.number().integer().positive(),
  },
  body: { 
    title: Joi.string(),
    genre: Joi.string(),
    author: Joi.string(),
    collectionId: Joi.number().integer().positive(),
    publicationDate:Joi.date().allow(null)
  },
}

const deleteBook = async (ctx) => {
  await bookService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteBook.validationScheme={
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
    prefix: '/books',
  });
router.use(requireAuthentication);
  router.get('/', validate(getAllBooks.validationScheme),getAllBooks);
  router.get('/:id', validate(getBookByCollectionId.validationScheme), 
  getBookByCollectionId);
  // router.get('/:id')
  // router.get('/:genre',getBookByGenre);
  router.post('/', validate(createBook.validationScheme),createBook);
  router.put('/:id', validate(updateBook.validationScheme),updateBook);
  // router.put('/:id',updateBook);

  router.delete('/:id', validate(deleteBook.validationScheme),deleteBook);

  app.use(router.routes())
     .use(router.allowedMethods());
};
