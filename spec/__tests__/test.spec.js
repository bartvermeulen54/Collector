// const { withServer, login } = require('./supertest.setup'); 
// const { testAuthHeader } = require('./common/auth');
// const { tables } = require('../../src/data');
// const globalSetup=require('../support/global.setup');
// const globalTeardown = require('../support/globalTeardown');
// // const {globalTeardown}=require('./globalTeardown');
// // const globalSetup=require('../support/')
// const dataToDelete = {
//   books: [1, 2, 3, 4, 5],
//   // users:[1,2,3,4,5,6,7,8,9,10],
//   collections:[1,2,3,4,5,6,7,8,9,10]
// };
// const data = {
//   // users: [{
//   //   id: 1,
//   //   name: 'Test User'
//   // }], 
//   collections:[{collectionId:1,collectionName:'test',userId:"ezaf",collectionType:'book'},{collectionId:2,collectionName:'test',userId:"azef",collectionType:'book'}],
//   books: [{
//     bookId: 2,
//     title:'t',
//     author:'a',
//     genre:'g',
//     collectionId:1,
//     publicationDate:new Date(2023, 0, 1),
//   },
//   {
//     bookId: 1,
//     title:'e',
//     author:'v',
//     genre:'z',
//     collectionId:1,
//     publicationDate:new Date(1999, 10, 5),

//   },
//   {
//     bookId: 3,
//     title:'u',
//     author:'i',
//     genre:'o',
//     collectionId:1,
//     publicationDate:new Date(2019, 0, 1),


//   }],
// }
// describe('books', () => {
//   beforeAll(async () => {
//     // Use the globalSetup function directly
//     await globalSetup();
//     console.log('it Wor""""ks???')
//   });
//   console.log('it Works???')
//   let authHeader;
//   let request;
//   let knex;
//   withServer(({
//     supertest,
//     knex: k,
//   }) => {
//     request = supertest;
//     knex = k;
//   });
//   beforeAll(async () => {
//     authHeader = await login(request);
    
//   });
//   const url = '/api/books';

// //get all books test
// describe('GET /api/books', () => {
//     beforeAll(async () => {
//       await knex(tables.collection).insert(data.collections);
//       await knex(tables.book).insert(data.books);
      
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();
      
//     });
//     it('should 200 and return all books', async () => {
//       const response = await request.get(url)
//         .set('Authorization', authHeader);
//       expect(response.status).toBe(200);
//       // expect(response.body.count).toBe(3);
//       expect(response.body.books[1]).toEqual({
//         bookId: 2,
//         title:'t',
//         author:'a',
//         genre:'g',
//         collectionId:1,
//         publicationDate: '2022-12-31T23:00:00.000Z'
//       });
//       expect(response.body.books[2]).toEqual({
//         bookId: 3,
//         title:'u',
//         author:'i',
//         genre:'o',
//         collectionId:1,
//         publicationDate: '2018-12-31T23:00:00.000Z'
//       });
//     }); 

//     it('should 400 when given an argument', async () => {
//       const response = await request.get(`${url}?invalid=true`)
//         .set('Authorization', authHeader);
//       expect(response.statusCode).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.query).toEqual(Object({ invalid: [ Object({ type: 'object.unknown', message: '"invalid" is not allowed' }) ] }));
//     });
//     testAuthHeader(() => request.get(url))
//   });

// //get books with collectionId test
// describe('GET /api/books/:id', () => {
//     beforeAll(async () => {
//       await knex(tables.collection).insert(data.collections);
//       await knex(tables.book).insert(data.books);
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();
//     });
//     it('should give the books with the given collectionId', async () => {
//         const response = await request.get(`${url}/1`)
//         .set('Authorization', authHeader);
//         expect(response.statusCode).toBe(200);
//         expect(response.body).toEqual({books:[
//           {
//             bookId: 1,
//             author: 'v',
//             title: 'e',
//             genre: 'z',
//             publicationDate: '1999-11-04T23:00:00.000Z',
//             collectionId: 1
//           },
//           {
//             bookId: 2,
//             author: 'a',
//             title: 't',
//             genre: 'g',
//             publicationDate: '2022-12-31T23:00:00.000Z',
//             collectionId: 1
//           },
//           {
//             bookId: 3,
//             author: 'i',
//             title: 'u',
//             genre: 'o',
//             publicationDate: '2018-12-31T23:00:00.000Z',
//             collectionId: 1
//           }
//         ]});
//     });
//     it('should 404 when requesting books without existing collectionId', async () => {
//       const response = await request.get(`${url}/5565`)
//         .set('Authorization', authHeader);
//       expect(response.statusCode).toBe(404);
      
