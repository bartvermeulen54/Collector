const { shutdownData, getKnex, tables } = require('../../src/data'); // 👈 2 en 3

// 👇 1
const globalTeardown = async () => {
  // Remove any leftover data
  await getKnex()(tables.user).delete(); // 👈 2
  await getKnex()(tables.book).delete(); // 👈 2
  await getKnex()(tables.collection_book).delete(); // 👈 2

  // Close database connection
  await shutdownData(); // 👈 3
};
module.exports=globalTeardown;
