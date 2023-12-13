const { tables } = require('..');

module.exports = {
  // 👇 1
  seed: async (knex) => {
    // first delete all entries
    await knex(tables.book).delete(); // 👈 2

    // then add the fresh places
    await knex(tables.book).insert([
      { author: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:1},
      { author: 'blake', title: 'da vinci code' ,genre:'thriller',collectionId:1},
      { author: 'christie agatha', title: 'stormlight' ,genre:'detective',collectionId:1},
      { author: 'williams', title: 'grey hunter' ,genre:'young adult',collectionId:3},
      { author: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:1},
      { author: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:1},
      { author: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:3},
      { author: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:1},

    ]); // 👈 3
  },
};
