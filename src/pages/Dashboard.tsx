import { Book, Users, BookOpen, AlertTriangle, TrendingUp, Calendar } from 'lucide-react';
import { useLibrary } from '../hooks/useLibrary';
import { format } from 'date-fns';
import './Dashboard.css';

export function Dashboard() {
  const { stats, books, borrowRecords, users } = useLibrary();

  const recentBorrows = borrowRecords
    .filter(record => record.status === 'active')
    .sort((a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime())
    .slice(0, 5);

  const popularBooks = books
    .map(book => ({
      ...book,
      borrowCount: borrowRecords.filter(record => record.bookId === book.id).length
    }))
    .sort((a, b) => b.borrowCount - a.borrowCount)
    .slice(0, 5);

  const statCards = [
    {
      title: 'Total Books',
      value: stats.totalBooks,
      icon: Book,
      color: 'blue',
      subtitle: `${stats.availableBooks} available`
    },
    {
      title: 'Total Members',
      value: stats.totalMembers,
      icon: Users,
      color: 'green',
      subtitle: `${stats.activeMembers} active`
    },
    {
      title: 'Books Borrowed',
      value: stats.borrowedBooks,
      icon: BookOpen,
      color: 'purple',
      subtitle: 'Currently out'
    },
    {
      title: 'Overdue Books',
      value: stats.overdueBooks,
      icon: AlertTriangle,
      color: 'red',
      subtitle: 'Need attention'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1>Library Dashboard</h1>
        <p>Welcome back! Here's what's happening in your library today.</p>
      </div>

      {/* Stats Cards */}
      <div className="dashboard__stats">
        {statCards.map((stat) => (
          <div key={stat.title} className={`stat-card stat-card--${stat.color}`}>
            <div className="stat-card__icon">
              <stat.icon size={24} />
            </div>
            <div className="stat-card__content">
              <div className="stat-card__value">{stat.value}</div>
              <div className="stat-card__title">{stat.title}</div>
              <div className="stat-card__subtitle">{stat.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard__content">
        {/* Recent Activity */}
        <div className="dashboard__section">
          <div className="section-header">
            <h2>Recent Borrowing Activity</h2>
            <Calendar size={20} />
          </div>
          <div className="activity-list">
            {recentBorrows.length > 0 ? (
              recentBorrows.map((record) => {
                const book = books.find(b => b.id === record.bookId);
                const user = users.find(u => u.id === record.userId);
                return (
                  <div key={record.id} className="activity-item">
                    <div className="activity-item__icon">
                      <BookOpen size={16} />
                    </div>
                    <div className="activity-item__content">
                      <div className="activity-item__title">
                        <strong>{user?.firstName} {user?.lastName}</strong> borrowed{' '}
                        <em>{book?.title}</em>
                      </div>
                      <div className="activity-item__date">
                        {format(new Date(record.borrowDate), 'MMM dd, yyyy')}
                      </div>
                    </div>
                    <div className="activity-item__status">
                      <span className={`status-badge status-badge--${record.status}`}>
                        {record.status}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <BookOpen size={48} />
                <p>No recent borrowing activity</p>
              </div>
            )}
          </div>
        </div>

        {/* Popular Books */}
        <div className="dashboard__section">
          <div className="section-header">
            <h2>Popular Books</h2>
            <TrendingUp size={20} />
          </div>
          <div className="popular-books">
            {popularBooks.length > 0 ? (
              popularBooks.map((book) => (
                <div key={book.id} className="popular-book">
                  <div className="popular-book__info">
                    <div className="popular-book__title">{book.title}</div>
                    <div className="popular-book__author">by {book.author}</div>
                    <div className="popular-book__stats">
                      {book.borrowCount} times borrowed • {book.availableCopies}/{book.totalCopies} available
                    </div>
                  </div>
                  <div className="popular-book__badge">
                    #{popularBooks.indexOf(book) + 1}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <Book size={48} />
                <p>No books in collection yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
