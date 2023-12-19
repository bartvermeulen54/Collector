const movieRepo=require('../repository/movie')
const ServiceError = require('../core/serviceError'); 
const handleDBError = require('./_handleDBError'); 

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
    // if (movies.length===0) {
    //     throw ServiceError.notFound(`There are no movies with collectionId ${id}`, { id });
    //   }
    
      return {movies};

}

const updateById=async(id,{title , director, genre,collectionId,releaseDate})=>{
    try {
    
        await movieRepo.updateById(id,{genre ,title, director, collectionId,releaseDate});
    return ([genre ,title, director, collectionId, releaseDate]);
    
    } catch (error) {
        throw ServiceError.notFound(`Movie with ID ${id} not found`, { id })
          
    }
    

    
}

const deleteById=async(id)=>{
    try {
        await movieRepo.deleteById(id);

    } catch (error) {
        throw ServiceError.notFound(`Movie with ID ${id} not found`, { id })
    }
}
const create=async({ director,title, genre,collectionId,releaseDate})=>
{
    try {
        const newMovie=await movieRepo.create({
        
            director,
            title,
            genre,
            collectionId   ,
            releaseDate
        }); 
        return  newMovie;
    } catch (error) {
        throw handleDBError(error);
      }
};


module.exports={getAll,create,getByCollectionId,updateById,deleteById,getById}
