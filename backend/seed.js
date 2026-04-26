const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./models/Book');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected for Seeding'))
  .catch(err => console.error('MongoDB connection error:', err));

const seedBooks = async () => {
  try {
    await Book.deleteMany(); // Clear existing books
    
    const books = [
      {
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self Help",
        coverImage: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "No matter your goals, Atomic Habits offers a proven framework for improving--every day.",
        tableOfContents: ["Chapter 1: The Surprising Power of Atomic Habits", "Chapter 2: How Your Habits Shape Your Identity", "Chapter 3: How to Build Better Habits in 4 Simple Steps"],
        purchaseLink: "https://www.amazon.com/dp/0735211299"
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "A mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.",
        tableOfContents: ["Prologue", "Part One", "Part Two", "Epilogue"],
        purchaseLink: "https://www.amazon.com/dp/0062315005"
      },
      {
        title: "Dune",
        author: "Frank Herbert",
        category: "Science Fiction",
        coverImage: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides.",
        tableOfContents: ["Book One: Dune", "Book Two: Muad'Dib", "Book Three: The Prophet"],
        purchaseLink: "https://www.amazon.com/dp/0441172717"
      },
      {
        title: "1984",
        author: "George Orwell",
        category: "Dystopian",
        coverImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.",
        tableOfContents: ["Part 1", "Part 2", "Part 3", "Appendix: The Principles of Newspeak"],
        purchaseLink: "https://www.amazon.com/dp/0451524934"
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Classic",
        coverImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Compassionate, dramatic, and deeply moving, To Kill A Mockingbird takes readers to the roots of human behavior.",
        tableOfContents: ["Part One (Chapters 1-11)", "Part Two (Chapters 12-31)"],
        purchaseLink: "https://www.amazon.com/dp/0060935464"
      },
      {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Classic",
        coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.",
        tableOfContents: ["Chapter 1", "Chapter 2", "Chapter 3", "Chapter 4", "Chapter 5"],
        purchaseLink: "https://www.amazon.com/dp/0743273565"
      },
      {
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        category: "Finance",
        coverImage: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not!",
        tableOfContents: ["Chapter 1: Rich Dad, Poor Dad", "Chapter 2: The Rich Don't Work for Money", "Chapter 3: Why Teach Financial Literacy?"],
        purchaseLink: "https://www.amazon.com/dp/1612681131"
      },
      {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        category: "Fantasy",
        coverImage: "https://images.unsplash.com/photo-1618666012174-83b441c0bc76?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Harry Potter has never played a sport while flying on a broomstick.",
        tableOfContents: ["Chapter 1: The Boy Who Lived", "Chapter 2: The Vanishing Glass", "Chapter 3: The Letters from No One"],
        purchaseLink: "https://www.amazon.com/dp/059035342X"
      },
      {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fantasy",
        coverImage: "https://m.media-amazon.com/images/I/418jD+Rsd5L._SY445_SX342_FMwebp_.jpg",
        description: "In a hole in the ground there lived a hobbit.",
        tableOfContents: ["Chapter 1: An Unexpected Party", "Chapter 2: Roast Mutton", "Chapter 3: A Short Rest"],
        purchaseLink: "https://www.amazon.com/dp/054792822X"
      },
      {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "A Brief History of Humankind.",
        tableOfContents: ["Part One: The Cognitive Revolution", "Part Two: The Agricultural Revolution", "Part Three: The Unification of Humankind"],
        purchaseLink: "https://www.amazon.com/dp/0062316095"
      },
      {
        title: "The Subtle Art of Not Giving a F*ck",
        author: "Mark Manson",
        category: "Self Help",
        coverImage: "https://m.media-amazon.com/images/I/51mN3bY0JjL._SY445_SX342_FMwebp_.jpg",
        description: "A Counterintuitive Approach to Living a Good Life.",
        tableOfContents: ["Chapter 1: Don't Try", "Chapter 2: Happiness Is a Problem", "Chapter 3: You Are Not Special"],
        purchaseLink: "https://www.amazon.com/dp/0062457713"
      },
      {
        title: "Meditations",
        author: "Marcus Aurelius",
        category: "Philosophy",
        coverImage: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "The private thoughts of the world's most powerful man.",
        tableOfContents: ["Book 1", "Book 2", "Book 3", "Book 4"],
        purchaseLink: "https://www.amazon.com/dp/0812968255"
      },
      {
        title: "Thinking, Fast and Slow",
        author: "Daniel Kahneman",
        category: "Psychology",
        coverImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "The groundbreaking tour of the mind and explains the two systems that drive the way we think.",
        tableOfContents: ["Part 1: Two Systems", "Part 2: Heuristics and Biases", "Part 3: Overconfidence"],
        purchaseLink: "https://www.amazon.com/dp/0374533555"
      },
      {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "Finance",
        coverImage: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Timeless lessons on wealth, greed, and happiness doing well with money isn't necessarily about what you know. It's about how you behave.",
        tableOfContents: ["Chapter 1: No One's Crazy", "Chapter 2: Luck & Risk", "Chapter 3: Never Enough"],
        purchaseLink: "https://www.amazon.com/dp/0857197681"
      },
      {
        title: "Project Hail Mary",
        author: "Andy Weir",
        category: "Science Fiction",
        coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "A lone astronaut must save the earth from disaster in this incredible new science-based thriller from the #1 New York Times bestselling author of The Martian.",
        tableOfContents: ["Chapter 1", "Chapter 2", "Chapter 3"],
        purchaseLink: "https://www.amazon.com/dp/0593135202"
      },
      {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Romance",
        coverImage: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Since its immediate success in 1813, Pride and Prejudice has remained one of the most popular novels in the English language.",
        tableOfContents: ["Volume 1", "Volume 2", "Volume 3"],
        purchaseLink: "https://www.amazon.com/dp/0141439513"
      },
      {
        title: "The 48 Laws of Power",
        author: "Robert Greene",
        category: "Self Help",
        coverImage: "https://m.media-amazon.com/images/I/31nBZyucGTL._SY445_SX342_FMwebp_.jpg",
        description: "Amoral, cunning, ruthless, and instructive, this multi-million-copy New York Times bestseller is the definitive manual for anyone interested in gaining, observing, or defending against ultimate control.",
        tableOfContents: ["Law 1: Never Outshine the Master", "Law 2: Never Put Too Much Trust in Friends", "Law 3: Conceal Your Intentions"],
        purchaseLink: "https://www.amazon.com/dp/0140280197"
      },
      {
        title: "Steve Jobs",
        author: "Walter Isaacson",
        category: "Biography",
        coverImage: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "The exclusive biography of Steve Jobs.",
        tableOfContents: ["Chapter 1: Childhood", "Chapter 2: Odd Couple", "Chapter 3: The Dropout"],
        purchaseLink: "https://www.amazon.com/dp/1451648537"
      },
      {
        title: "Shoe Dog",
        author: "Phil Knight",
        category: "Biography",
        coverImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "A Memoir by the Creator of Nike.",
        tableOfContents: ["Part One", "Part Two", "Night"],
        purchaseLink: "https://www.amazon.com/dp/1501135929"
      },
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Technology",
        coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "A Handbook of Agile Software Craftsmanship.",
        tableOfContents: ["Chapter 1: Clean Code", "Chapter 2: Meaningful Names", "Chapter 3: Functions"],
        purchaseLink: "https://www.amazon.com/dp/0132350882"
      },
      {
        title: "Warmth",
        author: "Ritvik Singh",
        category: "Poetry",
        coverImage: "https://m.media-amazon.com/images/I/41s8dz7FemL._SX342_SY445_FMwebp_.jpg",
        description: "A beautiful collection of poetry touching upon love, loss, and the warmth of human connection.",
        tableOfContents: ["Part 1: The Cold", "Part 2: The Spark", "Part 3: Warmth"],
        purchaseLink: "https://www.amazon.in/Warmth-Anyone-Bestselling-Rithvik-Original/dp/0143469525/ref=sr_1_2?crid=6U7ZYE4BEJBC&dib=eyJ2IjoiMSJ9.kRATthU4DErImAjukICYRbps3NRxyZAyEtpy4wZkYKHUm4MoYe5Ivp5-3HNfxF3ZKtR3dNdYf5UA4avSoEE-dqjRp-ykmSjLfMxzvophg95xe_DZlpiXxeho44JcldfUOMHSQ7OtsgwsaVRlFeH28rGDIzCmMXz44Mcd1s8x4M4QeiDgaqmSSpPIkZry4gLRE7OBd37BDU7TwBrt7iKH7iEHTO02bnwltQ8clM_eYTw.1U0dVvwtUw_ihvoowvnBE9O28KGe7bnVRSxcNDoW2Ds&dib_tag=se&keywords=warmth+book&qid=1776940063&sprefix=warmt%2Caps%2C429&sr=8-2"
      },
      {
        title: "Too Good to Be True",
        author: "Prajakta Koli",
        category: "Romance",
        coverImage: "https://m.media-amazon.com/images/I/818vo2TWp+L._SY522_.jpg",
        description: "A heartwarming and completely relatable romance novel about finding love in the most unexpected places.",
        tableOfContents: ["Chapter 1: The Meet Cute", "Chapter 2: Complications", "Chapter 3: The Grand Gesture"],
        purchaseLink: "https://www.amazon.in/dp/936569339X/?bestFormat=true&k=to%20good%20to%20be%20true&ref_=nb_sb_ss_w_scx-ent-bk-ww_k0_1_6_de&crid=28AQQ2OFTB7PL&sprefix=to%20goo"
      }
    ];

    await Book.insertMany(books);
    console.log('Books Seeded Successfully with Purchase Links and Fixed Covers!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedBooks();
