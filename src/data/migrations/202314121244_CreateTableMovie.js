const {tables}= require("..");

module.exports={
    up:async(knex)=>{
        await knex.schema.createTable(tables.movie,(table)=>{
            table.increments('movieId');
            
            table.string('director',255).notNullable();
            table.string('title',255).notNullable();
            table.string('genre',255).notNullable();
            table.dateTime('releaseDate');
            table.integer('collectionId').unsigned().notNullable();

            table
                .foreign('collectionId', 'fk_collectionIdMovie')
                .references(`${tables.collection}.collectionId`)
                .onDelete('CASCADE');
            
            
            
        })
    },
    down:(knex)=>{
        return knex.schema.dropTableIfExists(tables.movie);
    }
}