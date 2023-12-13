const {tables}= require("..");

module.exports={
    up:async(knex)=>{
        await knex.schema.createTable(tables.collection_movie,(table)=>{
            table.increments('collectionMovieId');
            table.integer('movieId').unsigned().notNullable();
            table.integer('collectionId').unsigned().notNullable();

            table
                .foreign('movieId', 'fk_movie')
                .references(`${tables.movie}.movieId`)
                .onDelete('CASCADE');
            table
                .foreign('collectionId', 'fk_collection_movie')
                .references(`${tables.collection}.collectionId`)
                .onDelete('CASCADE');
            
        })
    },
    down:(knex)=>{
        return knex.schema.dropTableIfExists(tables.collection_movie);
    }
}