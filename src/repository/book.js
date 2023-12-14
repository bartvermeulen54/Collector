const {getKnex,tables}=require('../data');
const { getLogger } = require('../core/logging'); // 👈 8



const findAll=async()=>{
    return await getKnex()(tables.book)
    // .where(`${tables.book}.collectionId`, collectionId)
    .select()
    .orderBy('title','ASC')
}

 const findById=async(id)=>{
    return await getKnex()(tables.book)
    .select()
    .where(`${tables.book}.bookId`, id)
}
const findByGenre=async(genre)=>{
    return await getKnex()(tables.book)
    .select()
    .where(`${tables.book}.genre`, genre)
}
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
const create=async({author,title,genre,collectionBookId})=>{
    try {
        const [id] = await getKnex()(tables.book)
          .insert({
            author,
            title,
            genre,
            collectionBookId
            
           
          });
        return  id;
      } catch (e) {
        console.error(e);
        throw new Error('Failed to create book');
          };
       
      }
    const deleteById=async(id)=>{
        return await getKnex()(tables.book)
        .where(`${tables.book}.bookId`,id)
        .del();
    }
    /**
 * Upadate a book.
 *
 * @param {object} book - The transaction to create.
 * @param {string} book.title - Amount deposited/withdrawn.
 * @param {string} book.genre - Date of the transaction.
 * @param {string} book.author - Id of the place the transaction happened.
 * * @param {number} book.collectionBookId - Id of the place the transaction happened.

 * 
 * @returns {Promise<number>} Created book's id
 */
    const updateById=async(id,{genre, title,author,collectionBookId})=>{
    await getKnex()(tables.book)
        .where(`${tables.book}.bookId`,id)
        .update({
            genre,title,author,collectionBookId
        })
    return id;
    }
    const findCount = async () => {
        const [count] = await getKnex()(tables.book)
          .count();
      
        return count['count(*)'];
      };
    
    


module.exports={findAll,findById,findByGenre,create,deleteById,updateById,findCount}