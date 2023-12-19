const {getKnex,tables}=require('../data');
const { getLogger } = require('../core/logging');



const findAll=async()=>{
    return await getKnex()(tables.movie)
    .select()
    .orderBy('title','ASC')
}

 const findByCollectionId=async(id)=>{
  console.log('test2',id);
    return await getKnex()(tables.movie)
    .select()
    .where(`${tables.movie}.collectionId`, id)
}

const getById=async(id)=>{
  return await getKnex()(tables.movie)
  .select().where(`${tables.movie}.movieId`, id)
}

const create=async({director,title,genre,collectionId,releaseDate})=>{
  console.log("Date///",releaseDate)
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
        console.error(e);
        throw new Error('Failed to create movie');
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
    
   
const updateById=async(id,{genre, title,director,collectionId,releaseDate})=>{
try {
  const result= await getKnex()(tables.movie)
  .where(`${tables.movie}.movieId`,id)
  .update({
      genre,title,director,collectionId,releaseDate
  });
  getLogger().info(`Updated ${result} row(s) for movie with ID ${id}`);

  // if (result === 0) {
  //   throw new Error(`Movie with ID ${id} not found`);
  //   } else {
  //     getLogger().info(`Updated ${result} row(s) for movie with ID ${id}`);
  //   }

  } catch (error) {
    
    getLogger().error('Error updating book', { error });
    throw error;
  }
};
   
     
       
    const findCount = async () => {
        const [count] = await getKnex()(tables.movie)
          .count();
      
        return count['count(*)'];
      };
    
    


module.exports={findAll,findByCollectionId,create,deleteById,updateById,findCount,getById}