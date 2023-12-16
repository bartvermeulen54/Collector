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

const create=async({director,title,genre,collectionId})=>{
  console.log(collectionId)
    try {
        const [id] = await getKnex()(tables.movie)
          .insert({
            director,
            title,
            genre,
            collectionId
            
           
          });
        return  id;
      } catch (e) {
        console.error(e);
        throw new Error('Failed to create movie');
          };
       
      }
    const deleteById=async(id)=>{
        return await getKnex()(tables.movie)
        .where(`${tables.movie}.movieId`,id)
        .del();
    }
   
    const updateById=async(id,{genre, title,director,collectionId})=>{
      console.log('tteza')
    await getKnex()(tables.movie)
        .where(`${tables.movie}.movieId`,id)
        .update({
            genre,title,director,collectionId
        })
    }
    const findCount = async () => {
        const [count] = await getKnex()(tables.movie)
          .count();
      
        return count['count(*)'];
      };
    
    


module.exports={findAll,findByCollectionId,create,deleteById,updateById,findCount,getById}