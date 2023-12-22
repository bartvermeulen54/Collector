const collectionRepo=require('../repository/collection')
const ServiceError = require('../core/serviceError');
const handleDBError = require('./_handleDBError'); 

/**
 * Get all collections.
 *
 */
const getAll=async(userId)=>{
    const collections=await collectionRepo.findAll(userId);
    return {collections};
}

/**
 * Get a collection by collectionId.
 *
 * @param {number} collectionId - CollectionId to get.
 */
const getById=async(id)=>{
    const collections = await collectionRepo.findById(id);
    if (!collections) {
        throw ServiceError.notFound(`There is no collection with id ${id}`, { id });
      }
      return collections;
}

/**
 * Update a collection by collectionId.
 *
 * @param {object} collection - Collection to create.
 * @param {number} collectionId - CollectionId to update.
 * @param {string} [collection.collectionName] - collectionName of the collection.
 * @param {string} [collection.collectionType] - collectionType of the collection.
 * @param {string} [collection.userId] - userId of the collection.
 */
const updateById = async (collectionId, { collectionName, collectionType, userId }) => {
    try {
      await collectionRepo.updateById(collectionId, { collectionName, collectionType, userId });
      const updatedCollection = await getById(collectionId);
      return updatedCollection;
    } catch (error) {
      throw ServiceError.notFound(`Collection with ID ${collectionId} not found`, { collectionId })
    }
  };
  
/**
 * Delete a collection by collectionId.
 *
 * @param {number} collectionId - CollectionId to delete.
 */
const deleteById = async (id) => {
    try {
      await collectionRepo.deleteById(id);
    } catch (error) {
      throw ServiceError.notFound(`Collection with ID ${id} not found`, { id })
    }
  };
  

/**
 * Create a new collection.
 *
 * @param {object} collection - Collection to create.
 * @param {string} [collection.collectionName] - collectionName of the collection.
 * @param {string} [collection.collectionType] - collectionType of the collection.
 * @param {string} [collection.userId] - userId of the collection.
 */
const create=async({ collectionName,collectionType,userId})=>
{
    try {
        const newCollection=await collectionRepo.create({
            collectionName,
            collectionType,
            userId,    
        }); 
        return  getById(newCollection);
    } catch (error) {
        throw handleDBError(error); 
      }
};


module.exports={getAll,create,getById,updateById,deleteById}
