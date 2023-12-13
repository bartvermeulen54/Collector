const { tables } = require('..');


module.exports = {
  up: async (knex) => {
    await knex.schema.createTable(tables.user, (table) => { // 👈 1
      table.string('id').primary().notNullable();

      table.string('name', 255)
        .notNullable();
      table.string('email').notNullable(); // 👈 2

      table.string('password_hash').notNullable(); // 👈 2

      table.jsonb('roles').notNullable(); // 👈 2

      table.unique('email', 'idx_user_email_unique'); // 👈 3
    });
  },
  down: (knex) => {
    // 👇 4
    return knex.schema.dropTableIfExists(tables.user);
    
  },
};
