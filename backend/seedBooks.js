const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Book = require('./models/Book');
const Author = require('./models/Author');
const Genre = require('./models/Genre');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

// Famous authors
const authorsData = [
  { name: 'J.K. Rowling', biography: 'British author best known for the Harry Potter series', nationality: 'British' },
  { name: 'George Orwell', biography: 'English novelist known for 1984 and Animal Farm', nationality: 'British' },
  { name: 'Jane Austen', biography: 'English novelist known for Pride and Prejudice', nationality: 'British' },
  { name: 'Mark Twain', biography: 'American author of Tom Sawyer and Huckleberry Finn', nationality: 'American' },
  { name: 'Charles Dickens', biography: 'Victorian era English writer', nationality: 'British' },
  { name: 'Ernest Hemingway', biography: 'American novelist and Nobel Prize winner', nationality: 'American' },
  { name: 'F. Scott Fitzgerald', biography: 'American novelist of the Jazz Age', nationality: 'American' },
  { name: 'Harper Lee', biography: 'American novelist known for To Kill a Mockingbird', nationality: 'American' },
  { name: 'Gabriel García Márquez', biography: 'Colombian novelist and Nobel Prize winner', nationality: 'Colombian' },
  { name: 'Leo Tolstoy', biography: 'Russian writer regarded as one of the greatest authors', nationality: 'Russian' },
  { name: 'Fyodor Dostoevsky', biography: 'Russian novelist and philosopher', nationality: 'Russian' },
  { name: 'William Shakespeare', biography: 'English playwright and poet', nationality: 'British' },
  { name: 'Homer', biography: 'Ancient Greek author of the Iliad and Odyssey', nationality: 'Greek' },
  { name: 'Victor Hugo', biography: 'French poet and novelist', nationality: 'French' },
  { name: 'Oscar Wilde', biography: 'Irish poet and playwright', nationality: 'Irish' },
  { name: 'Agatha Christie', biography: 'English writer known for detective novels', nationality: 'British' },
  { name: 'Stephen King', biography: 'American author of horror and supernatural fiction', nationality: 'American' },
  { name: 'J.R.R. Tolkien', biography: 'English writer and author of The Lord of the Rings', nationality: 'British' },
  { name: 'Dan Brown', biography: 'American author known for The Da Vinci Code', nationality: 'American' },
  { name: 'Paulo Coelho', biography: 'Brazilian lyricist and novelist', nationality: 'Brazilian' },
  { name: 'George R.R. Martin', biography: 'American novelist known for A Song of Ice and Fire', nationality: 'American' },
  { name: 'Isaac Asimov', biography: 'American writer and professor of biochemistry', nationality: 'American' },
  { name: 'Arthur Conan Doyle', biography: 'British writer who created Sherlock Holmes', nationality: 'British' },
  { name: 'Mary Shelley', biography: 'English novelist who wrote Frankenstein', nationality: 'British' },
  { name: 'Bram Stoker', biography: 'Irish author best known for Dracula', nationality: 'Irish' },
  { name: 'Jules Verne', biography: 'French novelist known for science fiction', nationality: 'French' },
  { name: 'H.G. Wells', biography: 'English writer known as Father of Science Fiction', nationality: 'British' },
  { name: 'Ray Bradbury', biography: 'American author known for Fahrenheit 451', nationality: 'American' },
  { name: 'Aldous Huxley', biography: 'English writer and philosopher', nationality: 'British' },
  { name: 'Franz Kafka', biography: 'German-speaking Bohemian novelist', nationality: 'Czech' },
  { name: 'Virginia Woolf', biography: 'English writer and modernist', nationality: 'British' },
  { name: 'Emily Brontë', biography: 'English novelist and poet', nationality: 'British' },
  { name: 'Charlotte Brontë', biography: 'English novelist and poet', nationality: 'British' },
  { name: 'Herman Melville', biography: 'American novelist known for Moby-Dick', nationality: 'American' },
  { name: 'Nathaniel Hawthorne', biography: 'American novelist and short story writer', nationality: 'American' },
  { name: 'John Steinbeck', biography: 'American author and Nobel Prize winner', nationality: 'American' },
  { name: 'Khaled Hosseini', biography: 'Afghan-American novelist', nationality: 'Afghan-American' },
  { name: 'Suzanne Collins', biography: 'American author of The Hunger Games', nationality: 'American' },
  { name: 'Veronica Roth', biography: 'American novelist known for Divergent', nationality: 'American' },
  { name: 'John Green', biography: 'American author of young adult fiction', nationality: 'American' },
  { name: 'Stan Lee', biography: 'American comic book writer and Marvel Comics legend', nationality: 'American' },
  { name: 'Frank Miller', biography: 'American comic book writer and artist', nationality: 'American' },
  { name: 'Alan Moore', biography: 'English comic book writer known for Watchmen', nationality: 'British' },
  { name: 'Walter Isaacson', biography: 'American author and journalist known for biographies', nationality: 'American' },
  { name: 'David McCullough', biography: 'American author and historian', nationality: 'American' },
  { name: 'Doris Kearns Goodwin', biography: 'American biographer and historian', nationality: 'American' },
  { name: 'Ron Chernow', biography: 'American biographer and journalist', nationality: 'American' },
  { name: 'Michelle Obama', biography: 'Former First Lady of the United States', nationality: 'American' },
  { name: 'Barack Obama', biography: '44th President of the United States', nationality: 'American' },
  { name: 'Nelson Mandela', biography: 'South African anti-apartheid revolutionary and President', nationality: 'South African' },
  { name: 'Malala Yousafzai', biography: 'Pakistani activist and Nobel Prize laureate', nationality: 'Pakistani' },
  { name: 'Anne Frank', biography: 'German-Dutch diarist of Jewish heritage', nationality: 'German-Dutch' },
  { name: 'Elie Wiesel', biography: 'Romanian-born American writer and Holocaust survivor', nationality: 'American' },
  { name: 'Trevor Noah', biography: 'South African comedian and television host', nationality: 'South African' },
  { name: 'Tara Westover', biography: 'American memoirist and historian', nationality: 'American' },
  { name: 'Maya Angelou', biography: 'American poet and civil rights activist', nationality: 'American' },
  { name: 'Grant Morrison', biography: 'Scottish comic book writer', nationality: 'Scottish' },
  { name: 'Neil Gaiman', biography: 'English author known for comics and fantasy', nationality: 'British' },
  { name: 'Brian K. Vaughan', biography: 'American comic book writer', nationality: 'American' },
];

