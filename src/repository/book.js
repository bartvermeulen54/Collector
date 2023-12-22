const {getKnex,tables}=require('../data');
const { getLogger } = require('../core/logging');



      /**
 * Get all books 
 */
const findAll=async()=>{
    return await getKnex()(tables.book)
    .select()
    .orderBy('title','ASC')
}

      /**
 * Get all books by collectionid
 *
 * @param {object} book - The book to create.
 * @param {number} id - collectionid of books to get.
 */
 const findByCollectionId=async(id)=>{
    return await getKnex()(tables.book)
    .select()
    .where(`${tables.book}.collectionId`, id)
}

/**
 * Create a new book.
 *
 * @param {object} book - The book to create.
 * @param {string} book.title - Title of the book.
 * @param {string} book.genre - Genre of the book.
 * @param {string} book.author - Author of the booj.
 * @param {number} book.collectionId - CollectionId of the book .
 * @param {string} book.publicationDate - PublicationDate of the book .
 */
const create=async({author,title,genre,collectionId,publicationDate})=>{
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

      /**
 * Delete a book by id
 *
 * @param {object} book - The book to create.
 * @param {number} id - id of book to delete.
 */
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
 * Update a book by id.
 *
 * @param {object} book - The book to update.
 * @param {number} book.id - The id of the book to update.
 * @param {string} book.title - Title of the book.
 * @param {string} book.genre - Genre of the book.
 * @param {string} book.author - Author of the booj.
 * @param {number} book.collectionId - CollectionId of the book .
 * @param {string} book.publicationDate - PublicationDate of the book .
 * 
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

module.exports={findAll,findByCollectionId,create,deleteById,updateById}