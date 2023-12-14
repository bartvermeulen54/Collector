const collectionRepo=require('../repository/collection')
const ServiceError = require('../core/serviceError'); // 👈 1
const handleDBError = require('./_handleDBError'); // 👈 1

const getAll=async(userId)=>{
    const collections=await collectionRepo.findAll(userId);
    const count=await collectionRepo.findCount();
    return {collections,count};
}
const getById=async(id)=>{
    const collections = await collectionRepo.findById(id);
    if (!collections) {
        throw ServiceError.notFound(`There is no collection with id ${id}`, { id });
      }
    
      return {items:collections};

}
const updateById=async(collectionId,{collectionName , collectionType, userId})=>{
await collectionRepo.updateById(collectionId,{collectionName ,collectionType, userId});
return getById(collectionId);
}
const deleteById=async(id)=>{
await collectionRepo.deleteById(id);
}
const create=async({ collectionName,collectionType,userId})=>
{
    try {
        const newBook=await collectionRepo.create({
        
            collectionName,
            collectionType,
            userId,    
        }); 
        return  getById(newBook);
    } catch (error) {
        throw handleDBError(error); // 👈 4
      }
};


module.exports={getAll,create,getById,updateById,deleteById}
