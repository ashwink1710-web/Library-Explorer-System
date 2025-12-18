const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Book = require('./models/Book');
const Author = require('./models/Author');
const Genre = require('./models/Genre');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Book.deleteMany({});
    await Author.deleteMany({});
    await Genre.deleteMany({});

    // Create Admin User
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@library.com',
      password: 'admin123456',
      role: 'admin',
      phone: '9876543210',
      address: 'Admin Address',
      isActive: true,
    });
    console.log('✓ Admin user created:', adminUser.email);

    // Create Regular User
    const regularUser = await User.create({
      name: 'Regular User',
      email: 'user@library.com',
      password: 'user123456',
      role: 'user',
      phone: '9876543211',
      address: 'User Address',
      isActive: true,
    });
    console.log('✓ Regular user created:', regularUser.email);

    // Create Genres
    const genres = await Genre.insertMany([
      { name: 'Fiction', description: 'Fictional stories and novels' },
      { name: 'Science Fiction', description: 'Science fiction and futuristic tales' },
      { name: 'Mystery', description: 'Mystery and thriller novels' },
      { name: 'Romance', description: 'Romantic novels' },
      { name: 'Non-Fiction', description: 'Non-fictional books' },
    ]);
    console.log('✓ Genres created:', genres.length);

    // Create Authors
    const authors = await Author.insertMany([
      { name: 'J.K. Rowling', biography: 'British author of Harry Potter series' },
      { name: 'George R. R. Martin', biography: 'American writer of A Song of Ice and Fire' },
      { name: 'Stephen King', biography: 'American horror fiction author' },
      { name: 'Agatha Christie', biography: 'British mystery novelist' },
      { name: 'Isaac Asimov', biography: 'American science fiction writer' },
    ]);
    console.log('✓ Authors created:', authors.length);

    // Create Books
    const books = await Book.insertMany([
      {
        title: 'Harry Potter and the Philosopher\'s Stone',
        author: authors[0]._id,
        genre: genres[0]._id,
        isbn: '978-0747532699',
        publishedYear: 1997,
        description: 'A young wizard discovers his magical heritage',
        availability: 'Available',
        totalCopies: 5,
        availableCopies: 5,
      },
      {
        title: 'A Game of Thrones',
        author: authors[1]._id,
        genre: genres[0]._id,
        isbn: '978-0553103540',
        publishedYear: 1996,
        description: 'Epic fantasy with multiple POVs',
        availability: 'Available',
        totalCopies: 3,
        availableCopies: 3,
      },
      {
        title: 'The Shining',
        author: authors[2]._id,
        genre: genres[2]._id,
        isbn: '978-0385333312',
        publishedYear: 1977,
        description: 'A psychological horror novel',
        availability: 'Available',
        totalCopies: 2,
        availableCopies: 2,
      },
      {
        title: 'Murder on the Orient Express',
        author: authors[3]._id,
        genre: genres[2]._id,
        isbn: '978-0062073556',
        publishedYear: 1934,
        description: 'A classic mystery novel',
        availability: 'Available',
        totalCopies: 4,
        availableCopies: 4,
      },
      {
        title: 'Foundation',
        author: authors[4]._id,
        genre: genres[1]._id,
        isbn: '978-0553293357',
        publishedYear: 1951,
        description: 'Science fiction classic about intergalactic empire',
        availability: 'Available',
        totalCopies: 2,
        availableCopies: 2,
      },
    ]);
    console.log('✓ Books created:', books.length);

    console.log('\n✓ Database seeded successfully!');
    console.log('\n--- Test Credentials ---');
    console.log('Admin: admin@library.com / admin123456');
    console.log('User: user@library.com / user123456');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedData();
