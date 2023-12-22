const { withServer, login } = require('./supertest.setup');
const { testAuthHeader } = require('./common/auth');
const { tables } = require('../../src/data');
const globalSetup = require('../support/global.setup');
const globalTeardown = require('../support/globalTeardown');

const dataToDelete = {
  movies: [1, 2, 3],
  collections: [1, 2],
};

const data = {
  collections: [
    { collectionId: 1, collectionName: 'test', userId: 'ezaf', collectionType: 'movie' },
    { collectionId: 2, collectionName: 'test', userId: 'azef', collectionType: 'movie' }
  ],
  movies: [
    {
      movieId: 2,
      title: 'Inception',
      director: 'Christopher Nolan',
      genre: 'Sci-Fi',
      collectionId: 1,
      releaseDate: new Date(2023, 0, 1),
    },
    {
      movieId: 1,
      title: 'The Shawshank Redemption',
      director: 'Frank Darabont',
      genre: 'Drama',
      collectionId: 1,
      releaseDate: new Date(2018, 0, 1),
    },
    {
      movieId: 3,
      title: 'The Dark Knight',
      director: 'Christopher Nolan',
      genre: 'Action',
      collectionId: 1,
      releaseDate: new Date(1995, 4, 2),
    },
  ],
};

describe('movies', () => {
  beforeAll(async () => {
    await globalSetup();
  });

  let authHeader;
  let request;
  let knex;

  withServer(({ supertest, knex: k }) => {
    request = supertest;
    knex = k;
  });

  beforeAll(async () => {
    authHeader = await login(request);
  });

  const url = '/api/movies';

  // get all movies test
  describe('GET /api/movies', () => {
    beforeAll(async () => {
      await knex(tables.collection).insert(data.collections);
      await knex(tables.movie).insert(data.movies);
    });

    afterAll(async () => {
      await knex(tables.movie)
        .whereIn('movieId', dataToDelete.movies)
        .delete();
      await knex(tables.collection)
        .whereIn('collectionId', dataToDelete.collections)
        .delete();
    });

    it('should 200 and return all movies', async () => {
      const response = await request.get(url)
        .set('Authorization', authHeader);

      expect(response.status).toBe(200);
      expect(response.body.movies[2]).toEqual({
        movieId: 1,
        title: 'The Shawshank Redemption',
        director: 'Frank Darabont',
        genre: 'Drama',
        collectionId: 1,
        releaseDate: '2017-12-31T23:00:00.000Z'
      });
      expect(response.body.movies[0]).toEqual({
        movieId: 2,
        title: 'Inception',
        director: 'Christopher Nolan',
        genre: 'Sci-Fi',
        collectionId: 1,
        releaseDate: '2022-12-31T23:00:00.000Z'
      },);
    });

    it('should 400 when given an argument', async () => {
      const response = await request.get(`${url}?invalid=true`)
        .set('Authorization', authHeader);

      expect(response.statusCode).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.query).toEqual(Object({ invalid: [Object({ type: 'object.unknown', message: '"invalid" is not allowed' })] }));
    });

    testAuthHeader(() => request.get(url));
  });

  // get movies with collectionId test
  describe('GET /api/movies/:id', () => {
    beforeAll(async () => {
      await knex(tables.collection).insert(data.collections);
      await knex(tables.movie).insert(data.movies);
    });

    afterAll(async () => {
      await knex(tables.movie)
        .whereIn('movieId', dataToDelete.movies)
        .delete();
      await knex(tables.collection)
        .whereIn('collectionId', dataToDelete.collections)
        .delete();
    });

    it('should give the movies with the given collectionId', async () => {
      const response = await request.get(`${url}/1`)
        .set('Authorization', authHeader);

      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        movies: [
          {
            movieId: 1,
            title: 'The Shawshank Redemption',
            director: 'Frank Darabont',
            genre: 'Drama',
            releaseDate:  '2017-12-31T23:00:00.000Z',
            collectionId: 1
          },
          {
            movieId: 2,
            title: 'Inception',
            director: 'Christopher Nolan',
            genre: 'Sci-Fi',
            releaseDate: '2022-12-31T23:00:00.000Z',
            collectionId: 1
          },
          {
            movieId: 3,
            title: 'The Dark Knight',
            director: 'Christopher Nolan',
            genre: 'Action',
            releaseDate: '1995-05-01T22:00:00.000Z',
            collectionId: 1
          }
        ]
      });
    });

    it('should 200 when requesting movies without an existing collectionId and give empty object', async () => {
      const response = await request.get(`${url}/5565`)
        .set('Authorization', authHeader);

        expect(response.statusCode).toBe(200);
        const expectedResponse = {};
        expect(response.body).toEqual(jasmine.objectContaining(expectedResponse));
    });

    it('should 400 with an invalid MOVIE id', async () => {
      const response = await request.get(`${url}/invalid`)
        .set('Authorization', authHeader);

      expect(response.statusCode).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.params).toEqual({ id: [Object({ type: 'number.base', message: '"id" must be a number' })] });
    });

    testAuthHeader(() => request.get(`${url}/65`));
  });

 // post test to create a new movie
 describe('POST /api/movies/', () => {
    let createdMovieId;

    beforeAll(async () => {
      await knex(tables.collection).insert(data.collections);
      await knex(tables.movie).insert(data.movies);
      await knex.raw('ALTER TABLE movie AUTO_INCREMENT = 1');
    });

    afterAll(async () => {
      await knex(tables.movie)
        .whereIn('movieId', dataToDelete.movies)
        .delete();
      await knex(tables.collection)
        .whereIn('collectionId', dataToDelete.collections)
        .delete();

      const latestMovie = await knex(tables.movie)
        .where({
          title: 'test title',
          genre: 'test2 genre',
          director: 'test3 director',
          collectionId: 1,
        })
        .orderBy('movieId', 'desc')
        .first();

      if (latestMovie) {
        await knex(tables.movie)
          .where('movieId', latestMovie.movieId)
          .delete();
      }
    });

    it('should 201 and return the id of the created movie', async () => {
      const response = await request.post(`${url}`)
        .set('Authorization', authHeader)
        .send({
          title: 'test title',
          genre: 'test2 genre',
          director: 'test3 director',
          collectionId: 1,
        });

      expect(response.status).toBe(201);
      expect(response.body[5]).toBe(4);
      expect(response.body[2]).toBe('test2 genre');
      expect(response.body[1]).toBe('test title');
      expect(response.body[0]).toBe('test3 director');
      expect(response.body[3]).toBe(1);
      expect(response.body[4]).toBe(null);
      createdMovieId = response.body[5];
    });

    it('should return 400 when trying to create a movie without required fields', async () => {
        const response = await request.post(`${url}`)
          .set('Authorization', authHeader)
          .send({});
    
        expect(response.status).toBe(400);
      });
    
      it('should return 400 with validation error for missing title', async () => {
        const response = await request.post(`${url}`)
          .set('Authorization', authHeader)
          .send({
            genre: 'test2 genre',
            director: 'test3 director',
            collectionId: 1,
          });
    
        expect(response.status).toBe(400);
        expect(response.body.code).toBe('VALIDATION_FAILED');
        expect(response.body.details.body.title[0]).toEqual({ type: 'any.required', message: '"title" is required' });
      });
    
      it('should return 400 with validation error for missing genre', async () => {
        const response = await request.post(`${url}`)
          .set('Authorization', authHeader)
          .send({
            title: 'test title',
            director: 'test3 director',
            collectionId: 1,
          });
    
        expect(response.status).toBe(400);
        expect(response.body.code).toBe('VALIDATION_FAILED');
        expect(response.body.details.body.genre[0]).toEqual({ type: 'any.required', message: '"genre" is required' });
      });
    
      it('should return 400 with validation error for missing director', async () => {
        const response = await request.post(`${url}`)
          .set('Authorization', authHeader)
          .send({
            title: 'test title',
            genre: 'test2 genre',
            collectionId: 1,
          });
    
        expect(response.status).toBe(400);
        expect(response.body.code).toBe('VALIDATION_FAILED');
        expect(response.body.details.body.director[0]).toEqual({ type: 'any.required', message: '"director" is required' });
      });
    
      it('should return 400 with validation error for invalid genre', async () => {
        const response = await request.post(`${url}`)
          .set('Authorization', authHeader)
          .send({
            title: 'test title',
            genre: 5,
            director: 'test3 director',
            collectionId: 1,
          });
    
        expect(response.status).toBe(400);
        expect(response.body.code).toBe('VALIDATION_FAILED');
        expect(response.body.details.body.genre[0]).toEqual({ type: 'string.base', message: '"genre" must be a string' });
      });
    
      testAuthHeader(() => request.get(`${url}/65`));
    });

  // put test to update a movie
