const movieRepo=require('../repository/movie')
const ServiceError = require('../core/serviceError'); // 👈 1
const handleDBError = require('./_handleDBError'); // 👈 1

const getAll=async()=>{
    const movies=await movieRepo.findAll();
    const count=await movieRepo.findCount();
    return {movies};
}
const getById=async(id)=>{
    const movies=await movieRepo.getById(id);
    return {movies};
};
const getByCollectionId=async(id)=>{
    const movies = await movieRepo.findByCollectionId(id);
    console.log('test',id)
    if (!movies) {
        throw ServiceError.notFound(`There is no movie with id ${id}`, { id });
      }
    
      return {movies};

}

const updateById=async(id,{title , director, genre,collectionId})=>{
console.log('ttezarestservice')
await movieRepo.updateById(id,{title ,genre, director, collectionId});
return getById(id);
}
const deleteById=async(id)=>{
await movieRepo.deleteById(id);
}
const create=async({ director,title, genre,collectionId})=>
{
    try {
        const newMovie=await movieRepo.create({
        
            director,
            title,
            genre,
            collectionId    
        }); 
        return  getByCollectionId(newMovie);
    } catch (error) {
        throw handleDBError(error); // 👈 4
      }
};


module.exports={getAll,create,getByCollectionId,updateById,deleteById,getById}
