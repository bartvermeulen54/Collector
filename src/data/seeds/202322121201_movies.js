const { tables } = require('..');

module.exports = {

  seed: async (knex) => {
    await knex(tables.movie).delete();

    await knex(tables.movie).insert([
      { director: 'Christopher Nolan', title: 'Inception', genre: 'Sci-Fi', collectionId: 2 },
      { director: 'Quentin Tarantino', title: 'Pulp Fiction', genre: 'Crime', collectionId: 2 },
      { director: 'Steven Spielberg', title: 'Jurassic Park', genre: 'Adventure', collectionId: 2 },
      { director: 'Greta Gerwig', title: 'Little Women', genre: 'Drama', collectionId: 2 },
      { director: 'Hayao Miyazaki', title: 'Spirited Away', genre: 'Animation', collectionId: 2 },
      { director: 'Martin Scorsese', title: 'The Departed', genre: 'Thriller', collectionId: 2 },
      { director: 'Denis Villeneuve', title: 'Blade Runner 2049', genre: 'Sci-Fi', collectionId: 2 },
      { director: 'James Cameron', title: 'Avatar', genre: 'Action', collectionId: 2 },
      { director: 'Alfred Hitchcock', title: 'Psycho', genre: 'Horror', collectionId: 2 },
      { director: 'George Lucas', title: 'Star Wars: Episode IV - A New Hope', genre: 'Sci-Fi', collectionId: 2 },
      { director: 'Jordan Peele', title: 'Get Out', genre: 'Horror', collectionId: 2 },
      { director: 'Stanley Kubrick', title: '2001: A Space Odyssey', genre: 'Sci-Fi', collectionId: 2 },
      { director: 'Makoto Shinkai', title: 'Your Name', genre: 'Animation', collectionId: 2 },
      { director: 'Ridley Scott', title: 'The Martian', genre: 'Sci-Fi', collectionId: 2 },
      { director: 'Francis Ford Coppola', title: 'The Godfather', genre: 'Crime', collectionId: 2 },
      { director: 'Wes Anderson', title: 'The Grand Budapest Hotel', genre: 'Comedy', collectionId: 2 },
    
    ]);
    
  },
};
