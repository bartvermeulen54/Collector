// const {tables}= require("..");

// module.exports={
//     up:async(knex)=>{
//         await knex.schema.createTable(tables.collection,(table)=>{
//             table.increments('collectionId');
//             table.string('collectionName','unique_collectionName')
//             table.integer('userId').unsigned().notNullable();
//             table
//                 .foreign('userId', 'fk_user')
//                 .references(`${tables.user}.userId`)
//                 .onDelete('CASCADE');
           
            
//         })
//     },
//     down:(knex)=>{
//         return knex.schema.dropTableIfExists(tables.collection);
//     }
// }  ,async trues selct create database if not exists collector; async await fqeor selcet for create database if create database if not exists