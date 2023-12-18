// global.setup.js

const config = require('config');
const { initializeLogger } = require('../../src/core/logging');
const Role = require('../../src/core/roles');
const { initializeData, getKnex, tables } = require('../../src/data');

console.log('testeroni');

// Export the function directly
const globalSetup = async () => {
  console.log('global setup execution');
  initializeLogger({
    level: config.get('log.level'),
    disabled: config.get('log.disabled'),
  });

  try {
    await initializeData();
  } catch (error) {
    console.log('Error initializing data:', error);
  }

  const knex = getKnex();

  try {
    console.log('Inserting test users...');
    await knex(tables.user).insert([
      {
        id: "ezaf",
        name: 'Test User',
        email: 'test.user@hogent.be',
        password_hash:
          '$argon2id$v=19$m=2048,t=2,p=1$NF6PFLTgSYpDSex0iFeFQQ$Rz5ouoM9q3EH40hrq67BC3Ajsu/ohaHnkKBLunELLzU',
        roles: JSON.stringify([Role.USER]),
      },
      {
        id: "azef",
        name: 'Admin User',
        email: 'admin.user@hogent.be',
        password_hash:
          '$argon2id$v=19$m=2048,t=2,p=1$NF6PFLTgSYpDSex0iFeFQQ$Rz5ouoM9q3EH40hrq67BC3Ajsu/ohaHnkKBLunELLzU',
        roles: JSON.stringify([Role.ADMIN, Role.USER]),
      },
    ]);
    console.log('Test users inserted successfully.');
  } catch (error) {
    console.log('Error inserting test users:', error);
  }
};

module.exports = globalSetup;
