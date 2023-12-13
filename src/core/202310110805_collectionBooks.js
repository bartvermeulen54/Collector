const { tables } = require('..');

module.exports = {
  // 👇 1
  seed: async (knex) => {
    // first delete all entries
    await knex(tables.collection_book).delete(); // 👈 2

    // then add the fresh places
    await knex(tables.collection_book).insert([
      { collectionBookId:1,collectionId:1}

    ]); // 👈 3
  },
};
