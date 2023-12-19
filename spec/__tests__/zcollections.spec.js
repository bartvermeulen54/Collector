const { withServer, login, loginAdmin } = require('./supertest.setup'); 
const { testAuthHeader } = require('./common/auth');
const { tables } = require('../../src/data');
const globalSetup = require('../support/global.setup');
const globalTeardown = require('../support/globalTeardown');
const Role = require('../../src/core/roles');

const dataToDelete = {
  collections: [1, 2, 3, 4, 5],
  users: ['ezafazfzmkjenf2213','ezaùf,az21z5','efza465462',]
};
const data = {
  collections: [
    { collectionId: 1, collectionName: 'test', userId: 'ezaf', collectionType: 'book' },
    { collectionId: 2, collectionName: 'test', userId: 'azef', collectionType: 'book' },
  ],
  users: [{
    id: 'ezaf',
    name: 'User One',
    email:'Els@hogent.com',
    password_hash:'test',
    roles:JSON.stringify(Role.USER)
  },
  {
    id: 'ezaùf,az21z5',
    name: 'User Two',
    email:'jonas@gmail.com',
    password_hash:'test',
    roles:JSON.stringify(Role.USER)

  },
  {
    id: 'efza465462',
    name: 'User Three',
    email:'Tom@hotmail.com',
    password_hash:'test',
    roles:JSON.stringify(Role.USER)
  }]
};

