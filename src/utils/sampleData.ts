import type { Book, User } from '../types';

export const sampleBooks: Omit<Book, 'id' | 'addedDate'>[] = [
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0-06-112008-4",
    genre: "Fiction",
    publishedYear: 1960,
    description: "A gripping, heart-wrenching, and wholly remarkable tale of coming-of-age in a South poisoned by virulent prejudice.",
    totalCopies: 5,
    availableCopies: 3,
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop&q=80"
  },
  {
    title: "1984",
    author: "George Orwell",
    isbn: "978-0-452-28423-4",
    genre: "Dystopian Fiction",
    publishedYear: 1949,
    description: "A dystopian social science fiction novel that follows the life of Winston Smith, a low-ranking member of 'the Party'.",
    totalCopies: 4,
    availableCopies: 2,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&q=80"
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "978-0-14-143951-8",
    genre: "Romance",
    publishedYear: 1813,
    description: "A romantic novel that critiques the British landed gentry at the end of the 18th century.",
    totalCopies: 6,
    availableCopies: 4,
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop&q=80"
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0-7432-7356-5",
    genre: "Fiction",
    publishedYear: 1925,
    description: "A classic American novel set in the Jazz Age that explores themes of decadence, idealism, and social upheaval.",
    totalCopies: 3,
    availableCopies: 1,
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop&q=80"
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    isbn: "978-0-7475-3269-9",
    genre: "Fantasy",
    publishedYear: 1997,
    description: "The first novel in the Harry Potter series about a young wizard's journey.",
    totalCopies: 8,
    availableCopies: 6,
    imageUrl: "https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=300&h=400&fit=crop&q=80"
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "978-0-316-76948-0",
    genre: "Fiction",
    publishedYear: 1951,
    description: "A novel about teenage rebellion and angst, following Holden Caulfield's experiences in New York City.",
    totalCopies: 4,
    availableCopies: 3,
    imageUrl: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&h=400&fit=crop&q=80"
  },
  {
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    isbn: "978-0-544-00341-5",
    genre: "Fantasy",
    publishedYear: 1954,
    description: "An epic high fantasy novel that follows the quest to destroy the One Ring.",
    totalCopies: 7,
    availableCopies: 5,
    imageUrl: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=300&h=400&fit=crop&q=80"
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    isbn: "978-0-441-01259-5",
    genre: "Science Fiction",
    publishedYear: 1965,
    description: "A science fiction novel set in the distant future amidst a feudal interstellar society.",
    totalCopies: 5,
    availableCopies: 2,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=400&fit=crop&q=80"
  }
];

export const sampleUsers: Omit<User, 'id' | 'joinDate'>[] = [
  {
    email: "john.doe@email.com",
    firstName: "John",
    lastName: "Doe",
    role: "member",
    isActive: true,
    phone: "+1-555-0123",
    address: "123 Main St, Anytown, USA"
  },
  {
    email: "jane.smith@email.com",
    firstName: "Jane",
    lastName: "Smith",
    role: "member",
    isActive: true,
    phone: "+1-555-0124",
    address: "456 Oak Ave, Somewhere, USA"
  },
  {
    email: "bob.wilson@email.com",
    firstName: "Bob",
    lastName: "Wilson",
    role: "member",
    isActive: true,
    phone: "+1-555-0125",
    address: "789 Pine St, Elsewhere, USA"
  },
  {
    email: "alice.brown@email.com",
    firstName: "Alice",
    lastName: "Brown",
    role: "member",
    isActive: false,
    phone: "+1-555-0126",
    address: "321 Elm St, Nowhere, USA"
  }
];
