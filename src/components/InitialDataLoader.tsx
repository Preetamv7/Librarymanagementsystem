import { useEffect } from 'react';
import { useLibrary } from '../hooks/useLibrary';
import { sampleBooks, sampleUsers } from '../utils/sampleData';

export function InitialDataLoader() {
  const { books, users, addBook, addUser } = useLibrary();

  useEffect(() => {
    // Only add sample data if no data exists
    if (books.length === 0) {
      sampleBooks.forEach(book => addBook(book));
    }
    
    if (users.length <= 1) { // Only default librarian exists
      sampleUsers.forEach(user => addUser(user));
    }
  }, [books.length, users.length, addBook, addUser]);

  return null; // This component doesn't render anything
}
