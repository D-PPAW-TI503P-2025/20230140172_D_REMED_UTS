const { Book } = require('./models');
const { sequelize } = require('./config/database');

const seedBooks = async () => {
    try {
        await sequelize.sync({ force: true });
        console.log('✅ Database synchronized');

        const books = await Book.bulkCreate([
            {
                title: 'To Kill a Mockingbird',
                author: 'Harper Lee',
                stock: 5
            },
            {
                title: '1984',
                author: 'George Orwell',
                stock: 3
            },
            {
                title: 'The Great Gatsby',
                author: 'F. Scott Fitzgerald',
                stock: 7
            },
            {
                title: 'Pride and Prejudice',
                author: 'Jane Austen',
                stock: 4
            },
            {
                title: 'The Catcher in the Rye',
                author: 'J.D. Salinger',
                stock: 6
            },
            {
                title: 'Harry Potter and the Philosopher\'s Stone',
                author: 'J.K. Rowling',
                stock: 10
            },
            {
                title: 'The Hobbit',
                author: 'J.R.R. Tolkien',
                stock: 8
            },
            {
                title: 'The Lord of the Rings',
                author: 'J.R.R. Tolkien',
                stock: 5
            }
        ]);

        console.log(`✅ Successfully seeded ${books.length} books`);
        console.log('📚 Sample books:');
        books.forEach(book => {
            console.log(`   - ${book.title} by ${book.author} (Stock: ${book.stock})`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedBooks();