describe('PUT /api/movies/:id', () => {
    beforeAll(async () => {
      await knex(tables.collection).insert(data.collections);
      await knex(tables.movie).insert(data.movies);
    });
  
    afterAll(async () => {
      await knex(tables.movie)
        .whereIn('movieId', dataToDelete.movies)
        .delete();
      await knex(tables.collection)
        .whereIn('collectionId', dataToDelete.collections)
        .delete();
    });
  
    it('should return 200 and update the given movie', async () => {
      const response = await request.put(`${url}/1`)
        .set('Authorization', authHeader)
        .send({
          title: 'title',
          genre: 'genre',
          director: 'director',
          collectionId: 1,
          releaseDate: new Date(2021, 4, 8),
        });
      expect(response.status).toBe(200);
      expect(response.body[0]).toBeTruthy();
      expect(response.body[0]).toBe('genre');
      expect(response.body[1]).toBe('title');
      expect(response.body[2]).toBe('director');
      expect(response.body[3]).toBe(1);
      expect(response.body[4]).toBe('2021-05-07T22:00:00.000Z');
    });
  
    it('should return 400 when trying to update a movie with invalid date', async () => {
      const response = await request.put(`${url}/1`)
        .set('Authorization', authHeader)
        .send({
          title: 'title',
          genre: 'genre',
          director: 'director',
          collectionId: 1,
          releaseDate: 'invalid-date',
        });
  
      expect(response.status).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.body.releaseDate[0]).toEqual({ type: 'date.base', message: '"releaseDate" must be a valid date' });
    });
  
    it('should return 400 when trying to update a movie with missing required fields', async () => {
      const response = await request.put(`${url}/1`)
        .set('Authorization', authHeader)
        .send({});
  
      expect(response.status).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.body.title[0]).toEqual({ type: 'any.required', message: '"title" is required' });
      expect(response.body.details.body.genre[0]).toEqual({ type: 'any.required', message: '"genre" is required' });
      expect(response.body.details.body.director[0]).toEqual({ type: 'any.required', message: '"director" is required' });
      expect(response.body.details.body.collectionId[0]).toEqual({ type: 'any.required', message: '"collectionId" is required' });
    });
  
    it('should return 400 when trying to update a movie with invalid genre', async () => {
      const response = await request.put(`${url}/1`)
        .set('Authorization', authHeader)
        .send({
          title: 'title',
          genre: 5,
          director: 'director',
          collectionId: 1,
          releaseDate: new Date(2021, 4, 8),
        });
  
      expect(response.status).toBe(400);
      expect(response.body.code).toBe('VALIDATION_FAILED');
      expect(response.body.details.body.genre[0]).toEqual({ type: 'string.base', message: '"genre" must be a string' });
    });
    it('should return 404 when updating a non-existent movie', async () => {
  
      const response = await request.put(`${url}/1500`)
        .set('Authorization', authHeader)
        .send({
          title: 'Updated Title',
          genre: 'Updated Genre',
          director: 'Updated Director',
          collectionId: 1,
          releaseDate: new Date(2023, 0, 1),
        });  
      expect(response.status).toBe(404);
      expect(response.body.code).toBe('NOT_FOUND');
      expect(response.body.message).toBe(`Movie with ID 1500 not found`);
      expect(response.body.stack).toBeTruthy();

    });
  
    testAuthHeader(() => request.get(`${url}/65`));
  });
