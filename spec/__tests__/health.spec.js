const { withServer, login } = require('./supertest.setup'); 
const { testAuthHeader } = require('./common/auth');
const { tables } = require('../../src/data');
const globalSetup=require('../support/global.setup');
const globalTeardown = require('../support/globalTeardown');
const packageJson = require('../../package.json');


describe('Health', () => {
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
      authHeader = await login(request);
      
    });
    const url = '/api/health';
  
    describe('GET /api/health/ping', () => {

        it('should return pong', async () => {
          const response = await request.get(`${url}/ping`);
    
          expect(response.statusCode).toBe(200);
          expect(response.body).toEqual({
            pong: true,
          });
        });
    
        it('should 400 with unknown query parameters', async () => {
          const response = await request.get(`${url}/ping?invalid=true`);
    
          expect(response.statusCode).toBe(400);
          expect(response.body.code).toBe('VALIDATION_FAILED');
          expect(response.body.details.query).toEqual(jasmine.objectContaining({ invalid: jasmine.anything() }));
        });
      });
    
      describe('GET /api/health/version', () => {
    
        it('should return version from package.json', async () => {
          const response = await request.get(`${url}/version`);
    
          expect(response.statusCode).toBe(200);
          console.log('teazf',response.body)
          expect(response.body).toEqual({
            env: 'test',
            version: packageJson.version,
            name: packageJson.name,
          });
        });
    
        it('should 400 with unknown query parameters', async () => {
          const response = await request.get(`${url}/version?invalid=true`);
    
          expect(response.statusCode).toBe(400);
          expect(response.body.code).toBe('VALIDATION_FAILED');
          expect(response.body.details.query).toEqual(jasmine.objectContaining({ invalid: jasmine.anything() }));
        });
      });
    
      describe('General', () => {
    
        it('should return 404 when accessing invalid url', async () => {
          const response = await request.get('/invalid');
    
          expect(response.statusCode).toBe(404);
          expect(response.body).toEqual({
            code: 'NOT_FOUND',
            message: 'Unknown resource: /invalid',
          });
        });
    });
  afterAll(async () => {
    await globalTeardown();
  });
});
