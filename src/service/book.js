const bookRepo=require('../repository/book')
const ServiceError = require('../core/serviceError'); // 👈 1
const handleDBError = require('./_handleDBError'); // 👈 1

const getAll=async()=>{
    const books=await bookRepo.findAll();
    const count=await bookRepo.findCount();
    return {books,count};
}
const getById=async(id)=>{
    const books = await bookRepo.findById(id);
    if (!books) {
        throw ServiceError.notFound(`There is no book with id ${id}`, { id });
      }
    
      return {items:books};

}
const getByGenre=async(genre)=>{
    const books=await bookRepo.findByGenre(genre);
    if (!books) {
        throw ServiceError.notFound(`There is no book with genre ${genre}`, { genre });

    }
    return {items:books};
}
const updateById=async(id,{title , author, genre,collectionBookId})=>{
await bookRepo.updateById(id,{title ,genre, author, collectionBookId});
return getById(id);
}
const deleteById=async(id)=>{
await bookRepo.deleteById(id);
}
const create=async({ author,title, genre,collectionBookId})=>
{
    try {
        const newBook=await bookRepo.create({
        
            author,
            title,
            genre,
            collectionBookId    
        }); 
        return  getById(newBook);
    } catch (error) {
        throw handleDBError(error); // 👈 4
      }
};


module.exports={getAll,create,getById,updateById,deleteById}