describe('collections', () => {
  beforeAll(async () => {
    console.log('does this go')
    await globalSetup();
    console.log('it Works???');
  });

  let authHeader;
  let request;
  let knex;
  withServer(({ supertest, knex: k }) => {
    request = supertest;
    knex = k;
  });

  beforeAll(async () => {
    authHeader = await loginAdmin(request);
  });

  const url = '/api/collections';

  // Get all collections test
  describe('GET /api/collections', () => {
    it('should 200 and return all collections', async () => { 
         
      const response = await request.get(`${url}`)
        .set('Authorization', authHeader)
        .send({userId:'ezaf'});

        // .send(ezaf);
  console.log('eazzaffeaz',response.body.details)
      // Assert the response status code
      expect(response.status).toBe(200);
  
      // Assert the response body or any other relevant data
      expect(response.body.collections[0]).toEqual({
        collectionId: 1,
        collectionName: 'test',
        userId: 'ezaf',
        collectionType: 'book',
      });
      expect(response.body.collections[1]).toEqual({
        collectionId: 2,
        collectionName: 'test',
        userId: 'azef',
        collectionType: 'book',
      });
    });
  

//     it('should 400 when given an argument', async () => {
//       const response = await request.get(`${url}?invalid=true`).set('Authorization', authHeader);
//       expect(response.statusCode).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.query).toEqual({
//         invalid: [{ type: 'object.unknown', message: '"invalid" is not allowed' }],
//       });
//     });

//     testAuthHeader(() => request.get(url));
//   });

//   // Get collection by ID test
//   describe('GET /api/collections/:id', () => {
//     beforeAll(async () => {
//       await knex(tables.collection).insert(data.collections);
//     });

//     afterAll(async () => {
//       await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();
//     });

//     it('should give the collection with the given ID', async () => {
//       const response = await request.get(`${url}/1`).set('Authorization', authHeader);
//       expect(response.statusCode).toBe(200);
//       expect(response.body).toEqual({
//         collections: [
//           {
//             collectionId: 1,
//             collectionName: 'test',
//             userId: 'ezaf',
//             collectionType: 'book',
//           },
//         ],
//       });
//     });

//     it('should 404 when requesting a collection with a non-existing ID', async () => {
//       const response = await request.get(`${url}/5565`).set('Authorization', authHeader);
//       expect(response.statusCode).toBe(404);

//       const expectedResponse = {
//         code: 'NOT_FOUND',
//         message: 'There is no collection with collectionId 5565',
//         details: {
//           id: 5565,
//         },
//       };
//       expect(response.body).toEqual(jasmine.objectContaining(expectedResponse));
//       expect(response.body.stack).toBeTruthy();
//     });

//     it('should 400 with an invalid ID', async () => {
//       const response = await request.get(`${url}/invalid`).set('Authorization', authHeader);

//       expect(response.statusCode).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.params).toEqual({
//         id: [{ type: 'number.base', message: '"id" must be a number' }],
//       });
//     });

//     testAuthHeader(() => request.get(`${url}/65`));
//   });

//   // Post collection test
//   describe('POST /api/collections/', () => {
//     let createdCollectionId;

//     beforeAll(async () => {
//       await knex(tables.collection).insert(data.collections);
//       await knex.raw('ALTER TABLE collection AUTO_INCREMENT = 1');
//     });

//     afterAll(async () => {
//       await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();

//       const latestCollection = await knex(tables.collection)
//         .where({
//           collectionName: 'test title',
//           userId: 'test2 user',
//           collectionType: 'test3 type',
//         })
//         .orderBy('collectionId', 'desc') // Order by collectionId in descending order to get the latest collection
//         .first();

//       if (latestCollection) {
//         await knex(tables.collection)
//           .where('collectionId', latestCollection.collectionId)
//           .delete();
//       }
//     });

//     it('should 201 and return the id of the created collection', async () => {
//       const response = await request.post(`${url}`).set('Authorization', authHeader).send({
//         collectionName: 'test title',
//         userId: 'test2 user',
//         collectionType: 'test3 type',
//       });

//       expect(response.status).toBe(201);
//       expect(response.body[3]).toBe('test title');
//       expect(response.body[4]).toBe('test2 user');
//       expect(response.body[5]).toBe('test3 type');
//       createdCollectionId = response.body[0];
//     });

//     it('should return 400 with validation error for missing collectionName', async () => {
//       const response = await request.post(`${url}`).set('Authorization', authHeader).send({
//         userId: 'test2 user',
//         collectionType: 'test3 type',
//       });

//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.collectionName[0]).toEqual({
//         type: 'any.required',
//         message: '"collectionName" is required',
//       });
//     });

//     it('should return 400 with validation error for missing userId', async () => {
//       const response = await request.post(`${url}`).set('Authorization', authHeader).send({
//         collectionName: 'test title',
//         collectionType: 'test3 type',
//       });

//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.userId[0]).toEqual({
//         type: 'any.required',
//         message: '"userId" is required',
//       });
//     });

//     it('should return 400 with validation error for missing collectionType', async () => {
//       const response = await request.post(`${url}`).set('Authorization', authHeader).send({
//         collectionName: 'test title',
//         userId: 'test2 user',
//       });

//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.collectionType[0]).toEqual({
//         type: 'any.required',
//         message: '"collectionType" is required',
//       });
//     });

//     testAuthHeader(() => request.get(`${url}/65`));
//   });

//   // Put collection test
//   describe('PUT /api/collections/:id', () => {
//     beforeAll(async () => {
//       await knex(tables.collection).insert(data.collections);
//     });

//     afterAll(async () => {
//       await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();
//     });

//     it('should return 200 and update the given collection', async () => {
//       const response = await request.put(`${url}/1`).set('Authorization', authHeader).send({
//         collectionName: 'updated title',
//         userId: 'updated user',
//         collectionType: 'updated type',
//       });

//       expect(response.status).toBe(200);
//       expect(response.body[3]).toBe('updated title');
//       expect(response.body[4]).toBe('updated user');
//       expect(response.body[5]).toBe('updated type');
//     });

//     it('should return 404 when updating a non-existent collection', async () => {
//       const response = await request.put(`${url}/1500`).set('Authorization', authHeader).send({
//         collectionName: 'Updated Title',
//         userId: 'Updated User',
//         collectionType: 'Updated Type',
//       });

//       expect(response.status).toBe(404);
//       expect(response.body.code).toBe('NOT_FOUND');
//       expect(response.body.message).toBe(`Collection with ID 1500 not found`);
//       expect(response.body.stack).toBeTruthy();
//     });

//     it('should return 400 with validation error for invalid userId when updating a collection', async () => {
//       const response = await request.put(`${url}/1`).set('Authorization', authHeader).send({
//         collectionName: 'Updated Title',
//         userId: 123,
//         collectionType: 'Updated Type',
//       });

//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.userId[0]).toEqual({
//         type: 'string.base',
//         message: '"userId" must be a string',
//       });
//     });

//     it('should return 400 with validation error for invalid collectionType when updating a collection', async () => {
//       const response = await request.put(`${url}/1`).set('Authorization', authHeader).send({
//         collectionName: 'Updated Title',
//         userId: 'Updated User',
//         collectionType: 123,
//       });

//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.body.collectionType[0]).toEqual({
//         type: 'string.base',
//         message: '"collectionType" must be a string',
//       });
//     });

//     testAuthHeader(() => request.get(`${url}/65`));
//   });

//   // Delete collection test
//   describe('DELETE /api/collections/:id', () => {
//     beforeAll(async () => {
//       await knex(tables.collection).insert(data.collections);
//     });

//     afterAll(async () => {
//       await knex(tables.collection)
//         .whereIn('collectionId', dataToDelete.collections)
//         .delete();
//     });

//     it('should return 204 and delete the given collection', async () => {
//       const response = await request.delete(`${url}/1`).set('Authorization', authHeader);

//       expect(response.status).toBe(204);
//       expect(response.body).toEqual({});
//     });

//     it('should return 404 when deleting a non-existent collection', async () => {
//       const response = await request.delete(`${url}/1500`).set('Authorization', authHeader);

//       expect(response.status).toBe(404);
//       expect(response.body.code).toBe('NOT_FOUND');
//       expect(response.body.message).toBe(`Collection with ID 1500 not found`);
//       expect(response.body.stack).toBeTruthy();
//     });

//     it('should return 400 with validation error for invalid ID when deleting a collection', async () => {
//       const response = await request.delete(`${url}/invalid`).set('Authorization', authHeader);

//       expect(response.status).toBe(400);
//       expect(response.body.code).toBe('VALIDATION_FAILED');
//       expect(response.body.details.params).toEqual({
//         id: [{ type: 'number.base', message: '"id" must be a number' }],
//       });
//     });

    testAuthHeader(() => request.get(`${url}/65`));
  });

  afterAll(async () => {
    await globalTeardown();
  });
});
