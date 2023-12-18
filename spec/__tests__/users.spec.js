const { withServer, login, loginAdmin } = require('./supertest.setup'); 
const { testAuthHeader } = require('./common/auth');
const { tables } = require('../../src/data');
const globalSetup=require('../support/global.setup');
const globalTeardown = require('../support/globalTeardown');
const Role = require('../../src/core/roles');


const dataToDelete = {
    users: ['ezafazfzmkjenf2213','ezaùf,az21z5','efza465462',]
  };
const data = {
  users: [{
    id: 'ezafazfzmkjenf2213',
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



describe('users', () => {
    beforeAll(async () => {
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
      authHeader = await loginAdmin(request);
      
    });
    const url = '/api/users';
  
//get Users test
  describe('GET /api/users', () => {

    beforeAll(async () => {
      await knex(tables.user).insert(data.users);
    });

    afterAll(async () => {
      await knex(tables.user)
        .whereIn('id', dataToDelete.users)
        .delete();
    });

    it('should 200 and return all users', async () => {
      const response = await request.get(url)
      .set('Authorization', authHeader);
      expect(response.statusCode).toBe(200);
      expect(response.body.items[2]).toEqual({
        id: 'ezafazfzmkjenf2213',
        name: 'User One',
        email:'Els@hogent.com',
        password_hash:'test',
        roles:Role.USER
      });
      expect(response.body.items[3]).toEqual({
        id: 'efza465462',
        name: 'User Three',
        email:'Tom@hotmail.com',
        password_hash:'test',
        roles:Role.USER
      },);
    });

    it('should 400 when given an argument', async () => {
      const response = await request.get(`${url}?invalid=true`)
      .set('Authorization', authHeader);

      expect(response.statusCode).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details).toBeDefined();

      expect(response.body.details.query).toBeDefined();
      expect(response.body.details.query).toEqual(jasmine.objectContaining({ invalid: jasmine.anything() }));
        });
  });

  describe('GET /api/user/:id', () => {

    beforeAll(async () => {
      await knex(tables.user).insert(data.users[0]);
    });

    afterAll(async () => {
      await knex(tables.user)
        .whereIn('id', dataToDelete.users)
        .delete();
    });

    it('should 200 and return the requested user', async () => {
      const response = await request.get(`${url}/ezafazfzmkjenf2213`)
      .set('Authorization', authHeader);
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({

        id: 'ezafazfzmkjenf2213',
        name: 'User One',
        email: 'Els@hogent.com',
        password_hash: 'test',
        roles: 'user'
      });
    });
        it('should 404 with not existing user', async () => {
      
          const response = await request.get(`${url}/${'test'}`)
          .set('Authorization', authHeader);

      
          expect(response.statusCode).toBe(404);
          expect(response.body).toEqual({
            code: 'NOT_FOUND',
            message: `No user with id ${'test'} exists`,
            details: {
              id: 'test',
            },
            stack: jasmine.any(String), 
          });
        });
    it('should 404 with invalid user id', async () => {
      const response = await request.get(`${url}/${1}`)
      .set('Authorization', authHeader);


      expect(response.statusCode).toBe(404);
      expect(response.body).toEqual({
        code: 'NOT_FOUND',
        message: `No user with id ${1} exists`,
        details: {
          id: '1',
        },
        stack: jasmine.any(String), 
      });
    });
  });

  //Users post test
  describe('POST /api/users/register', () => {

    const usersToDelete = [];

    afterAll(async () => {
      // Delete the update users
      await knex(tables.user)
        .whereIn('id', usersToDelete)
        .delete();
    });

    it('should 200 and return the updated user', async () => {
      const response = await request.post(`${url}/register`)
      .set('Authorization', authHeader)
        .send({
            name: 'User One',
            email:'Els@hogent.com',
            password:'testeazzzeaz',
        });
        console.log(response.body)

      expect(response.statusCode).toBe(200);
      expect(response.body.user.id).toBeTruthy();
      expect(response.body.user.name).toBe('User One');

      usersToDelete.push(response.body.user.id);
    });

    it('should 400 when missing name', async () => {
      const response = await request.post(`${url}/register`)
      .set('Authorization', authHeader)
        .send({
          email: 'register@hogent.be',
          password: '12345678',
        });

      expect(response.statusCode).toBe(400);
      expect(response.body).toEqual({
        code: 'VALIDATION_FAILED',
        message: `Validation failed, check details for more information`,
        details: Object({ body: Object({ name: [ Object({ type: 'any.required', message: '"name" is required' }) ] }) }),
        stack: jasmine.any(String)
    });
  });
});

  describe('PUT /api/users/:id', () => {

    beforeAll(async () => {
      await knex(tables.user).insert(data.users);
    });

    afterAll(async () => {
      // Delete the update users
      await knex(tables.user)
        .whereIn('id', dataToDelete.users)
        .delete();
    });

    it('should 200 and return the updated user', async () => {
      const response = await request.put(`${url}/efza465462`)
      .set('Authorization', authHeader) 
      .send({
          name: 'Changed name',
          password:'ezafazfeamkkjn'
        });
console.log(response.body)
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        id: 'efza465462',
        name: 'Changed name',
        email: 'Tom@hotmail.com',
        password_hash: 'test',
        roles: 'user'
      });
    });

    it('should 400 when missing name', async () => {
      const response = await request.put(`${url}/5`)
      .set('Authorization', authHeader) 
      .send({
          email: 'update.user@hogent.be',
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.body).toEqual(jasmine.objectContaining({ name: jasmine.anything() }));
    });

    it('should 404 with not existing user', async () => {
      const response = await request.put(`${url}/test`)
      .send({
        name:'faezfez',
        password:'zaeeeeeeee'
      })
      .set('Authorization', authHeader);
console.log(response.body)
      expect(response.statusCode).toBe(404);
      expect(response.body).toEqual({
        code: 'NOT_FOUND',
  message: 'No user with id test exists',
  details: { id: 'test' } ,
        stack: jasmine.any(String)
      });
      expect(response.body.stack).toBeTruthy();
    });
  });

  describe('DELETE /api/users/:id', () => {

    beforeAll(async () => {
      await knex(tables.user).insert(data.users[0]);
    });

    it('should 204 and return nothing', async () => {
      const response = await request.delete(`${url}/ezafazfzmkjenf2213`)
      .set('Authorization', authHeader);


      expect(response.statusCode).toBe(204);
      expect(response.body).toEqual({});
    });

    it('should 404 with number user id', async () => {
      const response = await request.get(`${url}/${15}`)
      .set('Authorization', authHeader);

      expect(response.statusCode).toBe(404);
      expect(response.body.code).toBe('NOT_FOUND');
      expect(response.body).toEqual({
        code: 'NOT_FOUND',
  message: 'No user with id 15 exists',
  details: { id: '15' },
        stack: jasmine.any(String)
      });
    });

    // it('should 400 with not existing user', async () => {
    //   const response = await request.delete(`${url}/test`)
    //   .set('Authorization', authHeader);

    //   expect(response.statusCode).toBe(400);
    //   expect(response.body).toEqual({
    //     code: 'VALIDATION_FAILED',
    //     message: 'An unexpected database error occurred',
    //     details: {},
    //     stack: jasmine.any(String)
    //   });
    //   expect(response.body.stack).toBeTruthy();
    // });
  });


afterAll(async()=>{
    await globalTeardown();
  })
});