// Genres
const genresData = [
  { name: 'Fiction', description: 'Literary works of imagination' },
  { name: 'Classic', description: 'Timeless literary works' },
  { name: 'Science Fiction', description: 'Speculative fiction with scientific concepts' },
  { name: 'Fantasy', description: 'Fiction with magical or supernatural elements' },
  { name: 'Mystery', description: 'Fiction dealing with puzzling crimes' },
  { name: 'Thriller', description: 'Suspenseful and exciting fiction' },
  { name: 'Romance', description: 'Stories focused on romantic relationships' },
  { name: 'Horror', description: 'Fiction intended to frighten readers' },
  { name: 'Historical Fiction', description: 'Fiction set in the past' },
  { name: 'Adventure', description: 'Exciting stories with action' },
  { name: 'Drama', description: 'Serious narrative fiction' },
  { name: 'Young Adult', description: 'Fiction for teenage readers' },
  { name: 'Dystopian', description: 'Fiction set in oppressive societies' },
  { name: 'Philosophy', description: 'Works exploring fundamental questions' },
  { name: 'Biography', description: 'Account of someone\'s life' },
  { name: 'Superhero', description: 'Stories featuring superheroes and comic book characters' },
  { name: 'Autobiography', description: 'Self-written account of one\'s life' },
  { name: 'Memoir', description: 'Personal memories and experiences' },
  { name: 'Graphic Novel', description: 'Stories told through sequential art' },
];

