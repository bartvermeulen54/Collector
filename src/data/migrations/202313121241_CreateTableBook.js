const {tables}= require("..");

module.exports={
    up:async(knex)=>{
        await knex.schema.createTable(tables.book,(table)=>{
            table.increments('bookId');
            
            table.string('author',255).notNullable();
            table.string('title',255).notNullable();
            table.string('genre',255).notNullable();
            table.dateTime('publicationDate');
            table.integer('collectionId').unsigned().notNullable();

            table
                .foreign('collectionId', 'fk_collectionIdBook')
                .references(`${tables.collection}.collectionId`)
                .onDelete('CASCADE');
            
            
        })
    },
    down:(knex)=>{
        return knex.schema.dropTableIfExists(tables.book);
    }
}