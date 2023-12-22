const { tables } = require('..');

module.exports = {

  seed: async (knex) => {
    await knex(tables.book).delete();

    await knex(tables.book).insert([
      { author: 'Brandon Sanderson', title: 'The Way of Kings', genre: 'Fantasy', collectionId: 1 },
      { author: 'Dan Brown', title: 'The Da Vinci Code', genre: 'Thriller', collectionId: 1 },
      { author: 'Agatha Christie', title: 'Murder on the Orient Express', genre: 'Detective', collectionId: 1 },
      { author: 'J.K. Rowling', title: 'Harry Potter and the Sorcerer\'s Stone', genre: 'Young Adult', collectionId: 3 },
      { author: 'George Orwell', title: '1984', genre: 'Dystopian', collectionId: 1 },
      { author: 'Harper Lee', title: 'To Kill a Mockingbird', genre: 'Classic', collectionId: 1 },
      { author: 'Gabriel Garcia Marquez', title: 'One Hundred Years of Solitude', genre: 'Magical Realism', collectionId: 3 },
      { author: 'Jane Austen', title: 'Pride and Prejudice', genre: 'Romance', collectionId: 1 },
      { author: 'Tolkien', title: 'The Hobbit', genre: 'Fantasy', collectionId: 1 },
      { author: 'Khaled Hosseini', title: 'The Kite Runner', genre: 'Drama', collectionId: 1 },
      { author: 'Suzanne Collins', title: 'The Hunger Games', genre: 'Sci-Fi', collectionId: 3 },
      { author: 'Ernest Hemingway', title: 'The Old Man and the Sea', genre: 'Adventure', collectionId: 1 },
      { author: 'Ray Bradbury', title: 'Fahrenheit 451', genre: 'Science Fiction', collectionId: 1 },
      { author: 'J.R.R. Tolkien', title: 'The Lord of the Rings', genre: 'Fantasy', collectionId: 1 },
      { author: 'Neil Gaiman', title: 'American Gods', genre: 'Fantasy', collectionId: 1 },
      { author: 'Aldous Huxley', title: 'Brave New World', genre: 'Dystopian', collectionId: 3 },
      { author: 'Isaac Asimov', title: 'Foundation', genre: 'Sci-Fi', collectionId: 1 },
      { author: 'Jane Austen', title: 'Sense and Sensibility', genre: 'Romance', collectionId: 1 },
      { author: 'Markus Zusak', title: 'The Book Thief', genre: 'Historical Fiction', collectionId: 1 },
      { author: 'C.S. Lewis', title: 'The Lion, the Witch and the Wardrobe', genre: 'Fantasy', collectionId: 3 },
    ]);
  },
};
