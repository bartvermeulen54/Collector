const {getKnex,tables}=require('../data');
const { getLogger } = require('../core/logging'); // 👈 8



const findAll=async()=>{
    return await getKnex()(tables.book)
    // .where(`${tables.book}.collectionId`, collectionId)
    .select()
    .orderBy('title','ASC')
}

 const findByCollectionId=async(id)=>{
  console.log('test2',id);
    return await getKnex()(tables.book)
    .select()
    .where(`${tables.book}.collectionId`, id)
}
const findByGenre=async(genre)=>{
    return await getKnex()(tables.book)
    .select()
    .where(`${tables.book}.genre`, genre)
}
// const getById=async(id)=>{
//   return await getKnex()(tables.book)
//   .select().where(`${tables.book}.bookId`, id)
// }
/**
 * Create a new transaction.
 *
 * @param {object} book - The transaction to create.
 * @param {string} book.title - Amount deposited/withdrawn.
 * @param {string} book.genre - Date of the transaction.
 * @param {string} book.author - Id of the place the transaction happened.
 * * @param {number} book.collectionBookId - Id of the place the transaction happened.

 * 
 * @returns {Promise<number>} Created book's id
 */
const create=async({author,title,genre,collectionId,publicationDate})=>{
  console.log('repoBook',publicationDate)
    try {
        const [id] = await getKnex()(tables.book)
          .insert({
            author,
            title,
            genre,
            collectionId,
            publicationDate,
            
           
          });
        return  [author,title,genre,collectionId,publicationDate,id];
      } catch (error) {
        getLogger().error('Error updating book',{error,});throw error;  };
      
       
      }
      const deleteById = async (id) => {
        try {
          const result = await getKnex()(tables.book)
            .where(`${tables.book}.bookId`, id)
            .del();
      
          if (result === 0) {
            throw new Error(`Book with ID ${id} not found`);
          }
      
          return result;
        } catch (error) {
          getLogger().error('Error in deleteById', {
            error,
          });
          throw error;
        
      };
       
    }
    /**
 * Upadate a book.
 *
 * @param {object} book - The transaction to create.
 * @param {string} book.title - Amount deposited/withdrawn.
 * @param {string} book.genre - Date of the transaction.
 * @param {string} book.author - Id of the place the transaction happened.
 * * @param {number} book.collectionId - Id of the place the transaction happened.

 * 
 * @returns {Promise<number>} Created book's id
 */
    const updateById = async (id, { genre, title, author, collectionId, publicationDate }) => {
      try {
       result= await getKnex()(tables.book)
          .where(`${tables.book}.bookId`, id)
          .update({ genre, title, author, collectionId, publicationDate });
    
        if (result === 0) {
        throw new Error(`Book with ID ${id} not found`);
        } else {
          getLogger().info(`Updated ${result} row(s) for book with ID ${id}`);
        }
      
      } catch (error) {
        
        getLogger().error('Error updating book', { error });
        throw error;
      }
    };
  const findCount = async () => {
        const [count] = await getKnex()(tables.book)
          .count();
      
        return count['count(*)'];
      };
    
    


module.exports={findAll,findByCollectionId,findByGenre,create,deleteById,updateById,findCount}