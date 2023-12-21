module.exports = {
    log: {
      level: 'silly',
      disabled: false,
    },port:9000,
    cors: { 
      origins: ['https://front-collector.onrender.com'],
      maxAge: 3 * 60 * 60,  
    },database: {
      client: 'mysql2',
    host: '127.0.0.1',
    port: 3306,
    name: 'Collector',
    username: 'root',
    password:'root',
    
    
    
    
    
    }, auth: {jwt: {
      secret: 'eenveeltemoeilijksecretdatniemandooitzalradenandersisdesitegehacked',
      expirationInterval: 60 * 60 * 1000, // ms (1 hour)
      issuer: 'http://localhost:9000',
      audience: 'http://localhost:5173',
    },
      argon: {
        saltLength: 16,
        hashLength: 32,
        timeCost: 6,
        memoryCost: 2 ** 17,
      },
    },
  };
  