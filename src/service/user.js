const userRepository = require('../repository/user');
const config = require('config'); // 👈 7
const { getLogger } = require('../core/logging'); // 👈 4
const ServiceError = require('../core/serviceError');
const handleDBError = require('./_handleDBError');
const { hashPassword, verifyPassword } = require('../core/password'); // 👈 4
const { generateJWT,verifyJWT } = require('../core/jwt'); // 👈 7
const makeExposedUser = ({ id, name, email, roles }) => ({
    id,
    name,
    email,
    roles,
  });
  const checkAndParseSession = async (authHeader) => {
    // 👇 1
    if (!authHeader) {
      throw ServiceError.unauthorized('You need to be signed in');
    } 
  
    // 👇 2
    if (!authHeader.startsWith('Bearer ')) {
      throw ServiceError.unauthorized('Invalid authentication token');
    }
  
    const authToken = authHeader.substring(7); // 👈 3
    try {
      const { roles, userId } = await verifyJWT(authToken); // 👈 5
  
  
      return {
        userId,
        roles,
        authToken,
      }; // 👈 6
    } catch (error) {
      getLogger().error(error.message, { error });
      throw new Error(error.message);
    } // 👈 4
  };
  
  // ...
  module.exports = {
    checkAndParseSession,
    // ...
  };
const Role = require('../core/roles'); // 👈 3

  const makeLoginData = async (user) => {
    const token = await generateJWT(user); // 👈 7
    return {
      user: makeExposedUser(user),
      token,
    }; // 👈 8
  };
  
  
  // 👇 1
  const login = async (email, password) => {
    const user = await userRepository.findByEmail(email); // 👈 2
  
    // 👇 3
    if (!user) {
      // DO NOT expose we don't know the user
      throw ServiceError.unauthorized(
        'The given email and password do not match'
      );
    }
  
    const passwordValid = await verifyPassword(password, user.password_hash); // 👈 4
  
    // 👇 5
    if (!passwordValid) {
      // DO NOT expose we know the user but an invalid password was given
      throw ServiceError.unauthorized(
        'The given email and password do not match'
      );
    }
  
    return await makeLoginData(user); // 👈 6
  };
  const checkRole = (role, roles) => {
    const hasPermission = roles.includes(role); // 👈 1
  
    if (!hasPermission) {
      throw ServiceError.forbidden(
        'You are not allowed to view this part of the application'
      ); // 👈 2
    }
  };
  
/**
 * Get all users.
 */
const getAll = async () => {
  const items = await userRepository.findAll();
  return {
    items,
    count: items.length,
  };
};

/**
 * Get the user with the given id.
 *
 * @param {number} id - Id of the user to get.
 */
const getById = async (id) => {
  const user = await userRepository.findById(id);

  if (!user) {
    throw ServiceError.notFound(`No user with id ${id} exists`, { id });
  }

  return user;
};

/**
 * Register a user.
 *
 * @param {object} user - User to save.
 * @param {string} [user.name] - Name of the user.
 */
const register = async ({
    name,
    email, // 👈 1
    password, // 👈 1
  }) => {
    try {
      const passwordHash = await hashPassword(password); // 👈 2
  
      const userId = await userRepository.create({
        name,
        email, // 👈 2
        passwordHash, // 👈 2
        roles: [Role.USER],
    });
    const user = await userRepository.findById(userId); // 👈 4
    return await makeLoginData(user); // 👈 5

} catch (error) {
      throw handleDBError(error);
    }
  };

/**
 * Update an existing user.
 *
 * @param {number} id - Id of the user to update.
 * @param {object} user - User to save.
 * @param {string} [user.name] - Name of the user.
 */
const updateById = async (id, { name }) => {
  try {
    await userRepository.updateById(id, { name });
    return getById(id);
  } catch (error) {
    throw handleDBError(error);
  }
};

/**
 * Delete an existing user.
 *
 * @param {number} id - Id of the user to delete.
 */
const deleteById = async (id) => {
  try {
    const deleted = await userRepository.deleteById(id);

    if (!deleted) {
      throw ServiceError.notFound(`No user with id ${id} exists`, { id });
    }
  } catch (error) {
    throw handleDBError(error);
  }
};

module.exports = {
  getAll,
  getById,
  register,
  updateById,
  deleteById,
  login,
  checkAndParseSession,
  checkRole

};