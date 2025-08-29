import type { Book, User, BorrowRecord } from '../types';

const STORAGE_KEYS = {
  BOOKS: 'library_books',
  USERS: 'library_users',
  BORROW_RECORDS: 'library_borrow_records',
} as const;

export const storageService = {
  // Books
  async getBooks(): Promise<Book[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKS);
      if (!data) return [];
      
      const books = JSON.parse(data);
      // Convert date strings back to Date objects
      return books.map((book: Book) => ({
        ...book,
        addedDate: new Date(book.addedDate),
      }));
    } catch (error) {
      console.error('Error loading books:', error);
      return [];
    }
  },

  async saveBooks(books: Book[]): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
    } catch (error) {
      console.error('Error saving books:', error);
    }
  },

  // Users
  async getUsers(): Promise<User[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USERS);
      if (!data) return [];
      
      const users = JSON.parse(data);
      // Convert date strings back to Date objects
      return users.map((user: User) => ({
        ...user,
        joinDate: new Date(user.joinDate),
      }));
    } catch (error) {
      console.error('Error loading users:', error);
      return [];
    }
  },

  async saveUsers(users: User[]): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving users:', error);
    }
  },

  // Borrow Records
  async getBorrowRecords(): Promise<BorrowRecord[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BORROW_RECORDS);
      if (!data) return [];
      
      const records = JSON.parse(data);
      // Convert date strings back to Date objects
      return records.map((record: BorrowRecord) => ({
        ...record,
        borrowDate: new Date(record.borrowDate),
        dueDate: new Date(record.dueDate),
        returnDate: record.returnDate ? new Date(record.returnDate) : undefined,
      }));
    } catch (error) {
      console.error('Error loading borrow records:', error);
      return [];
    }
  },

  async saveBorrowRecords(records: BorrowRecord[]): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEYS.BORROW_RECORDS, JSON.stringify(records));
    } catch (error) {
      console.error('Error saving borrow records:', error);
    }
  },

  // Clear all data
  async clearAll(): Promise<void> {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
};
