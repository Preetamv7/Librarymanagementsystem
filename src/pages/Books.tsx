import { useState } from 'react';
import { Plus, Search, Filter, Edit, Trash2, Eye } from 'lucide-react';
import { useLibrary } from '../hooks/useLibrary';
import { BookForm } from '../components/BookForm';
import type { Book, SearchFilters } from '../types';
import './Books.css';

export function Books() {
  const { books, deleteBook, addNotification } = useLibrary();
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    query: '',
    genre: '',
    author: '',
    availability: 'all'
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showBookForm, setShowBookForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | undefined>(undefined);

  const genres = [...new Set(books.map(book => book.genre))];
  const authors = [...new Set(books.map(book => book.author))];

  const filteredBooks = books.filter(book => {
    const matchesQuery = book.title.toLowerCase().includes(searchFilters.query.toLowerCase()) ||
                        book.author.toLowerCase().includes(searchFilters.query.toLowerCase()) ||
                        book.isbn.includes(searchFilters.query);
    
    const matchesGenre = !searchFilters.genre || book.genre === searchFilters.genre;
    const matchesAuthor = !searchFilters.author || book.author === searchFilters.author;
    const matchesAvailability = searchFilters.availability === 'all' ||
                               (searchFilters.availability === 'available' && book.availableCopies > 0) ||
                               (searchFilters.availability === 'borrowed' && book.availableCopies === 0);

    return matchesQuery && matchesGenre && matchesAuthor && matchesAvailability;
  });

  const handleDeleteBook = (bookId: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook(bookId);
      addNotification({
        type: 'success',
        message: 'Book deleted successfully'
      });
    }
  };

  const handleAddBook = () => {
    setEditingBook(undefined);
    setShowBookForm(true);
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setShowBookForm(true);
  };

  const handleCloseForm = () => {
    setShowBookForm(false);
    setEditingBook(undefined);
  };

  const handleSaveBook = () => {
    // Form will handle the save logic
  };

  return (
    <div className="books">
      <div className="books__header">
        <div className="books__title">
          <h1>Book Management</h1>
          <p>Manage your library's book collection</p>
        </div>
        <button 
          className="btn btn--primary"
          onClick={handleAddBook}
        >
          <Plus size={20} />
          Add Book
        </button>
      </div>

      {/* Search and Filters */}
      <div className="books__filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search books by title, author, or ISBN..."
            value={searchFilters.query}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, query: e.target.value }))}
          />
        </div>

        <div className="filter-group">
          <Filter size={16} />
          <select
            value={searchFilters.genre}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, genre: e.target.value }))}
          >
            <option value="">All Genres</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>

          <select
            value={searchFilters.author}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, author: e.target.value }))}
          >
            <option value="">All Authors</option>
            {authors.map(author => (
              <option key={author} value={author}>{author}</option>
            ))}
          </select>

          <select
            value={searchFilters.availability}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, availability: e.target.value as 'all' | 'available' | 'borrowed' }))}
          >
            <option value="all">All Books</option>
            <option value="available">Available</option>
            <option value="borrowed">Borrowed</option>
          </select>
        </div>

        <div className="view-toggle">
          <button
            className={`view-toggle__btn ${viewMode === 'grid' ? 'view-toggle__btn--active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid
          </button>
          <button
            className={`view-toggle__btn ${viewMode === 'list' ? 'view-toggle__btn--active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
        </div>
      </div>

      {/* Books Display */}
      <div className="books__results">
        <div className="books__count">
          {filteredBooks.length} books found
        </div>

        <div className={`books__grid books__grid--${viewMode}`}>
          {filteredBooks.map(book => (
            <div key={book.id} className="book-card">
              <div className="book-card__image">
                {book.imageUrl ? (
                  <img src={book.imageUrl} alt={book.title} />
                ) : (
                  <div className="book-card__placeholder">
                    📖
                  </div>
                )}
                <div className="book-card__availability">
                  <span className={`availability-badge ${book.availableCopies > 0 ? 'availability-badge--available' : 'availability-badge--unavailable'}`}>
                    {book.availableCopies > 0 ? 'Available' : 'Borrowed'}
                  </span>
                </div>
              </div>

              <div className="book-card__content">
                <h3 className="book-card__title">{book.title}</h3>
                <p className="book-card__author">by {book.author}</p>
                <p className="book-card__genre">{book.genre}</p>
                <p className="book-card__year">{book.publishedYear}</p>
                
                <div className="book-card__copies">
                  {book.availableCopies}/{book.totalCopies} available
                </div>

                {book.description && (
                  <p className="book-card__description">
                    {book.description.length > 100 
                      ? `${book.description.substring(0, 100)}...`
                      : book.description
                    }
                  </p>
                )}
              </div>

              <div className="book-card__actions">
                <button
                  className="btn btn--sm btn--outline"
                  onClick={() => {
                    // TODO: Implement book details view
                    addNotification({
                      type: 'info',
                      message: `Viewing details for "${book.title}"`
                    });
                  }}
                  title="View Details"
                >
                  <Eye size={16} />
                </button>
                <button
                  className="btn btn--sm btn--outline"
                  onClick={() => handleEditBook(book)}
                  title="Edit Book"
                >
                  <Edit size={16} />
                </button>
                <button
                  className="btn btn--sm btn--danger"
                  onClick={() => handleDeleteBook(book.id)}
                  title="Delete Book"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__icon">📚</div>
            <h3>No books found</h3>
            <p>Try adjusting your search criteria or add new books to your collection.</p>
            <button 
              className="btn btn--primary"
              onClick={handleAddBook}
            >
              <Plus size={20} />
              Add First Book
            </button>
          </div>
        )}
      </div>

      {/* Book Form Modal */}
      {showBookForm && (
        <BookForm
          book={editingBook}
          onClose={handleCloseForm}
          onSave={handleSaveBook}
        />
      )}
    </div>
  );
}
