const { withServer, login } = require('./supertest.setup'); // 👈 2 en 3
const { testAuthHeader } = require('./common/auth'); // 👈 5
const { tables } = require('../../src/data');
const globalSetup=require('../support/global.setup');
const globalTeardown = require('../support/globalTeardown');
// const {globalTeardown}=require('./globalTeardown');
// const globalSetup=require('../support/')
const dataToDelete = {
  books: [1, 2, 3],
  // users:[1,2,3,4,5,6,7,8,9,10],
  collections:[1,2,3,4,5,6,7,8,9,10]
};
const data = {
  // users: [{
  //   id: 1,
  //   name: 'Test User'
  // }], 
  collections:[{collectionBookId:1,collectionName:'test',id:1},{collectionBookId:2,collectionName:'test',id:2}],
  books: [{
    bookId: 2,
    title:'t',
    author:'a',
    genre:'g',
    collectionBookId:1
  },
  {
    bookId: 1,
    title:'e',
    author:'v',
    genre:'z',
    collectionBookId:1
  },
  {
    bookId: 3,
    title:'u',
    author:'i',
    genre:'o',
    collectionBookId:1

  }],
}
describe('books', () => {
  beforeAll(async () => {
    // Use the globalSetup function directly
    await globalSetup();
    console.log('it Wor""""ks???')
  });
  console.log('it Works???')
  let authHeader;
  let request;
  let knex;
  withServer(({
    supertest,
    knex: k,
  }) => {
    request = supertest;
    knex = k;
  });
  beforeAll(async () => {
    authHeader = await login(request); // 👈 3
    
  });
  const url = '/api/books';

//get all books test
describe('GET /api/books', () => {
    beforeAll(async () => {
      await knex(tables.collection_book).insert(data.collections);
      await knex(tables.book).insert(data.books);
      
    });
    afterAll(async () => {
      await knex(tables.book)
        .whereIn('bookId', dataToDelete.books)
        .delete();
        await knex(tables.collection_book)
        .whereIn('collectionBookId', dataToDelete.collections)
        .delete();
      
    });
    it('should 200 and return all books', async () => {
      const response = await request.get(url)
        .set('Authorization', authHeader);
      expect(response.status).toBe(200);
      expect(response.body.count).toBe(3);
      expect(response.body.books[1]).toEqual({
        bookId: 2,
        title:'t',
        author:'a',
        genre:'g',
        collectionBookId:1,
        publicationDate: null
      });
      expect(response.body.books[2]).toEqual({
        bookId: 3,
        title:'u',
        author:'i',
        genre:'o',
        collectionBookId:1,
        publicationDate: null
      });
    }); 

    it('should 400 when given an argument', async () => {
      const response = await request.get(`${url}?invalid=true`)
        .set('Authorization', authHeader);
      expect(response.statusCode).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.query).toEqual(Object({ invalid: [ Object({ type: 'object.unknown', message: '"invalid" is not allowed' }) ] }));
    });
    testAuthHeader(() => request.get(url))
  });

//get book with id test
describe('GET /api/books/:id', () => {
    beforeAll(async () => {
      await knex(tables.collection_book).insert(data.collections);
      await knex(tables.book).insert(data.books);
    });
    afterAll(async () => {
      await knex(tables.book)
        .whereIn('bookId', dataToDelete.books)
        .delete();
        await knex(tables.collection_book)
        .whereIn('collectionBookId', dataToDelete.collections)
        .delete();
    });
    it('should give the book with the given id', async () => {
        const response = await request.get(`${url}/${3}`)
        .set('Authorization', authHeader); // 👈 4

        expect(response.statusCode).toBe(200);
        expect(response.body.items).toEqual([{
          bookId: 3,
          title:'u',
          author:'i',
          genre:'o',
          collectionBookId:1,
          publicationDate: null
        }]);
    });
    it('should 404 when requesting not existing book', async () => {
      const response = await request.get(`${url}/5565`)
        .set('Authorization', authHeader);
      expect(response.statusCode).toBe(404);
      console.log(response.body)
      expect(response.body).toEqual({
        code: 'NOT_FOUND',
        message: 'No book with id 2 exists',
        details: {
          id: 1,
        },
      });
      expect(response.body.stack).toBeTruthy();
    });

    it('should 400 with invalid BOOK id', async () => {
      const response = await request.get(`${url}/invalid`)
        .set('Authorization', authHeader);

      expect(response.statusCode).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.params).toEqual( Object({ id: [ Object({ type: 'number.base', message: '"id" must be a number' }) ] }));
    });

    testAuthHeader(() => request.get(`${url}/65`));
  });


