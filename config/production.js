module.exports = {
  log: {
    level: 'info',
    disabled: false,
  },port:9000,
  cors: { 
    origins: ['https://front-collector.onrender.com'], 
    maxAge: 3 * 60 * 60, 
  },database: {
    client: 'mysql',
    host: 'vichogent.be',
    port: 40043,
    name: '212929bv',
    username: '212929bv',
    password:'',
    //test
    
    
  }, auth: {
    jwt: {
      secret: 'eenveeltemoeilijksecretdatniemandooitzalradenandersisdesitegehacked',
      expirationInterval: 60 * 60 * 10000,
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