//       const expectedResponse = {
//         code: 'NOT_FOUND',
//         message: 'There are no books with collectionId 5565',
//         details: {
//           id: 5565,
         
//         },
//       };
//       expect(response.body).toEqual(jasmine.objectContaining(expectedResponse));
//       expect(response.body.stack).toBeTruthy();
//     });

//     it('should 400 with invalid BOOK id', async () => {
//       const response = await request.get(`${url}/invalid`)
//         .set('Authorization', authHeader);

//       expect(response.statusCode).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.params).toEqual( Object({ id: [ Object({ type: 'number.base', message: '"id" must be a number' }) ] }));
//     });

//     testAuthHeader(() => request.get(`${url}/65`));
//   });


//   //post test om een nieuw boek te maken
//   describe('POST /api/books/', () => {
//     console.log('postTest?ù')
//     let createdBookId;   
//      beforeAll(async () => {
//       await knex(tables.collection).insert(data.collections);
//       await knex(tables.book).insert(data.books);
//       await knex.raw('ALTER TABLE book AUTO_INCREMENT = 1');
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();

//         const latestBook = await knex(tables.book)
//         .where({
//           title: 'test title',
//           genre: 'test2 genre',
//           author: 'test3 author',
//           collectionId: 1,
//         })
//         .orderBy('bookId', 'desc') // Order by bookId in descending order to get the latest book
//         .first();
    
//       if (latestBook) {
//         await knex(tables.book)
//           .where('bookId', latestBook.bookId)
//           .delete();
//       }
    
        
//     });
//     it('should 201 and return the id of the created book', async () => {
//       const response = await request.post(`${url}`)
//       .set('Authorization', authHeader)
//         .send({        
//           title:'test title',
//           genre:'test2 genre',
//           author:'test3 author',
//           collectionId:1,
//         });
//         // console.log(response.body)
//       expect(response.status).toBe(201);
//        console.log('eaz',response.body)
      
//        expect(response.body[5]).toBe(4);
//       expect(response.body[2]).toBe('test2 genre');
//       expect(response.body[1]).toBe('test title'); 
//       expect(response.body[0]).toBe('test3 author');
//       expect(response.body[3]).toBe(1);
//       expect(response.body[4]).toBe(null);
//       createdBookId = response.body[5];    
//     console.log('id',createdBookId)});

//     it('should return 400 with validation error for missing title', async () => {
//       const response = await request.post(`${url}`)
//         .set('Authorization', authHeader)
//         .send({
//           genre: 'test2 genre',
//           author: 'test3 author',
//           collectionId: 1,
//         });
  
//       expect(response.status).toBe(400);
//       console.log('error',response.body)
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.title[0]).toEqual({ type: 'any.required', message: '"title" is required' });
//     });
//     it('should return 400 with validation error for missing genre', async () => {
//       const response = await request.post(`${url}`)
//         .set('Authorization', authHeader)
//         .send({
//           title: 'test title',
//           author: 'test3 author',
//           collectionId: 1,
//         });
  
//       expect(response.status).toBe(400);
//       console.log('error',response.body)
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.genre[0]).toEqual({ type: 'any.required', message: '"genre" is required' });
//     });
//     it('should return 400 with validation error for missing author', async () => {
//       const response = await request.post(`${url}`)
//         .set('Authorization', authHeader)
//         .send({
//           genre: 'test2 genre',
//           title: 'test3 author',
//           collectionId: 1,
//         });
  
//       expect(response.status).toBe(400);
//       console.log('error',response.body)
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.author[0]).toEqual({ type: 'any.required', message: '"author" is required' });
//     });
  
//     it('should return 400 with validation error for invalid genre', async () => {
//       const response = await request.post(`${url}`)
//         .set('Authorization', authHeader)
//         .send({
//           title: 'test title',
//           genre: 5,
//           author: 'test3 author',
//           collectionId: 1,
//         });
  
//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.genre[0]).toEqual({ type: 'string.base', message: '"genre" must be a string' });
//     });
    
//     testAuthHeader(() => request.get(`${url}/65`));

   
//   });
//   //put test om een boek aan te passen
//   describe('PUT /api/books/:id', () => {
//     beforeAll(async () => {
//       // await knex(tables.user).insert(data.users);
//       await knex(tables.collection).insert(data.collections);
//       await knex(tables.book).insert(data.books);
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         // await knex(tables.user)
//         // .whereIn('userId', dataToDelete.users)
//         // .delete();
//         await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();
//     });
//     it('should return 200 and update the given book', async () => {
//       const response = await request.put(`${url}/1`)
//       .set('Authorization', authHeader)
//       .send({       
//           title:'title',
//           genre:'genre',
//           author:'author',
//           collectionId:1,
//           publicationDate:new Date(2021, 4, 8),
//         });
//         console.log(response.body)
//       expect(response.status).toBe(200);
//       expect(response.body[0]).toBeTruthy(); 
//       expect(response.body[0]).toBe('title'); 
//       expect(response.body[1]).toBe('genre'); 
//       expect(response.body[2]).toBe('author')
//       expect(response.body[3]).toBe(1)
//       expect(response.body[4]).toBe('2021-05-07T22:00:00.000Z')

