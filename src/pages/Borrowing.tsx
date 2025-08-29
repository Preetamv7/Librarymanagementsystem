import { useState } from 'react';
import { BookOpen, User, Calendar, Search, ArrowRight, Clock, AlertTriangle } from 'lucide-react';
import { useLibrary } from '../hooks/useLibrary';
import { format, isAfter } from 'date-fns';
import type { BorrowRecord } from '../types';
import './Borrowing.css';

export function Borrowing() {
  const { books, users, borrowRecords, borrowBook, returnBook, addNotification } = useLibrary();
  const [selectedBook, setSelectedBook] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'overdue' | 'returned'>('all');

  const availableBooks = books.filter(book => book.availableCopies > 0);
  const activeMembers = users.filter(user => user.role === 'member' && user.isActive);

  const filteredRecords = borrowRecords.filter(record => {
    const book = books.find(b => b.id === record.bookId);
    const user = users.find(u => u.id === record.userId);
    
    const matchesSearch = 
      book?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book?.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      `${user?.firstName} ${user?.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user?.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === 'active' && record.status === 'active') ||
      (statusFilter === 'returned' && record.status === 'returned') ||
      (statusFilter === 'overdue' && record.status === 'active' && isAfter(new Date(), record.dueDate));

    return matchesSearch && matchesStatus;
  });

  const handleBorrowBook = () => {
    if (!selectedBook || !selectedUser) {
      addNotification({
        type: 'error',
        message: 'Please select both a book and a user'
      });
      return;
    }

    borrowBook(selectedBook, selectedUser);
    setSelectedBook('');
    setSelectedUser('');
    addNotification({
      type: 'success',
      message: 'Book borrowed successfully'
    });
  };

  const handleReturnBook = (record: BorrowRecord) => {
    returnBook(record.id);
    addNotification({
      type: 'success',
      message: 'Book returned successfully'
    });
  };

  const getRecordStatus = (record: BorrowRecord) => {
    if (record.status === 'returned') return 'returned';
    if (isAfter(new Date(), record.dueDate)) return 'overdue';
    return 'active';
  };

  const activeRecords = borrowRecords.filter(r => r.status === 'active').length;
  const overdueRecords = borrowRecords.filter(r => 
    r.status === 'active' && isAfter(new Date(), r.dueDate)
  ).length;
  const todayReturns = borrowRecords.filter(r => 
    r.status === 'active' && 
    format(r.dueDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
  ).length;

  return (
    <div className="borrowing">
      <div className="borrowing__header">
        <div className="borrowing__title">
          <h1>Borrowing Management</h1>
          <p>Manage book loans and returns</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="borrowing__stats">
        <div className="stat-card stat-card--blue">
          <div className="stat-card__icon">
            <BookOpen size={24} />
          </div>
          <div className="stat-card__content">
            <div className="stat-card__value">{activeRecords}</div>
            <div className="stat-card__title">Active Loans</div>
            <div className="stat-card__subtitle">Currently borrowed</div>
          </div>
        </div>
        
        <div className="stat-card stat-card--red">
          <div className="stat-card__icon">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-card__content">
            <div className="stat-card__value">{overdueRecords}</div>
            <div className="stat-card__title">Overdue</div>
            <div className="stat-card__subtitle">Need attention</div>
          </div>
        </div>

        <div className="stat-card stat-card--yellow">
          <div className="stat-card__icon">
            <Clock size={24} />
          </div>
          <div className="stat-card__content">
            <div className="stat-card__value">{todayReturns}</div>
            <div className="stat-card__title">Due Today</div>
            <div className="stat-card__subtitle">Expected returns</div>
          </div>
        </div>
      </div>

      <div className="borrowing__content">
        {/* Borrow Book Section */}
        <div className="borrowing__section">
          <h2>Borrow a Book</h2>
          <div className="borrow-form">
            <div className="form-group">
              <label htmlFor="book-select">Select Book</label>
              <select
                id="book-select"
                value={selectedBook}
                onChange={(e) => setSelectedBook(e.target.value)}
              >
                <option value="">Choose a book...</option>
                {availableBooks.map(book => (
                  <option key={book.id} value={book.id}>
                    {book.title} - {book.author} ({book.availableCopies} available)
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="user-select">Select Member</label>
              <select
                id="user-select"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
              >
                <option value="">Choose a member...</option>
                {activeMembers.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.firstName} {user.lastName} - {user.email}
                  </option>
                ))}
              </select>
            </div>

            <button
              className="btn btn--primary"
              onClick={handleBorrowBook}
              disabled={!selectedBook || !selectedUser}
            >
              <ArrowRight size={20} />
              Borrow Book
            </button>
          </div>
        </div>

        {/* Borrowing Records */}
        <div className="borrowing__section">
          <div className="section-header">
            <h2>Borrowing Records</h2>
            
            {/* Search and Filters */}
            <div className="borrowing__filters">
              <div className="search-box">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search by book or member..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'overdue' | 'returned')}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="overdue">Overdue</option>
                <option value="returned">Returned</option>
              </select>
            </div>
          </div>

          <div className="records-list">
            {filteredRecords.length > 0 ? (
              filteredRecords.map(record => {
                const book = books.find(b => b.id === record.bookId);
                const user = users.find(u => u.id === record.userId);
                const status = getRecordStatus(record);

                return (
                  <div key={record.id} className="record-card">
                    <div className="record-card__content">
                      <div className="record-card__book">
                        <BookOpen size={20} />
                        <div>
                          <div className="record-card__title">{book?.title}</div>
                          <div className="record-card__author">by {book?.author}</div>
                        </div>
                      </div>

                      <div className="record-card__member">
                        <User size={20} />
                        <div>
                          <div className="record-card__name">
                            {user?.firstName} {user?.lastName}
                          </div>
                          <div className="record-card__email">{user?.email}</div>
                        </div>
                      </div>

                      <div className="record-card__dates">
                        <div className="record-card__date">
                          <Calendar size={16} />
                          <span>Borrowed: {format(record.borrowDate, 'MMM dd, yyyy')}</span>
                        </div>
                        <div className="record-card__date">
                          <Clock size={16} />
                          <span>Due: {format(record.dueDate, 'MMM dd, yyyy')}</span>
                        </div>
                        {record.returnDate && (
                          <div className="record-card__date">
                            <Calendar size={16} />
                            <span>Returned: {format(record.returnDate, 'MMM dd, yyyy')}</span>
                          </div>
                        )}
                      </div>

                      <div className="record-card__status">
                        <span className={`status-badge status-badge--${status}`}>
                          {status === 'overdue' ? 'Overdue' : status}
                        </span>
                      </div>

                      {record.status === 'active' && (
                        <div className="record-card__actions">
                          <button
                            className="btn btn--sm btn--success"
                            onClick={() => handleReturnBook(record)}
                          >
                            Return Book
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <div className="empty-state__icon">📚</div>
                <h3>No borrowing records found</h3>
                <p>No records match your current search criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
