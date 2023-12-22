const movieRepo=require('../repository/movie')
const ServiceError = require('../core/serviceError'); 
const handleDBError = require('./_handleDBError'); 

/**
 * Get all users
 */
const getAll=async()=>{
    const movies=await movieRepo.findAll();
    return {movies};
}

/**
 * Get all movies by collectionId.
 *
 * @param {number} [collection.id] - collectionId of movie.
 */
const getByCollectionId=async(id)=>{
    const movies = await movieRepo.findByCollectionId(id);
      return {movies};

}

/**
 * Update a movie by id.
 *
 * @param {object} movie - Movie to update.
 * @param {number} id - id of the movie to update.
 * @param {string} [movie.title] - Title of the movie.
 * @param {string} [movie.director] - Director of the movie.
 * @param {string} [movie.genre] - Genre of the movie.
 * @param {string} [movie.collectionId] - CollectionId of the movie.
 * @param {string} [movie.releaseDate] - ReleaseDate of the movie.
 */
const updateById=async(id,{title , director, genre,collectionId,releaseDate})=>{
    try {
    
        await movieRepo.updateById(id,{genre ,title, director, collectionId,releaseDate});
    return ([genre ,title, director, collectionId, releaseDate]);
    
    } catch (error) {
        throw ServiceError.notFound(`Movie with ID ${id} not found`, { id })     
    }
}

/**
 *Delete movie by id.
 *
 * @param {number} id - movieId of movie to delete.
 */
const deleteById=async(id)=>{
    try {
        await movieRepo.deleteById(id);

    } catch (error) {
        throw ServiceError.notFound(`Movie with ID ${id} not found`, { id })
    }
}

/**
 * Create a new movie.
 *
 * @param {object} movie - Movie to create.
 * @param {string} [movie.title] - Title of the movie.
 * @param {string} [movie.director] - Director of the movie.
 * @param {string} [movie.genre] - Genre of the movie.
 * @param {string} [movie.collectionId] - CollectionId of the movie.
 * @param {string} [movie.releaseDate] - ReleaseDate of the movie.
 */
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


module.exports={getAll,create,getByCollectionId,updateById,deleteById}
