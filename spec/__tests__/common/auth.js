// 👇 1
const testAuthHeader = (requestFactory) => {
    // 👇 2
    it('it should 401 when no authorization token provided', async () => {
      const response = await requestFactory();
      console.log('this shit aint working')

      console.log(response.statusCode)
  
      expect(response.statusCode).toBe(401);
      expect(response.body.code).toBe('UNAUTHORIZED');
      expect(response.body.message).toBe('You need to be signed in');
    });
  
    // 👇 3
    it('it should 401 when invalid authorization token provided', async () => {
      const response = await requestFactory().set(
        'Authorization',
        'INVALID TOKEN'
      );
  
      expect(response.statusCode).toBe(401);
      expect(response.body.code).toBe('UNAUTHORIZED');
      expect(response.body.message).toBe('Invalid authentication token');
    });
  };
  
  module.exports = {
    testAuthHeader,
  };
  