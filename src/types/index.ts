export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publishedYear: number;
  description: string;
  totalCopies: number;
  availableCopies: number;
  imageUrl?: string;
  addedDate: Date;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'librarian' | 'member';
  joinDate: Date;
  isActive: boolean;
  phone?: string;
  address?: string;
}

export interface BorrowRecord {
  id: string;
  bookId: string;
  userId: string;
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: 'active' | 'returned' | 'overdue';
  renewalCount: number;
  fine?: number;
}

export interface LibraryStats {
  totalBooks: number;
  availableBooks: number;
  borrowedBooks: number;
  totalMembers: number;
  activeMembers: number;
  overdueBooks: number;
  totalFines: number;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: Date;
}

export interface SearchFilters {
  query: string;
  genre: string;
  author: string;
  availability: 'all' | 'available' | 'borrowed';
}
