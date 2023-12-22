const userRepository = require('../repository/user');
const config = require('config'); 
const { getLogger } = require('../core/logging');
const ServiceError = require('../core/serviceError');
const handleDBError = require('./_handleDBError');
const { hashPassword, verifyPassword } = require('../core/password'); 
const { generateJWT,verifyJWT } = require('../core/jwt'); 
const makeExposedUser = ({ id, name, email, roles }) => ({
    id,
    name,
    email,
    roles,
  });
  const checkAndParseSession = async (authHeader) => {
    
    if (!authHeader) {
      throw ServiceError.unauthorized('You need to be signed in');
    } 
  
    if (!authHeader.startsWith('Bearer ')) {
      throw ServiceError.unauthorized('Invalid authentication token');
    }
  
    const authToken = authHeader.substring(7); 
    try {
      const { roles, userId } = await verifyJWT(authToken); 

      return {
        userId,
        roles,
        authToken,
      }; 
    } catch (error) {
      getLogger().error(error.message, { error });
      throw new Error(error.message);
    } 
  };
  // ...
  module.exports = {
    checkAndParseSession,
    // ...
  };
const Role = require('../core/roles');

  const makeLoginData = async (user) => {
    const token = await generateJWT(user); 
    return {
      user: makeExposedUser(user),
      token,
    }; 
  };
  
  
  
  const login = async (email, password) => {
    const user = await userRepository.findByEmail(email); 
  
    
    if (!user) {
      throw ServiceError.unauthorized(
        'The given email and password do not match'
      );
    }
  
    const passwordValid = await verifyPassword(password, user.password_hash); 
  
  
    if (!passwordValid) {
      throw ServiceError.unauthorized(
        'The given email and password do not match'
      );
    }
  
    return await makeLoginData(user); 
  };
  const checkRole = (role, roles) => {
    const hasPermission = roles.includes(role); 
  
    if (!hasPermission) {
      throw ServiceError.forbidden(
        'You are not allowed to view this part of the application'
      ); 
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
 * @param {string} [user.password] - Password of the user.
 * @param {string} [user.email] - Email of the user.
 */
const register = async ({
    name,
    email, 
    password, 
  }) => {
    try {
      const passwordHash = await hashPassword(password); 
  
      const userId = await userRepository.create({
        name,
        email,
        passwordHash,
        roles: [Role.USER],
    });
    const user = await userRepository.findById(userId); 
    return await makeLoginData(user); 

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
 * @param {string} [user.password] - Password of the user.

 */
  const updateById = async (id, { name,password }) => {
    try {
      const passwordHash = await hashPassword(password); 
      await userRepository.updateById(id, { name,passwordHash });
      return getById(id);
    } catch (error) {
      throw handleDBError(error);
    }
  };
  

/**
 * Delete an existing user.
 *
 * @param {string} id - Id of the user to delete.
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