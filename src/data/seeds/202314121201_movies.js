const { tables } = require('..');

module.exports = {

  seed: async (knex) => {
    await knex(tables.movie).delete();

    await knex(tables.movie).insert([
      { director: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:2},
      { director: 'blake', title: 'da vinci code' ,genre:'thriller',collectionId:2},
      { director: 'christie agatha', title: 'stormlight' ,genre:'detective',collectionId:2},
      { director: 'williams', title: 'grey hunter' ,genre:'young adult',collectionId:2},
      { director: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:2},
      { director: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:2},
      { director: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:2},
      { director: 'sanderson', title: 'stormlight' ,genre:'fantasy',collectionId:2},

    ]); 
  },
};
