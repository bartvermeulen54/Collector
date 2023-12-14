const {getKnex,tables}=require('../data');

const findAll=async(userId)=>{
    return await getKnex()(tables.collection)
    .where(`${tables.collection}.userId`, userId)
    .select()
    .orderBy('collectionId')
}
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
 *  * @param {string} collection.collectionType - type of the collection

 * * @param {number} user.id - Id of the user creating a collection.

 * 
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
        console.error(e);
        throw new Error('Failed to create collection');
          };
       
      }
    const deleteById=async(id)=>{
        return await getKnex()(tables.collection)
        .where(`${tables.collection}.collectionId`,id)
        .del();
    }
    /**
 * Upadate a book.
 *
 * @param {object} collection - The transaction to create.
 * @param {string} collection.name - Amount deposited/withdrawn.
 * @param {string} collection.type - Date of the transaction.
 * * @param {number} collection.id - Id of the user.

 * 
 * @returns {Promise<number>} Created collections's id
 */
    const updateById=async(collectionId,{collectionName, collectionType,userId})=>{
    await getKnex()(tables.collection)
        .where(`${tables.collection}.collectionId`,collectionId)
        .update({
            collectionName,collectionType,userId
        })
    return collectionId;
    }
    const findCount = async () => {
        const [count] = await getKnex()(tables.collection)
          .count();
      
        return count['count(*)'];
      };
    
    


module.exports={findAll,findById,create,deleteById,updateById,findCount}