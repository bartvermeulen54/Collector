const bookRepo=require('../repository/book')
const ServiceError = require('../core/serviceError');
const handleDBError = require('./_handleDBError');

/**
 * Get all books.
 *
 */
const getAll=async()=>{
    const books=await bookRepo.findAll();
    return {books};
}

/**
 * Get all books by collectionId.
 *
 * @param {number} [collection.id] - collectionId of book.
 */
const getByCollectionId=async(id)=>{
    const books = await bookRepo.findByCollectionId(id);
    
      return {books};
}

/**
 * Update a book by id.
 *
 * @param {object} book - Book to update.
 * @param {number} id - id of the book to update.
 * @param {string} [book.title] - Title of the book.
 * @param {string} [book.author] - Author of the book.
 * @param {string} [book.genre] - Genre of the book.
 * @param {string} [book.collectionId] - CollectionId of the book.
 * @param {string} [book.publicationDate] - PublicationDate of the book.
 */
const updateById=async(id,{title , author, genre,collectionId,publicationDate})=>{
try {
    
    await bookRepo.updateById(id,{title ,genre, author, collectionId,publicationDate});
    return ([title ,genre, author, collectionId,publicationDate]);

} catch (error) {
    throw ServiceError.notFound(`Book with ID ${id} not found`, { id })
      
}

}
const deleteById=async(id)=>{
    try {
        await bookRepo.deleteById(id);

    } catch (error) {
        throw ServiceError.notFound(`Book with ID ${id} not found`, { id })
    }
}
/**
 * Create a new book.
 *
 * @param {object} book - Book to create.
 * @param {string} [book.title] - Title of the book.
 * @param {string} [book.author] - Author of the book.
 * @param {string} [book.genre] - Genre of the book.
 * @param {string} [book.collectionId] - CollectionId of the book.
 * @param {string} [book.publicationDate] - PublicationDate of the book.
 */
const create=async({ author,title, genre,collectionId,publicationDate})=>
{
    try {
        const newBook=await bookRepo.create({
            author,
            title,
            genre,
            collectionId    ,
            publicationDate
        }); 
        return  newBook;
    } catch (error) {
        throw handleDBError(error); 
      }
};


module.exports={getAll,create,getByCollectionId,updateById,deleteById}
