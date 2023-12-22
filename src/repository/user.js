const { getLogger } = require('../core/logging');
const { tables, getKnex } = require('../data');

/**
 * Get all users.
 */
const findAll = () => {
  return getKnex()(tables.user).select().orderBy('name', 'ASC');
};


/**
 * Find a user with the given id.
 *
 * @param {string} id - The id to search for.
 */
const findById = (id) => {
  return getKnex()(tables.user).where('id', id).first();
};

const generateRandomString = (length) => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters.charAt(randomIndex);
  }

  return result;
};

/**
 * Creat a new user.
 *
 * @param {object} user - User to save.
 * @param {string} user.name - Name of the user.
 * @param {string} user.passwordHash - PasswordHash of the user.
 * @param {string} user.roles - Roles of the user.
 * @param {string} user.email - Name of the user.
 */
const create = async ({ name, email, passwordHash, roles }) => {
  try {
    const id = generateRandomString(10); 

    await getKnex()(tables.user).insert({
      id,
      name,
      email,
      password_hash: passwordHash,
      roles: JSON.stringify(roles),
    });

    return id;
  } catch (error) {
    getLogger().error('Error in creating user', {
      error,
    });
    throw error;
  }
};
/**
 * Find a user with the given email.
 *
 * @param {string} email - The email to search for.
 */
const findByEmail = (email) => {
  return getKnex()(tables.user).where('email', email).first();
};

/**
 * Update a user with the given `id`.
 *
 * @param {string} id - Id of the user to update.
 * @param {object} user - User to save.
 * @param {string} user.name - Name of the user.
 */
const updateById = async (id, { name, passwordHash }) => {
  try {
    await getKnex()(tables.user)
      .update({
        name,
        password_hash:passwordHash
      })
      .where('id', id);
    return id;
  } catch (error) {
    getLogger().error('Error in updateById', {
      error,
    });
    throw error;
  }
};


/**
 * Update a user with the given `id`.
 *
 * @param {string} id - Id of the user to delete.
 */
const deleteById = async (id) => {
  try {
    const rowsAffected = await getKnex()(tables.user).delete().where('id', id);
    return rowsAffected > 0;
  } catch (error) {
    getLogger().error('Error in deleteById', {
      error,
    });
    throw error;
  }
};

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
  findByEmail
};