//   //post test om een nieuw boek te maken
//   describe('POST /api/books/', () => {
//     const booksToDelete = []; 
//     beforeAll(async () => {
//       // await knex(tables.user).insert(data.users);
//       await knex(tables.collection_book).insert(data.collections);
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         // await knex(tables.user)
//         // .whereIn('userId', dataToDelete.users)
//         // .delete();
//         await knex(tables.collection_book)
//         .whereIn('collectionBookId', dataToDelete.collections)
//         .delete();
//     });
//     it('should 201 and return the created book', async () => {
//       const response = await request.post(`${url}`)
//       .set('Authorization', authHeader)// 👈 4

//         .send({        
//           title:'test',
//           genre:'test2',
//           author:'test3',
//           collectionBookId:1,
//         });
//       expect(response.status).toBe(201);
//       expect(response.body.items[0].bookId).toBeTruthy();
//       expect(response.body.items[0].genre).toBe('test2');
//       expect(response.body.items[0].title).toBe('test'); 
//       expect(response.body.items[0].author).toBe('test3');
//       booksToDelete.push(response.body.bookId);
//     });
    

   
//   });
//   //put test om een boek aan te passen
//   describe('PUT /api/books/:id', () => {
//     beforeAll(async () => {
//       // await knex(tables.user).insert(data.users);
//       await knex(tables.collection_book).insert(data.collections);
//       await knex(tables.book).insert(data.books);
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         // await knex(tables.user)
//         // .whereIn('userId', dataToDelete.users)
//         // .delete();
//         await knex(tables.collection_book)
//         .whereIn('collectionBookId', dataToDelete.collections)
//         .delete();
//     });
//     it('should 200 and change the given book', async () => {
//       const response = await request.put(`${url}/1`)
//       .set('Authorization', authHeader) // 👈 4
//       .send({       
//           title:'test',
//           genre:'test2',
//           author:'test3',
//           collectionBookId:1,
//         });
//       expect(response.status).toBe(200);
//       expect(response.body.items[0].bookId).toBeTruthy(); 
//       expect(response.body.items[0].genre).toBe('test2'); 
//       expect(response.body.items[0].title).toBe('test'); 
//       expect(response.body.items[0].author).toBe('test3')
//     });

//   });

//   //Delete test om een boek te verwijderen
//   describe('DELETE /api/books/:id', () => {
//     beforeAll(async () => {
//       // await knex(tables.user).insert(data.users);
//       await knex(tables.collection_book).insert(data.collections);
//       await knex(tables.book).insert(data.books);
//     });
//     afterAll(async () => {
//       await knex(tables.book)
//         .whereIn('bookId', dataToDelete.books)
//         .delete();
//         // await knex(tables.user)
//         // .whereIn('userId', dataToDelete.users)
//         // .delete();
//         await knex(tables.collection_book)
//         .whereIn('collectionBookId', dataToDelete.collections)
//         .delete();
//     });
//     it('should 204 and delete the given book', async () => {
//       const response = await request.delete(`${url}/1`)
//       .set('Authorization', authHeader); // 👈 4

// console.log(response.status)
// console.log(tables.book)
//       expect(response.status).toBe(204);
//       expect(response.body).toEqual({});
//     });
   

//   });
afterAll(async()=>{
  await globalTeardown();
})
});

