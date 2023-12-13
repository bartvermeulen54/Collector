const {tables}= require("..");

module.exports={
    up:async(knex)=>{
        await knex.schema.createTable(tables.collection,(table)=>{
            table.increments('collectionId');
            table.string('collectionName').notNullable();
            table.string('collectionType').notNullable();
            table.string('userId').notNullable();
            // table
            //     .foreign('collectionId', 'fk_collection')
            //     .references(`${tables.collection}.collectionId`)
            //     .onDelete('CASCADE');
            table
                .foreign('userId', 'fk_user')
                .references(`${tables.user}.id`)
                .onDelete('CASCADE');
            
        })
    },
    down:(knex)=>{
        return knex.schema.dropTableIfExists(tables.collection);
    }
}