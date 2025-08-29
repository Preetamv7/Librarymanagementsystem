import React, { createContext, useReducer, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Book, User, BorrowRecord, LibraryStats, Notification } from '../types';
import { storageService } from '../utils/storage';

interface LibraryState {
  books: Book[];
  users: User[];
  borrowRecords: BorrowRecord[];
  currentUser: User | null;
  stats: LibraryStats;
  notifications: Notification[];
  loading: boolean;
  error: string | null;
}

type LibraryAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_BOOKS'; payload: Book[] }
  | { type: 'ADD_BOOK'; payload: Book }
  | { type: 'UPDATE_BOOK'; payload: Book }
  | { type: 'DELETE_BOOK'; payload: string }
  | { type: 'SET_USERS'; payload: User[] }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'DELETE_USER'; payload: string }
  | { type: 'SET_CURRENT_USER'; payload: User | null }
  | { type: 'SET_BORROW_RECORDS'; payload: BorrowRecord[] }
  | { type: 'ADD_BORROW_RECORD'; payload: BorrowRecord }
  | { type: 'UPDATE_BORROW_RECORD'; payload: BorrowRecord }
  | { type: 'SET_STATS'; payload: LibraryStats }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string };

const initialState: LibraryState = {
  books: [],
  users: [],
  borrowRecords: [],
  currentUser: null,
  stats: {
    totalBooks: 0,
    availableBooks: 0,
    borrowedBooks: 0,
    totalMembers: 0,
    activeMembers: 0,
    overdueBooks: 0,
    totalFines: 0,
  },
  notifications: [],
  loading: false,
  error: null,
};

function libraryReducer(state: LibraryState, action: LibraryAction): LibraryState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_BOOKS':
      return { ...state, books: action.payload };
    case 'ADD_BOOK':
      return { ...state, books: [...state.books, action.payload] };
    case 'UPDATE_BOOK':
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload.id ? action.payload : book
        ),
      };
    case 'DELETE_BOOK':
      return {
        ...state,
        books: state.books.filter(book => book.id !== action.payload),
      };
    case 'SET_USERS':
      return { ...state, users: action.payload };
    case 'ADD_USER':
      return { ...state, users: [...state.users, action.payload] };
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map(user =>
          user.id === action.payload.id ? action.payload : user
        ),
      };
    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter(user => user.id !== action.payload),
      };
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload };
    case 'SET_BORROW_RECORDS':
      return { ...state, borrowRecords: action.payload };
    case 'ADD_BORROW_RECORD':
      return { ...state, borrowRecords: [...state.borrowRecords, action.payload] };
    case 'UPDATE_BORROW_RECORD':
      return {
        ...state,
        borrowRecords: state.borrowRecords.map(record =>
          record.id === action.payload.id ? action.payload : record
        ),
      };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    default:
      return state;
  }
}

