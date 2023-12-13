const { tables } = require('..');

module.exports = {
  // 👇 1
  seed: async (knex) => {
    // first delete all entries
    await knex(tables.collection).delete(); // 👈 2

    // then add the fresh places
    await knex(tables.collection).insert([
      {collectionName:'awesome!',collectionType:'book',userId:'7f28c5f9-d711-4cd6-ac15-d13d71abff80',collectionId:1},
      {collectionName:'CoolMovie!',collectionType:'movie',userId:'7f28c5f9-d711-4cd6-ac15-d13d71abff81',collectionId:2},
      {collectionName:'Comics!',collectionType:'book',userId:'7f28c5f9-d711-4cd6-ac15-d13d71abff82',collectionId:3},
      // {collectionName:'Animation!',collectionType:'movie',id:'7f28c5f9-d711-4cd6-ac15-d13d71abff83',collectionId:4}
    ]); // 👈 3
  },
};
