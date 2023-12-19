const bookRepo=require('../repository/book')
const ServiceError = require('../core/serviceError');
const handleDBError = require('./_handleDBError');

const getAll=async()=>{
    const books=await bookRepo.findAll();
    // const count=await bookRepo.findCount();
    return {books};
}
// const getById=async(id)=>{
//     const books=await bookRepo.getById(id);
//     return {books};
// };
const getByCollectionId=async(id)=>{
    const books = await bookRepo.findByCollectionId(id);
    console.log('test',id)
    // if (books.length===0) {
    //     throw ServiceError.notFound(`There are no books with collectionId ${id}`, { id });
    //   }
    
      return {books};

}

const updateById=async(id,{title , author, genre,collectionId,publicationDate})=>{
console.log('ttezarestservice')
try {
    
    await bookRepo.updateById(id,{title ,genre, author, collectionId,publicationDate});
    return ([title ,genre, author, collectionId,publicationDate]);

} catch (error) {
    throw ServiceError.notFound(`Book with ID ${id} not found`, { id })
      
}

}
const deleteById=async(id)=>{
    try {
        await bookRepo.deleteById(id);

    } catch (error) {
        throw ServiceError.notFound(`Book with ID ${id} not found`, { id })
    }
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
        return  newBook;
    } catch (error) {
        throw handleDBError(error); 
      }
};


module.exports={getAll,create,getByCollectionId,updateById,deleteById}