interface LibraryContextType extends LibraryState {
  dispatch: React.Dispatch<LibraryAction>;
  addBook: (book: Omit<Book, 'id' | 'addedDate'>) => void;
  updateBook: (book: Book) => void;
  deleteBook: (id: string) => void;
  addUser: (user: Omit<User, 'id' | 'joinDate'>) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  borrowBook: (bookId: string, userId: string) => void;
  returnBook: (borrowRecordId: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  calculateStats: () => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export { LibraryContext };

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(libraryReducer, initialState);

  // Load data from localStorage on initialization
  useEffect(() => {
    const loadData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        
        const books = await storageService.getBooks();
        const users = await storageService.getUsers();
        const borrowRecords = await storageService.getBorrowRecords();
        
        dispatch({ type: 'SET_BOOKS', payload: books });
        dispatch({ type: 'SET_USERS', payload: users });
        dispatch({ type: 'SET_BORROW_RECORDS', payload: borrowRecords });
        
        // Set a default librarian user if no users exist
        if (users.length === 0) {
          const defaultLibrarian: User = {
            id: '1',
            email: 'librarian@library.com',
            firstName: 'Admin',
            lastName: 'Librarian',
            role: 'librarian',
            joinDate: new Date(),
            isActive: true,
          };
          dispatch({ type: 'ADD_USER', payload: defaultLibrarian });
          dispatch({ type: 'SET_CURRENT_USER', payload: defaultLibrarian });
          await storageService.saveUsers([defaultLibrarian]);
        } else {
          // Set the first librarian as current user
          const librarian = users.find((u: User) => u.role === 'librarian');
          if (librarian) {
            dispatch({ type: 'SET_CURRENT_USER', payload: librarian });
          }
        }
      } catch {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load data' });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadData();
  }, []);

  // Save data to localStorage when state changes
  useEffect(() => {
    if (state.books.length > 0) {
      storageService.saveBooks(state.books);
    }
  }, [state.books]);

  useEffect(() => {
    if (state.users.length > 0) {
      storageService.saveUsers(state.users);
    }
  }, [state.users]);

  useEffect(() => {
    if (state.borrowRecords.length > 0) {
      storageService.saveBorrowRecords(state.borrowRecords);
    }
  }, [state.borrowRecords]);

  const addBook = (bookData: Omit<Book, 'id' | 'addedDate'>) => {
    const book: Book = {
      ...bookData,
      id: Date.now().toString(),
      addedDate: new Date(),
    };
    dispatch({ type: 'ADD_BOOK', payload: book });
  };

  const updateBook = (book: Book) => {
    dispatch({ type: 'UPDATE_BOOK', payload: book });
  };

  const deleteBook = (id: string) => {
    dispatch({ type: 'DELETE_BOOK', payload: id });
  };

  const addUser = (userData: Omit<User, 'id' | 'joinDate'>) => {
    const user: User = {
      ...userData,
      id: Date.now().toString(),
      joinDate: new Date(),
    };
    dispatch({ type: 'ADD_USER', payload: user });
  };

  const updateUser = (user: User) => {
    dispatch({ type: 'UPDATE_USER', payload: user });
  };

  const deleteUser = (id: string) => {
    dispatch({ type: 'DELETE_USER', payload: id });
  };

  const borrowBook = (bookId: string, userId: string) => {
    const book = state.books.find(b => b.id === bookId);
    if (!book || book.availableCopies <= 0) return;

    const borrowRecord: BorrowRecord = {
      id: Date.now().toString(),
      bookId,
      userId,
      borrowDate: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
      status: 'active',
      renewalCount: 0,
    };

    const updatedBook: Book = {
      ...book,
      availableCopies: book.availableCopies - 1,
    };

    dispatch({ type: 'ADD_BORROW_RECORD', payload: borrowRecord });
    dispatch({ type: 'UPDATE_BOOK', payload: updatedBook });
  };

  const returnBook = (borrowRecordId: string) => {
    const record = state.borrowRecords.find(r => r.id === borrowRecordId);
    if (!record) return;

    const book = state.books.find(b => b.id === record.bookId);
    if (!book) return;

    const updatedRecord: BorrowRecord = {
      ...record,
      returnDate: new Date(),
      status: 'returned',
    };

    const updatedBook: Book = {
      ...book,
      availableCopies: book.availableCopies + 1,
    };

    dispatch({ type: 'UPDATE_BORROW_RECORD', payload: updatedRecord });
    dispatch({ type: 'UPDATE_BOOK', payload: updatedBook });
  };

  const addNotification = (notificationData: Omit<Notification, 'id' | 'timestamp'>) => {
    const notification: Notification = {
      ...notificationData,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });

    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id });
    }, 5000);
  };

  const removeNotification = (id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  };

  const calculateStats = useCallback(() => {
    const totalBooks = state.books.reduce((sum, book) => sum + book.totalCopies, 0);
    const availableBooks = state.books.reduce((sum, book) => sum + book.availableCopies, 0);
    const borrowedBooks = totalBooks - availableBooks;
    const totalMembers = state.users.filter(u => u.role === 'member').length;
    const activeMembers = state.users.filter(u => u.role === 'member' && u.isActive).length;
    
    const now = new Date();
    const overdueBooks = state.borrowRecords.filter(
      record => record.status === 'active' && record.dueDate < now
    ).length;

    const stats: LibraryStats = {
      totalBooks,
      availableBooks,
      borrowedBooks,
      totalMembers,
      activeMembers,
      overdueBooks,
      totalFines: 0, // TODO: Calculate based on overdue books
    };

    dispatch({ type: 'SET_STATS', payload: stats });
  }, [state.books, state.users, state.borrowRecords]);

  // Recalculate stats when relevant data changes
  useEffect(() => {
    calculateStats();
  }, [calculateStats]);

  const value: LibraryContextType = {
    ...state,
    dispatch,
    addBook,
    updateBook,
    deleteBook,
    addUser,
    updateUser,
    deleteUser,
    borrowBook,
    returnBook,
    addNotification,
    removeNotification,
    calculateStats,
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}