// delete test to delete a movie
describe('DELETE /api/movies/:id', () => {
    beforeAll(async () => {
      await knex(tables.collection).insert(data.collections);
      await knex(tables.movie).insert(data.movies);
    });
  
    afterAll(async () => {
      await knex(tables.movie)
        .whereIn('movieId', dataToDelete.movies)
        .delete();
      await knex(tables.collection)
        .whereIn('collectionId', dataToDelete.collections)
        .delete();
    });
  
    it('should return 204 and delete the given movie', async () => {
      const response = await request.delete(`${url}/1`)
        .set('Authorization', authHeader);
  
      expect(response.status).toBe(204);
      expect(response.body).toEqual({});
    });
  
  
    it('should return 404 when attempting to delete a non-existent movie', async () => {
      const response = await request.delete(`${url}/999`)
        .set('Authorization', authHeader);
  
        expect(response.status).toBe(404);
        expect(response.body.code).toBe('NOT_FOUND');
        expect(response.body.message).toBe(`Movie with ID 999 not found`);
        expect(response.body.stack).toBeTruthy();
    });
  
    it('should return 400 when providing invalid parameters', async () => {
      const response = await request.delete(`${url}/invalid-id`)
        .set('Authorization', authHeader);
  
        expect(response.status).toBe(400);
        expect(response.body.code).toBe('VALIDATION_FAILED');
        expect(response.body.details.params).toEqual({ id: [ { type: 'number.base', message: '"id" must be a number' } ] });
    });
  });
  testAuthHeader(() => request.get(`${url}/65`));
  

  afterAll(async () => {
    await globalTeardown();
  });
});
