const { tables } = require('..');

module.exports = {
  seed: async (knex) => {
    await knex(tables.collection).delete();

    await knex(tables.collection).insert([
      {collectionName:'Books Awesome!',collectionType:'book',userId:'7f28c5f9-d711-4cd6-ac15-d13d71abff80',collectionId:1},
      {collectionName:'Movie Collection',collectionType:'movie',userId:'7f28c5f9-d711-4cd6-ac15-d13d71abff80',collectionId:2},
      {collectionName:'Comics!',collectionType:'book',userId:'7f28c5f9-d711-4cd6-ac15-d13d71abff82',collectionId:3},
    ]);
  },
};
