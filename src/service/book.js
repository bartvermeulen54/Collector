const bookRepo=require('../repository/book')
const ServiceError = require('../core/serviceError');
const handleDBError = require('./_handleDBError');

const getAll=async()=>{
    const books=await bookRepo.findAll();
    const count=await bookRepo.findCount();
    return {books};
}
const getById=async(id)=>{
    const books=await bookRepo.getById(id);
    return {books};
};
const getByCollectionId=async(id)=>{
    const books = await bookRepo.findByCollectionId(id);
    console.log('test',id)
    if (!books) {
        throw ServiceError.notFound(`There is no book with id ${id}`, { id });
      }
    
      return {books};

}

const updateById=async(id,{title , author, genre,collectionId})=>{
console.log('ttezarestservice')
await bookRepo.updateById(id,{title ,genre, author, collectionId});
return getById(id);
}
const deleteById=async(id)=>{
await bookRepo.deleteById(id);
}
const create=async({ author,title, genre,collectionId,publicationDate})=>
{
    try {
        const newBook=await bookRepo.create({
        
            author,
            title,
            genre,
            collectionId    ,
            publicationDate
        }); 
        return  getByCollectionId(newBook);
    } catch (error) {
        throw handleDBError(error); 
      }
};


module.exports={getAll,create,getByCollectionId,updateById,deleteById,getById}
