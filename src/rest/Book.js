const Router = require('@koa/router');
const bookService = require('../service/book');
const { create } = require('../repository/book');
const validate = require('../core/validation'); // 👈 1
const Joi = require('joi'); // 👈 1
const {requireAuthentication}=require('../core/auth')

const getAllBooks = async (ctx) => {
  console.log(ctx.params.collectionId)
  // const { collectionId } = ctx.state.session;
  ctx.body = await bookService.getAll();
};
  getAllBooks.validationScheme = null;


const createBook = async (ctx) => {
  const newBook = await bookService.create({
    ...ctx.request.body,
    // publicationDate: new Date(ctx.request.body.publicationDate),
  });
  ctx.status = 201;
  ctx.body = newBook;
};
createBook.validationScheme = {
  body: { // 👈 2
    title: Joi.string(),
    genre: Joi.string(),
    author: Joi.string(),
    collectionBookId: Joi.number().integer().positive(),
  },
};

const getBookById = async (ctx) => {
  ctx.body = await bookService.getById(ctx.params.id);

};
getBookById.validationScheme = {
  params: Joi.object({
    id: Joi.number().integer().positive(),
  }), // 👈 3
};

const updateBook = async (ctx) => {
  ctx.body = await bookService.updateById(ctx.params.id, {
    ...ctx.request.body,
  });
};
updateBook.validationScheme={
  params: {
    id: Joi.number().integer().positive(),
  },
  body: { // 👈 2
    title: Joi.string(),
    genre: Joi.string(),
    author: Joi.string(),
    collectionBookId: Joi.number().integer().positive(),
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
  router.get('/:id', validate(getBookById.validationScheme), // 👈 2
  getBookById);
  // router.get('/:genre',getBookByGenre);
  router.post('/', validate(createBook.validationScheme),createBook);
  router.put('/:id', validate(updateBook.validationScheme),updateBook);
  // router.put('/:id',updateBook);

  router.delete('/:id', validate(deleteBook.validationScheme),deleteBook);

  app.use(router.routes())
     .use(router.allowedMethods());
};