// 100 Famous Books with cover images from Open Library
const booksData = [
  // Harry Potter Series
  { title: "Harry Potter and the Philosopher's Stone", authorName: 'J.K. Rowling', genreName: 'Fantasy', isbn: '9780747532699', year: 1997, description: 'A young wizard discovers his magical heritage and begins his education at Hogwarts.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg' },
  { title: 'Harry Potter and the Chamber of Secrets', authorName: 'J.K. Rowling', genreName: 'Fantasy', isbn: '9780747538486', year: 1998, description: 'Harry returns to Hogwarts and uncovers the mystery of the Chamber of Secrets.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780747538486-L.jpg' },
  { title: 'Harry Potter and the Prisoner of Azkaban', authorName: 'J.K. Rowling', genreName: 'Fantasy', isbn: '9780747542155', year: 1999, description: 'Harry learns about his godfather Sirius Black who escaped from Azkaban.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780747542155-L.jpg' },
  { title: 'Harry Potter and the Goblet of Fire', authorName: 'J.K. Rowling', genreName: 'Fantasy', isbn: '9780747546245', year: 2000, description: 'Harry competes in the dangerous Triwizard Tournament.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780747546245-L.jpg' },
  { title: 'Harry Potter and the Order of the Phoenix', authorName: 'J.K. Rowling', genreName: 'Fantasy', isbn: '9780747551003', year: 2003, description: 'Harry forms Dumbledore\'s Army to fight against Voldemort.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780747551003-L.jpg' },
  { title: 'Harry Potter and the Half-Blood Prince', authorName: 'J.K. Rowling', genreName: 'Fantasy', isbn: '9780747581086', year: 2005, description: 'Harry learns about Voldemort\'s past and the Horcruxes.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780747581086-L.jpg' },
  { title: 'Harry Potter and the Deathly Hallows', authorName: 'J.K. Rowling', genreName: 'Fantasy', isbn: '9780747591054', year: 2007, description: 'The final battle between Harry and Voldemort.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780747591054-L.jpg' },
  
  // Classic Literature
  { title: '1984', authorName: 'George Orwell', genreName: 'Dystopian', isbn: '9780451524935', year: 1949, description: 'A dystopian novel about totalitarian regime and surveillance.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg' },
  { title: 'Animal Farm', authorName: 'George Orwell', genreName: 'Classic', isbn: '9780451526342', year: 1945, description: 'An allegorical novella about a group of farm animals who rebel.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg' },
  { title: 'Pride and Prejudice', authorName: 'Jane Austen', genreName: 'Romance', isbn: '9780141439518', year: 1813, description: 'A romantic novel about Elizabeth Bennet and Mr. Darcy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg' },
  { title: 'Sense and Sensibility', authorName: 'Jane Austen', genreName: 'Romance', isbn: '9780141439662', year: 1811, description: 'The story of the Dashwood sisters and their romantic pursuits.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439662-L.jpg' },
  { title: 'Emma', authorName: 'Jane Austen', genreName: 'Romance', isbn: '9780141439587', year: 1815, description: 'A comedy about youthful hubris and romantic misunderstandings.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439587-L.jpg' },
  { title: 'The Adventures of Tom Sawyer', authorName: 'Mark Twain', genreName: 'Adventure', isbn: '9780143107330', year: 1876, description: 'The adventures of a young boy growing up along the Mississippi River.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780143107330-L.jpg' },
  { title: 'Adventures of Huckleberry Finn', authorName: 'Mark Twain', genreName: 'Adventure', isbn: '9780142437179', year: 1884, description: 'Huck Finn\'s journey down the Mississippi River with escaped slave Jim.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780142437179-L.jpg' },
  { title: 'A Tale of Two Cities', authorName: 'Charles Dickens', genreName: 'Historical Fiction', isbn: '9780141439600', year: 1859, description: 'A historical novel set during the French Revolution.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439600-L.jpg' },
  { title: 'Great Expectations', authorName: 'Charles Dickens', genreName: 'Classic', isbn: '9780141439563', year: 1861, description: 'The story of orphan Pip and his growth and personal development.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439563-L.jpg' },
  { title: 'Oliver Twist', authorName: 'Charles Dickens', genreName: 'Classic', isbn: '9780141439747', year: 1838, description: 'The story of an orphan boy and his struggles in London.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439747-L.jpg' },
  { title: 'David Copperfield', authorName: 'Charles Dickens', genreName: 'Classic', isbn: '9780140439441', year: 1850, description: 'A semi-autobiographical novel following David from childhood to maturity.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140439441-L.jpg' },
  { title: 'A Christmas Carol', authorName: 'Charles Dickens', genreName: 'Classic', isbn: '9780141324524', year: 1843, description: 'The story of Ebenezer Scrooge and the ghosts of Christmas.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141324524-L.jpg' },
  
  // Hemingway & Fitzgerald
  { title: 'The Old Man and the Sea', authorName: 'Ernest Hemingway', genreName: 'Fiction', isbn: '9780684801223', year: 1952, description: 'An old fisherman\'s epic struggle with a giant marlin.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780684801223-L.jpg' },
  { title: 'A Farewell to Arms', authorName: 'Ernest Hemingway', genreName: 'Historical Fiction', isbn: '9780684801469', year: 1929, description: 'A love story set during World War I.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780684801469-L.jpg' },
  { title: 'For Whom the Bell Tolls', authorName: 'Ernest Hemingway', genreName: 'Historical Fiction', isbn: '9780684803357', year: 1940, description: 'A story set during the Spanish Civil War.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780684803357-L.jpg' },
  { title: 'The Great Gatsby', authorName: 'F. Scott Fitzgerald', genreName: 'Classic', isbn: '9780743273565', year: 1925, description: 'A story of the mysteriously wealthy Jay Gatsby and his love for Daisy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg' },
  { title: 'To Kill a Mockingbird', authorName: 'Harper Lee', genreName: 'Classic', isbn: '9780061120084', year: 1960, description: 'A story about racial injustice in the American South.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg' },
  
  // Latin American & Russian Literature
  { title: 'One Hundred Years of Solitude', authorName: 'Gabriel García Márquez', genreName: 'Fiction', isbn: '9780060883287', year: 1967, description: 'The multi-generational story of the Buendía family.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780060883287-L.jpg' },
  { title: 'Love in the Time of Cholera', authorName: 'Gabriel García Márquez', genreName: 'Romance', isbn: '9780307389732', year: 1985, description: 'A love story spanning fifty years.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780307389732-L.jpg' },
  { title: 'War and Peace', authorName: 'Leo Tolstoy', genreName: 'Historical Fiction', isbn: '9780140447934', year: 1869, description: 'An epic novel of Russian society during the Napoleonic Era.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140447934-L.jpg' },
  { title: 'Anna Karenina', authorName: 'Leo Tolstoy', genreName: 'Classic', isbn: '9780143035008', year: 1877, description: 'A tragic story of married aristocrat Anna Karenina.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780143035008-L.jpg' },
  { title: 'Crime and Punishment', authorName: 'Fyodor Dostoevsky', genreName: 'Classic', isbn: '9780143058144', year: 1866, description: 'The mental anguish of a murderer seeking redemption.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780143058144-L.jpg' },
  { title: 'The Brothers Karamazov', authorName: 'Fyodor Dostoevsky', genreName: 'Classic', isbn: '9780374528379', year: 1880, description: 'A philosophical novel about faith, doubt, and reason.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780374528379-L.jpg' },
  
  // Shakespeare & Ancient
  { title: 'Hamlet', authorName: 'William Shakespeare', genreName: 'Drama', isbn: '9780743477123', year: 1603, description: 'The tragedy of Prince Hamlet seeking revenge.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743477123-L.jpg' },
  { title: 'Romeo and Juliet', authorName: 'William Shakespeare', genreName: 'Drama', isbn: '9780743477116', year: 1597, description: 'The tragic love story of two young lovers.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743477116-L.jpg' },
  { title: 'Macbeth', authorName: 'William Shakespeare', genreName: 'Drama', isbn: '9780743477109', year: 1606, description: 'A tragedy about ambition and its consequences.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743477109-L.jpg' },
  { title: 'Othello', authorName: 'William Shakespeare', genreName: 'Drama', isbn: '9780743477550', year: 1604, description: 'A tragedy of jealousy and betrayal.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743477550-L.jpg' },
  { title: 'The Odyssey', authorName: 'Homer', genreName: 'Classic', isbn: '9780140268867', year: -800, description: 'The epic journey of Odysseus returning home after the Trojan War.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140268867-L.jpg' },
  { title: 'The Iliad', authorName: 'Homer', genreName: 'Classic', isbn: '9780140275360', year: -750, description: 'The epic tale of the Trojan War.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140275360-L.jpg' },
  
  // French Literature
  { title: 'Les Misérables', authorName: 'Victor Hugo', genreName: 'Historical Fiction', isbn: '9780451419439', year: 1862, description: 'The story of Jean Valjean and his redemption.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780451419439-L.jpg' },
  { title: 'The Hunchback of Notre-Dame', authorName: 'Victor Hugo', genreName: 'Classic', isbn: '9780140443530', year: 1831, description: 'The story of Quasimodo and Esmeralda in medieval Paris.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140443530-L.jpg' },
  { title: 'The Picture of Dorian Gray', authorName: 'Oscar Wilde', genreName: 'Classic', isbn: '9780141439570', year: 1890, description: 'A man whose portrait ages while he remains young.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439570-L.jpg' },
  
  // Mystery & Detective
  { title: 'Murder on the Orient Express', authorName: 'Agatha Christie', genreName: 'Mystery', isbn: '9780062073501', year: 1934, description: 'Hercule Poirot investigates a murder on a train.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062073501-L.jpg' },
  { title: 'And Then There Were None', authorName: 'Agatha Christie', genreName: 'Mystery', isbn: '9780062073488', year: 1939, description: 'Ten strangers are lured to an island and murdered one by one.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg' },
  { title: 'The Murder of Roger Ackroyd', authorName: 'Agatha Christie', genreName: 'Mystery', isbn: '9780062073563', year: 1926, description: 'Hercule Poirot investigates a murder in a small village.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062073563-L.jpg' },
  { title: 'Death on the Nile', authorName: 'Agatha Christie', genreName: 'Mystery', isbn: '9780062073556', year: 1937, description: 'A murder mystery set on a cruise down the Nile.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062073556-L.jpg' },
  { title: 'The Hound of the Baskervilles', authorName: 'Arthur Conan Doyle', genreName: 'Mystery', isbn: '9780141034416', year: 1902, description: 'Sherlock Holmes investigates the legend of a supernatural hound.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141034416-L.jpg' },
  { title: 'A Study in Scarlet', authorName: 'Arthur Conan Doyle', genreName: 'Mystery', isbn: '9780140439083', year: 1887, description: 'The first appearance of Sherlock Holmes.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg' },
  { title: 'The Adventures of Sherlock Holmes', authorName: 'Arthur Conan Doyle', genreName: 'Mystery', isbn: '9780140439076', year: 1892, description: 'A collection of Sherlock Holmes short stories.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140439076-L.jpg' },
  
  // Horror & Gothic
  { title: 'The Shining', authorName: 'Stephen King', genreName: 'Horror', isbn: '9780307743657', year: 1977, description: 'A family becomes caretakers of an isolated hotel with dark secrets.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780307743657-L.jpg' },
  { title: 'It', authorName: 'Stephen King', genreName: 'Horror', isbn: '9781501142970', year: 1986, description: 'A group of children face a shape-shifting monster.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781501142970-L.jpg' },
  { title: 'Carrie', authorName: 'Stephen King', genreName: 'Horror', isbn: '9780307743664', year: 1974, description: 'A bullied teenager discovers she has telekinetic powers.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780307743664-L.jpg' },
  { title: 'The Stand', authorName: 'Stephen King', genreName: 'Horror', isbn: '9780307743688', year: 1978, description: 'A post-apocalyptic horror novel about a pandemic.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780307743688-L.jpg' },
  { title: 'Misery', authorName: 'Stephen King', genreName: 'Horror', isbn: '9781501143106', year: 1987, description: 'A writer held captive by his self-proclaimed number one fan.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781501143106-L.jpg' },
  { title: 'Frankenstein', authorName: 'Mary Shelley', genreName: 'Horror', isbn: '9780141439471', year: 1818, description: 'A scientist creates a sapient creature through science.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg' },
  { title: 'Dracula', authorName: 'Bram Stoker', genreName: 'Horror', isbn: '9780141439846', year: 1897, description: 'The classic vampire novel about Count Dracula.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439846-L.jpg' },
  
  // Fantasy & Science Fiction
  { title: 'The Hobbit', authorName: 'J.R.R. Tolkien', genreName: 'Fantasy', isbn: '9780547928227', year: 1937, description: 'Bilbo Baggins embarks on an unexpected adventure.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg' },
  { title: 'The Fellowship of the Ring', authorName: 'J.R.R. Tolkien', genreName: 'Fantasy', isbn: '9780547928210', year: 1954, description: 'The first part of The Lord of the Rings trilogy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780547928210-L.jpg' },
  { title: 'The Two Towers', authorName: 'J.R.R. Tolkien', genreName: 'Fantasy', isbn: '9780547928203', year: 1954, description: 'The second part of The Lord of the Rings trilogy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780547928203-L.jpg' },
  { title: 'The Return of the King', authorName: 'J.R.R. Tolkien', genreName: 'Fantasy', isbn: '9780547928197', year: 1955, description: 'The final part of The Lord of the Rings trilogy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780547928197-L.jpg' },
  { title: 'A Game of Thrones', authorName: 'George R.R. Martin', genreName: 'Fantasy', isbn: '9780553593716', year: 1996, description: 'The first book in A Song of Ice and Fire series.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg' },
  { title: 'A Clash of Kings', authorName: 'George R.R. Martin', genreName: 'Fantasy', isbn: '9780553579901', year: 1998, description: 'The second book in A Song of Ice and Fire series.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780553579901-L.jpg' },
  { title: 'A Storm of Swords', authorName: 'George R.R. Martin', genreName: 'Fantasy', isbn: '9780553573428', year: 2000, description: 'The third book in A Song of Ice and Fire series.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780553573428-L.jpg' },
  { title: 'Foundation', authorName: 'Isaac Asimov', genreName: 'Science Fiction', isbn: '9780553293357', year: 1951, description: 'The first book in the Foundation series about a galactic empire.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780553293357-L.jpg' },
  { title: 'I, Robot', authorName: 'Isaac Asimov', genreName: 'Science Fiction', isbn: '9780553382563', year: 1950, description: 'A collection of robot stories exploring the Three Laws of Robotics.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780553382563-L.jpg' },
  
  // Jules Verne & H.G. Wells
  { title: 'Twenty Thousand Leagues Under the Sea', authorName: 'Jules Verne', genreName: 'Science Fiction', isbn: '9780140449068', year: 1870, description: 'Captain Nemo and his submarine Nautilus.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140449068-L.jpg' },
  { title: 'Around the World in Eighty Days', authorName: 'Jules Verne', genreName: 'Adventure', isbn: '9780140367119', year: 1873, description: 'Phileas Fogg attempts to circumnavigate the world.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140367119-L.jpg' },
  { title: 'Journey to the Center of the Earth', authorName: 'Jules Verne', genreName: 'Science Fiction', isbn: '9780141441979', year: 1864, description: 'An expedition to the center of the Earth.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141441979-L.jpg' },
  { title: 'The Time Machine', authorName: 'H.G. Wells', genreName: 'Science Fiction', isbn: '9780141439976', year: 1895, description: 'A scientist travels to the far future.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439976-L.jpg' },
  { title: 'The War of the Worlds', authorName: 'H.G. Wells', genreName: 'Science Fiction', isbn: '9780141441030', year: 1898, description: 'A Martian invasion of Earth.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141441030-L.jpg' },
  { title: 'The Invisible Man', authorName: 'H.G. Wells', genreName: 'Science Fiction', isbn: '9780141439983', year: 1897, description: 'A scientist discovers how to become invisible.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439983-L.jpg' },
  
  // Dystopian & Modern Classics
  { title: 'Fahrenheit 451', authorName: 'Ray Bradbury', genreName: 'Dystopian', isbn: '9781451673319', year: 1953, description: 'A future society where books are banned and burned.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg' },
  { title: 'Brave New World', authorName: 'Aldous Huxley', genreName: 'Dystopian', isbn: '9780060850524', year: 1932, description: 'A dystopian society controlled through pleasure.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg' },
  { title: 'The Metamorphosis', authorName: 'Franz Kafka', genreName: 'Fiction', isbn: '9780141023458', year: 1915, description: 'A man wakes up transformed into a giant insect.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141023458-L.jpg' },
  { title: 'Mrs Dalloway', authorName: 'Virginia Woolf', genreName: 'Fiction', isbn: '9780156628709', year: 1925, description: 'A day in the life of Clarissa Dalloway in post-war London.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780156628709-L.jpg' },
  { title: 'To the Lighthouse', authorName: 'Virginia Woolf', genreName: 'Fiction', isbn: '9780156907392', year: 1927, description: 'A pioneering modernist novel about the Ramsay family.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780156907392-L.jpg' },
  
  // Brontë Sisters
  { title: 'Wuthering Heights', authorName: 'Emily Brontë', genreName: 'Classic', isbn: '9780141439556', year: 1847, description: 'The passionate love story of Heathcliff and Catherine.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439556-L.jpg' },
  { title: 'Jane Eyre', authorName: 'Charlotte Brontë', genreName: 'Classic', isbn: '9780141441146', year: 1847, description: 'The story of an independent young governess.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780141441146-L.jpg' },
  
  // American Classics
  { title: 'Moby-Dick', authorName: 'Herman Melville', genreName: 'Classic', isbn: '9780142437247', year: 1851, description: 'Captain Ahab\'s obsessive quest for the white whale.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780142437247-L.jpg' },
  { title: 'The Scarlet Letter', authorName: 'Nathaniel Hawthorne', genreName: 'Classic', isbn: '9780142437261', year: 1850, description: 'A woman condemned for adultery in Puritan Boston.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780142437261-L.jpg' },
  { title: 'Of Mice and Men', authorName: 'John Steinbeck', genreName: 'Fiction', isbn: '9780140186420', year: 1937, description: 'Two displaced migrant ranch workers during the Great Depression.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140186420-L.jpg' },
  { title: 'The Grapes of Wrath', authorName: 'John Steinbeck', genreName: 'Fiction', isbn: '9780143039433', year: 1939, description: 'The Joad family\'s journey during the Dust Bowl.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780143039433-L.jpg' },
  { title: 'East of Eden', authorName: 'John Steinbeck', genreName: 'Fiction', isbn: '9780140186390', year: 1952, description: 'An epic novel following two families in California.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780140186390-L.jpg' },
  
  // Modern Bestsellers
  { title: 'The Da Vinci Code', authorName: 'Dan Brown', genreName: 'Thriller', isbn: '9780307474278', year: 2003, description: 'Robert Langdon investigates a murder in the Louvre.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg' },
  { title: 'Angels & Demons', authorName: 'Dan Brown', genreName: 'Thriller', isbn: '9781416524793', year: 2000, description: 'Robert Langdon battles the Illuminati.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781416524793-L.jpg' },
  { title: 'The Alchemist', authorName: 'Paulo Coelho', genreName: 'Fiction', isbn: '9780062315007', year: 1988, description: 'A shepherd boy\'s journey to find treasure in Egypt.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg' },
  { title: 'The Kite Runner', authorName: 'Khaled Hosseini', genreName: 'Fiction', isbn: '9781594631931', year: 2003, description: 'A story of friendship and redemption in Afghanistan.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg' },
  { title: 'A Thousand Splendid Suns', authorName: 'Khaled Hosseini', genreName: 'Fiction', isbn: '9781594483851', year: 2007, description: 'The story of two Afghan women.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781594483851-L.jpg' },
  
  // Young Adult
  { title: 'The Hunger Games', authorName: 'Suzanne Collins', genreName: 'Young Adult', isbn: '9780439023481', year: 2008, description: 'Katniss Everdeen fights for survival in a dystopian competition.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780439023481-L.jpg' },
  { title: 'Catching Fire', authorName: 'Suzanne Collins', genreName: 'Young Adult', isbn: '9780439023498', year: 2009, description: 'The second book in The Hunger Games trilogy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780439023498-L.jpg' },
  { title: 'Mockingjay', authorName: 'Suzanne Collins', genreName: 'Young Adult', isbn: '9780439023511', year: 2010, description: 'The final book in The Hunger Games trilogy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780439023511-L.jpg' },
  { title: 'Divergent', authorName: 'Veronica Roth', genreName: 'Young Adult', isbn: '9780062024039', year: 2011, description: 'In a divided society, Tris must choose her faction.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062024039-L.jpg' },
  { title: 'Insurgent', authorName: 'Veronica Roth', genreName: 'Young Adult', isbn: '9780062024046', year: 2012, description: 'The second book in the Divergent series.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062024046-L.jpg' },
  { title: 'Allegiant', authorName: 'Veronica Roth', genreName: 'Young Adult', isbn: '9780062024060', year: 2013, description: 'The final book in the Divergent series.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780062024060-L.jpg' },
  { title: 'The Fault in Our Stars', authorName: 'John Green', genreName: 'Young Adult', isbn: '9780525478812', year: 2012, description: 'Two teenagers fall in love at a cancer support group.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780525478812-L.jpg' },
  { title: 'Looking for Alaska', authorName: 'John Green', genreName: 'Young Adult', isbn: '9780142402511', year: 2005, description: 'A teenager searches for meaning after tragedy.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780142402511-L.jpg' },
  { title: 'Paper Towns', authorName: 'John Green', genreName: 'Young Adult', isbn: '9780142414934', year: 2008, description: 'A young man searches for his mysterious neighbor.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780142414934-L.jpg' },
  
  // Superhero & Graphic Novels
  { title: 'Batman: The Dark Knight Returns', authorName: 'Frank Miller', genreName: 'Superhero', isbn: '9781563893421', year: 1986, description: 'An aging Batman returns to fight crime in a dystopian Gotham City.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781563893421-L.jpg' },
  { title: 'Batman: Year One', authorName: 'Frank Miller', genreName: 'Superhero', isbn: '9781401207526', year: 1987, description: 'The origin story of Batman and James Gordon.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401207526-L.jpg' },
  { title: 'Watchmen', authorName: 'Alan Moore', genreName: 'Superhero', isbn: '9781401245252', year: 1987, description: 'A groundbreaking deconstruction of the superhero genre.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401245252-L.jpg' },
  { title: 'V for Vendetta', authorName: 'Alan Moore', genreName: 'Graphic Novel', isbn: '9781401208417', year: 1988, description: 'A masked vigilante fights against a totalitarian government.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401208417-L.jpg' },
  { title: 'Batman: The Killing Joke', authorName: 'Alan Moore', genreName: 'Superhero', isbn: '9781401216672', year: 1988, description: 'The definitive Joker origin story.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401216672-L.jpg' },
  { title: 'Superman: Red Son', authorName: 'Grant Morrison', genreName: 'Superhero', isbn: '9781401247119', year: 2003, description: 'What if Superman landed in the Soviet Union instead of Kansas?', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401247119-L.jpg' },
  { title: 'All-Star Superman', authorName: 'Grant Morrison', genreName: 'Superhero', isbn: '9781401232054', year: 2011, description: 'Superman faces his final days after being poisoned by the sun.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401232054-L.jpg' },
  { title: 'Batman: Arkham Asylum', authorName: 'Grant Morrison', genreName: 'Superhero', isbn: '9781401251246', year: 1989, description: 'Batman enters Arkham Asylum to confront his greatest foes.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401251246-L.jpg' },
  { title: 'Kingdom Come', authorName: 'Alan Moore', genreName: 'Superhero', isbn: '9781401220341', year: 1996, description: 'An apocalyptic tale of DC superheroes in the near future.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401220341-L.jpg' },
  { title: 'The Sandman Vol. 1: Preludes & Nocturnes', authorName: 'Neil Gaiman', genreName: 'Graphic Novel', isbn: '9781401225759', year: 1989, description: 'The beginning of the epic Sandman saga.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781401225759-L.jpg' },
  { title: 'Saga Volume 1', authorName: 'Brian K. Vaughan', genreName: 'Graphic Novel', isbn: '9781607066019', year: 2012, description: 'An epic space opera about star-crossed lovers from warring planets.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781607066019-L.jpg' },
  { title: 'Y: The Last Man Vol. 1', authorName: 'Brian K. Vaughan', genreName: 'Graphic Novel', isbn: '9781563899805', year: 2003, description: 'The last man on Earth after a plague kills all males.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781563899805-L.jpg' },
  { title: 'Spider-Man: Kraven\'s Last Hunt', authorName: 'Stan Lee', genreName: 'Superhero', isbn: '9780785134503', year: 1987, description: 'Kraven the Hunter\'s final confrontation with Spider-Man.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780785134503-L.jpg' },
  { title: 'X-Men: Dark Phoenix Saga', authorName: 'Stan Lee', genreName: 'Superhero', isbn: '9780785164210', year: 1980, description: 'Jean Grey becomes the all-powerful Dark Phoenix.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780785164210-L.jpg' },
  { title: 'Civil War', authorName: 'Stan Lee', genreName: 'Superhero', isbn: '9780785121794', year: 2007, description: 'Marvel heroes divided over superhero registration.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780785121794-L.jpg' },
  
  // Biography & Autobiography
  { title: 'Steve Jobs', authorName: 'Walter Isaacson', genreName: 'Biography', isbn: '9781451648539', year: 2011, description: 'The authorized biography of Apple co-founder Steve Jobs.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781451648539-L.jpg' },
  { title: 'Einstein: His Life and Universe', authorName: 'Walter Isaacson', genreName: 'Biography', isbn: '9780743264747', year: 2007, description: 'A comprehensive biography of Albert Einstein.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743264747-L.jpg' },
  { title: 'Benjamin Franklin: An American Life', authorName: 'Walter Isaacson', genreName: 'Biography', isbn: '9780743258074', year: 2003, description: 'The life of one of America\'s founding fathers.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743258074-L.jpg' },
  { title: 'Leonardo da Vinci', authorName: 'Walter Isaacson', genreName: 'Biography', isbn: '9781501139154', year: 2017, description: 'A biography of the Renaissance genius.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781501139154-L.jpg' },
  { title: 'John Adams', authorName: 'David McCullough', genreName: 'Biography', isbn: '9780743223133', year: 2001, description: 'Biography of the second President of the United States.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743223133-L.jpg' },
  { title: 'Truman', authorName: 'David McCullough', genreName: 'Biography', isbn: '9780671456542', year: 1992, description: 'Biography of President Harry S. Truman.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780671456542-L.jpg' },
  { title: 'The Wright Brothers', authorName: 'David McCullough', genreName: 'Biography', isbn: '9781476728742', year: 2015, description: 'The story of aviation pioneers Orville and Wilbur Wright.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781476728742-L.jpg' },
  { title: 'Team of Rivals', authorName: 'Doris Kearns Goodwin', genreName: 'Biography', isbn: '9780743270755', year: 2005, description: 'Abraham Lincoln and his cabinet during the Civil War.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780743270755-L.jpg' },
  { title: 'Alexander Hamilton', authorName: 'Ron Chernow', genreName: 'Biography', isbn: '9780143034759', year: 2004, description: 'The definitive biography of Alexander Hamilton.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780143034759-L.jpg' },
  { title: 'Washington: A Life', authorName: 'Ron Chernow', genreName: 'Biography', isbn: '9780143119968', year: 2010, description: 'A comprehensive biography of George Washington.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780143119968-L.jpg' },
  { title: 'Grant', authorName: 'Ron Chernow', genreName: 'Biography', isbn: '9781594204876', year: 2017, description: 'Biography of Ulysses S. Grant.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781594204876-L.jpg' },
  { title: 'Becoming', authorName: 'Michelle Obama', genreName: 'Autobiography', isbn: '9781524763138', year: 2018, description: 'Michelle Obama\'s inspiring memoir.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781524763138-L.jpg' },
  { title: 'A Promised Land', authorName: 'Barack Obama', genreName: 'Autobiography', isbn: '9781524763169', year: 2020, description: 'Barack Obama\'s presidential memoir.', coverImage: 'https://covers.openlibrary.org/b/isbn/9781524763169-L.jpg' },
  { title: 'Long Walk to Freedom', authorName: 'Nelson Mandela', genreName: 'Autobiography', isbn: '9780316548182', year: 1994, description: 'Nelson Mandela\'s autobiography.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780316548182-L.jpg' },
  { title: 'I Am Malala', authorName: 'Malala Yousafzai', genreName: 'Autobiography', isbn: '9780316322423', year: 2013, description: 'Malala\'s story of courage and fight for education.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780316322423-L.jpg' },
  { title: 'The Diary of a Young Girl', authorName: 'Anne Frank', genreName: 'Autobiography', isbn: '9780553296983', year: 1947, description: 'Anne Frank\'s diary during the Holocaust.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780553296983-L.jpg' },
  { title: 'Night', authorName: 'Elie Wiesel', genreName: 'Memoir', isbn: '9780374500016', year: 1960, description: 'A Holocaust survivor\'s memoir.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780374500016-L.jpg' },
  { title: 'Born a Crime', authorName: 'Trevor Noah', genreName: 'Autobiography', isbn: '9780399588174', year: 2016, description: 'Trevor Noah\'s memoir about growing up in South Africa.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780399588174-L.jpg' },
  { title: 'Educated', authorName: 'Tara Westover', genreName: 'Memoir', isbn: '9780399590504', year: 2018, description: 'A memoir about a woman who leaves her survivalist family.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg' },
  { title: 'I Know Why the Caged Bird Sings', authorName: 'Maya Angelou', genreName: 'Autobiography', isbn: '9780345514400', year: 1969, description: 'Maya Angelou\'s powerful autobiography.', coverImage: 'https://covers.openlibrary.org/b/isbn/9780345514400-L.jpg' },
];

const seedBooks = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Book.deleteMany({});
    await Author.deleteMany({});
    await Genre.deleteMany({});

    console.log('Cleared existing data...');

    // Create genres
    const createdGenres = {};
    for (const genreData of genresData) {
      const genre = await Genre.create(genreData);
      createdGenres[genre.name] = genre._id;
    }
    console.log(`✓ Created ${Object.keys(createdGenres).length} genres`);

    // Create authors
    const createdAuthors = {};
    for (const authorData of authorsData) {
      const author = await Author.create(authorData);
      createdAuthors[author.name] = author._id;
    }
    console.log(`✓ Created ${Object.keys(createdAuthors).length} authors`);

    // Create books
    let bookCount = 0;
    for (const bookData of booksData) {
      const authorId = createdAuthors[bookData.authorName];
      const genreId = createdGenres[bookData.genreName];

      if (authorId && genreId) {
        await Book.create({
          title: bookData.title,
          author: authorId,
          genre: genreId,
          isbn: bookData.isbn,
          publicationYear: bookData.year,
          description: bookData.description,
          coverImage: bookData.coverImage,
          availability: 'Available',
          totalCopies: Math.floor(Math.random() * 5) + 2,
          availableCopies: Math.floor(Math.random() * 5) + 1,
          status: 'Available',
        });
        bookCount++;
      }
    }

    console.log(`✓ Created ${bookCount} books`);
    console.log('\n✅ Database seeded successfully with 100 famous books!');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedBooks();
