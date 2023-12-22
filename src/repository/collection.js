const { getLogger } = require('../core/logging');
const {getKnex,tables}=require('../data');

     /**
 * Get all collections
 *
 */
const findAll=async(userId)=>{
  console.log('repoaerz',userId)
    return await getKnex()(tables.collection)
    .where(`${tables.collection}.userId`, userId)
    .select()
    .orderBy('collectionId')
}

     /**
 * Get a collection by id.
 *
 * @param {number} collection.id - Id of the collection to get.
 */
 const findById=async(id)=>{
    return await getKnex()(tables.collection)
    .select()
    .where(`${tables.collection}.collectionId`, id)
}
/**
 * Create a new collection.
 *
 * @param {object} collection - The collection to create.
 * @param {string} collection.name - Name of the collection
 * @param {string} collection.collectionType - type of the collection
 * @param {string} user.id - Id of the user creating a collection.
 * @returns {Promise<number>} Created collection's id
 */
const create=async({collectionName,collectionType,userId})=>{
    try {
        const [collectionId] = await getKnex()(tables.collection)
          .insert({
            collectionName,
            collectionType,
            userId
          });
        return  collectionId;
      } catch (e) {
        getLogger().error('Error creating collection', { error });
        throw error;
          };
       
      }

      /**
 * Delete a collection by id.
 *
 * @param {number} collection.id - Id of the collection to delete.
 */
      const deleteById = async (id) => {
        try {
          const result =await getKnex()(tables.collection)
            .where(`${tables.collection}.collectionId`, id)
            .del();
            if (result === 0) {
              throw new Error(`Book with ID ${id} not found`);
            }
            return result;
        } catch (error) {
          getLogger().error('Error deleting collection', { error });
        throw error;
        }
      };
      
    /**
 * Upadate a collection.
 *
 * @param {object} collection - The collection to update.
 * @param {string} collection.name - Name collection.
 * @param {string} collection.type - Type collection.
 * @param {number} collection.id - Id of the user.

 * 
 * @returns {Promise<number>} Created collections's id
 */
    const updateById = async (collectionId, { collectionName, collectionType, userId }) => {
      try {
          await getKnex()(tables.collection)
              .where(`${tables.collection}.collectionId`, collectionId)
              .update({
                  collectionName,
                  collectionType,
                  userId
              });
             
                  return collectionId

                
      } catch (error) {
        getLogger().error('Error updating collection', { error });
        throw error;
      }
  };
  
    
    
    


module.exports={findAll,findById,create,deleteById,updateById}