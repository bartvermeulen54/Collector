    const knex = require('knex'); // 👈 4
    const { getLogger } = require('../core/logging'); // 👈 8
    const {join}=require('path');
    // 👇 1 - start config
    const config = require('config');
    // const installMiddleware = require('../core/installMiddleware');

    const NODE_ENV = config.get('env');
    const isProduction = NODE_ENV === 'production';

    const DATABASE_CLIENT = config.get('database.client');
    const DATABASE_NAME = config.get('database.name');
    const DATABASE_HOST = config.get('database.host');
    const DATABASE_PORT = config.get('database.port');
    const DATABASE_USERNAME = config.get('database.username');
    const DATABASE_PASSWORD = config.get('database.password');
    
    // 👆 1 einde config
    console.log(config);

    let knexInstance; // 👈 5

    // 👇 2
    async function initializeData() {
    const logger = getLogger(); // 👈 9
    logger.info('Initializing connection to the database'); // 👈 9

    // 👇 6 - start knex opties
    const knexOptions = {
        client: DATABASE_CLIENT,
        connection: {
        host: DATABASE_HOST,
        port: DATABASE_PORT,
        //   database: DATABASE_NAME,
        user: DATABASE_USERNAME,
        password:DATABASE_PASSWORD,
        insecureAuth: isProduction,
        },
        debug:isProduction,
        migrations:{tableName:'knex_meta',
        directory:join('src','data','migrations')
    }, 
    seeds:{
        directory:join('src','data','seeds')},
    };
    
    // 👆 6 einde knex opties
    knexInstance = knex(knexOptions); // 👈 7

    
    
    
    // 👇 8
    try {
        
        await knexInstance.raw(`CREATE DATABASE IF NOT EXISTS ${DATABASE_NAME}`)
        await knexInstance.destroy();
        knexOptions.connection.database=DATABASE_NAME;
        knexInstance=knex(knexOptions)
        await knexInstance.raw('SELECT 1+1 AS result');

    } catch (error) {
        logger.error(error.message, { error }); // 👈 9
        throw new Error('Could not initialize the data layer'); // 👈 10
    }
    try {
        await knexInstance.migrate.latest();
    } catch (error) {
        logger.error('migrations failed');
        throw new Error('Migrations failed')
    }

    logger.info('Successfully initialized connection to the database'); // 👈 9

    if (isProduction) {
        // 👈 2
        // 👇 3
        try {
          await knexInstance.seed.run();
        } catch (error) {
          logger.error('Error while seeding database', {
            error,
          });
        }
      }
    return knexInstance; // 👈 7
    }

    // 👇 11
    function getKnex() {
    if (!knexInstance)
        throw new Error(
        'Please initialize the data layer before getting the Knex instance'
        );
    return knexInstance;
    }
    async function shutdownData() {
      const logger = getLogger();
    
      logger.info('Shutting down database connection');
    
      if (knexInstance) {
        await knexInstance.destroy();
        knexInstance = null;
      }
      logger.info('Database connection closed');
    }

    // 👇 12
    const tables = Object.freeze({
    collection: 'Collection',
    user: 'User',
    // collection:'Collection',
    // collection_movie: 'Collection_Movie',
    book:'Book',
    movie:'Movie'
    });

    module.exports = {
    initializeData, // 👈 3
    getKnex, // 👈 11
    tables,
    shutdownData // 👈 12
    };