//     });
//     it('should return 404 when updating a non-existent book', async () => {
  
//       const response = await request.put(`${url}/1500`)
//         .set('Authorization', authHeader)
//         .send({
//           title: 'Updated Title',
//           genre: 'Updated Genre',
//           author: 'Updated Author',
//           collectionId: 1,
//           publicationDate: new Date(2023, 0, 1),
//         });
//         console.log('code',response.status)
  
//       expect(response.status).toBe(404);
//       expect(response.body.code).toBe('NOT_FOUND');
//       expect(response.body.message).toBe(`Book with ID 1500 not found`);
//       expect(response.body.stack).toBeTruthy();

//     });
//     it('should return 400 with validation error for invalid genre when updating a book', async () => {
//       const response = await request.put(`${url}/1`)
//         .set('Authorization', authHeader)
//         .send({
//           title: 'Updated Title',
//           genre: 123,
//           author: 'Updated Author',
//           collectionId: 1,
//           publicationDate: new Date(2023, 0, 1),
//         });
  
//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.genre[0]).toEqual({ type: 'string.base', message: '"genre" must be a string' });
//     });
//     it('should return 400 with validation error for invalid title when updating a book', async () => {
//       const response = await request.put(`${url}/1`)
//         .set('Authorization', authHeader)
//         .send({
//           title: 5,
//           genre: 'Updated genre',
//           author: 'Updated Author',
//           collectionId: 1,
//           publicationDate: new Date(2023, 0, 1),
//         });
  
//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.title[0]).toEqual({ type: 'string.base', message: '"title" must be a string' });
//     });
//     it('should return 400 with validation error for invalid author when updating a book', async () => {
//       const response = await request.put(`${url}/1`)
//         .set('Authorization', authHeader)
//         .send({
//           title: 'Updated Title',
//           genre: 'Updated Genre',
//           author: 5,
//           collectionId: 1,
//           publicationDate: new Date(2023, 0, 1),
//         });
  
//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.author[0]).toEqual({ type: 'string.base', message: '"author" must be a string' });
//     });
//     it('should return 400 with validation error for invalid PublicationDate when updating a book', async () => {
//       const response = await request.put(`${url}/1`)
//         .set('Authorization', authHeader)
//         .send({
//           title: 'Updated Title',
//           genre: 123,
//           author: 'Updated Author',
//           collectionId: 1,
//           publicationDate: 'new Date(2023, 0, 1)',
//         });
  
//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.publicationDate[0]).toEqual({ type: 'date.base', message: '"publicationDate" must be a valid date' });
//     });
  
//     testAuthHeader(() => request.get(`${url}/65`));
  

//   });

//   //Delete test om een boek te verwijderen
//   describe('DELETE /api/books/:id', () => {
//     beforeAll(async () => {
//       // await knex(tables.user).insert(data.users);
//       await knex(tables.collection).insert(data.collections);
//       await knex(tables.book).insert(data.books);
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         // await knex(tables.user)
//         // .whereIn('userId', dataToDelete.users)
//         // .delete();
//         await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();
//     });
//     it('should return 204 and delete the given book', async () => {
//       const response = await request.delete(`${url}/1`)
//       .set('Authorization', authHeader); 

// console.log(response.status)
// console.log(tables.book)
//       expect(response.status).toBe(204);
//       expect(response.body).toEqual({});
//     });
//     it('should return 404 when deleting a non-existent book', async () => {
//       const response = await request.delete(`${url}/1500`)
//         .set('Authorization', authHeader);
  
//       expect(response.status).toBe(404);
//       expect(response.body.code).toBe('NOT_FOUND');
//       expect(response.body.message).toBe(`Book with ID 1500 not found`);
//       expect(response.body.stack).toBeTruthy();
//     });
  
//     it('should return 400 with validation error for invalid BOOK id when deleting a book', async () => {
//       const response = await request.delete(`${url}/invalid`)
//         .set('Authorization', authHeader);
  
//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.params).toEqual({ id: [ { type: 'number.base', message: '"id" must be a number' } ] });
//     });
  
//     testAuthHeader(() => request.get(`${url}/65`));
   

//   });
// afterAll(async()=>{
//   await globalTeardown();
// })
// });

