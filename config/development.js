module.exports = {
  log: {
    level: 'silly',
    disabled: false,
  },
  cors: { 
    origins: ['http://localhost:5173'], 
    maxAge: 3 * 60 * 60, 
  },database: {
    client: 'mysql',
    host: 'vichogent.be',
    port: 40043,
    name: '212929bv',
    username: '212929bv',
    password:'',
    
    
  }, auth: {
    jwt: {
      secret: 'eenveeltemoeilijksecretdatniemandooitzalradenandersisdesitegehacked',
      expirationInterval: 60 * 60 * 1000, // ms (1 hour)
      issuer: 'http://localhost:9000',
      audience: 'http://localhost:5173/',
    },
    argon: {
      saltLength: 16,
      hashLength: 32,
      timeCost: 6,
      memoryCost: 2 ** 17,
    },
  },
};
