const {getKnex,tables}=require('../data');
const { getLogger } = require('../core/logging');



/**
 * Get all movies.
 *
 */
const findAll=async()=>{
    return await getKnex()(tables.movie)
    .select()
    .orderBy('title','ASC')
}

  /**
 * Get all movies by collectionid.
 *
 * @param {number} movie.id - The collectionid of the movies to get.
 */
 const findByCollectionId=async(id)=>{
    return await getKnex()(tables.movie)
    .select()
    .where(`${tables.movie}.collectionId`, id)
}

   /**
 * Create a new movie.
 *
 * @param {object} movie - The movie to create.
 * @param {string} movie.title - Title of the movie.
 * @param {string} movie.genre - Genre of the movie.
 * @param {string} movie.director - Director of the movie.
 * @param {number} movie.collectionId - CollectionId of the movie.
 * @param {string} movie.publicationDate - PublicationDate of the movie .
 * 
 */
const create=async({director,title,genre,collectionId,releaseDate})=>{
    try {
        const [id] = await getKnex()(tables.movie)
          .insert({
            director,
            title,
            genre,
            collectionId,
            releaseDate
          });
        return  [director,title,genre,collectionId,releaseDate,id];
      } catch (e) {
        getLogger().error('Error creating movie', {
          error,
        });
        throw error;
          };
       
      }
     
    const deleteById=async(id)=>{
      try {
        const result=await getKnex()(tables.movie)
        .where(`${tables.movie}.movieId`,id)
        .del();
        if (result === 0) {
          throw new Error(`Movie with ID ${id} not found`);
        }
    
        return result;
      } catch (error) {
        getLogger().error('Error in deleteById', {
          error,
        });
        throw error;
      }
    }

    /**
 * Update a movie by id.
 *
 * @param {object} movie - The movie to update.
 * @param {number} movie.id - The id of the movie to update.
 * @param {string} movie.title - Title of the movie.
 * @param {string} movie.genre - Genre of the movie.
 * @param {string} movie.director - Director of the movie.
 * @param {number} movie.collectionId - CollectionId of the movie.
 * @param {string} movie.publicationDate - PublicationDate of the movie .
 * 
 */
const updateById=async(id,{genre, title,director,collectionId,releaseDate})=>{
try {
  const result= await getKnex()(tables.movie)
  .where(`${tables.movie}.movieId`,id)
  .update({
      genre,title,director,collectionId,releaseDate
  });  if (result === 0) {
    throw new Error(`Movie with ID ${id} not found`);
    } else {
      getLogger().info(`Updated ${result} row(s) for movie with ID ${id}`);
    }
  } catch (error) {
    
    getLogger().error('Error updating book', { error });
    throw error;
  }
};


module.exports={findAll,findByCollectionId,create,deleteById,updateById}