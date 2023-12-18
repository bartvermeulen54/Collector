const { shutdownData, getKnex, tables } = require('../../src/data');



const globalTeardown = async () => {
  // Remove any leftover data
  await getKnex()(tables.user).del();
  await getKnex()(tables.book).del();
  await getKnex()(tables.collection).del();
  await getKnex()(tables.movie).del();

  // Close database connection
  await shutdownData(); 
};
module.exports=globalTeardown;
