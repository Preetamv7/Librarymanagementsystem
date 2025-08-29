import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { X, Book, Save } from 'lucide-react';
import { useLibrary } from '../hooks/useLibrary';
import type { Book as BookType } from '../types';
import './BookFormStyles.css';

interface BookFormData {
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publishedYear: number;
  description: string;
  totalCopies: number;
  imageUrl?: string;
}

interface BookFormProps {
  book?: BookType;
  onClose: () => void;
  onSave: () => void;
}

export function BookForm({ book, onClose, onSave }: BookFormProps) {
  const { addBook, updateBook, addNotification } = useLibrary();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookFormData>({
    defaultValues: {
      title: book?.title || '',
      author: book?.author || '',
      isbn: book?.isbn || '',
      genre: book?.genre || '',
      publishedYear: book?.publishedYear || new Date().getFullYear(),
      description: book?.description || '',
      totalCopies: book?.totalCopies || 1,
      imageUrl: book?.imageUrl || '',
    },
  });

  const onSubmit = async (data: BookFormData) => {
    try {
      setIsSubmitting(true);
      
      if (book) {
        // Update existing book
        const updatedBook: BookType = {
          ...book,
          ...data,
        };
        updateBook(updatedBook);
        addNotification({
          type: 'success',
          message: 'Book updated successfully',
        });
      } else {
        // Add new book
        const newBook = {
          ...data,
          availableCopies: data.totalCopies,
        };
        addBook(newBook);
        addNotification({
          type: 'success',
          message: 'Book added successfully',
        });
      }
      
      onSave();
      onClose();
    } catch {
      addNotification({
        type: 'error',
        message: 'Failed to save book',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const genres = [
    'Fiction',
    'Non-Fiction',
    'Science Fiction',
    'Fantasy',
    'Mystery',
    'Romance',
    'Thriller',
    'Horror',
    'Biography',
    'History',
    'Science',
    'Technology',
    'Business',
    'Self-Help',
    'Children',
    'Young Adult',
    'Poetry',
    'Drama',
    'Comedy',
    'Other',
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal--large" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>
            <Book size={24} />
            {book ? 'Edit Book' : 'Add New Book'}
          </h2>
          <button className="modal__close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form className="book-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="book-form__content">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input
                  id="title"
                  type="text"
                  {...register('title', { required: 'Title is required' })}
                  className={errors.title ? 'error' : ''}
                />
                {errors.title && (
                  <span className="error-message">{errors.title.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="author">Author *</label>
                <input
                  id="author"
                  type="text"
                  {...register('author', { required: 'Author is required' })}
                  className={errors.author ? 'error' : ''}
                />
                {errors.author && (
                  <span className="error-message">{errors.author.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="isbn">ISBN *</label>
                <input
                  id="isbn"
                  type="text"
                  {...register('isbn', { required: 'ISBN is required' })}
                  className={errors.isbn ? 'error' : ''}
                />
                {errors.isbn && (
                  <span className="error-message">{errors.isbn.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="genre">Genre *</label>
                <select
                  id="genre"
                  {...register('genre', { required: 'Genre is required' })}
                  className={errors.genre ? 'error' : ''}
                >
                  <option value="">Select a genre</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </select>
                {errors.genre && (
                  <span className="error-message">{errors.genre.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="publishedYear">Published Year *</label>
                <input
                  id="publishedYear"
                  type="number"
                  min="1000"
                  max={new Date().getFullYear()}
                  {...register('publishedYear', {
                    required: 'Published year is required',
                    min: { value: 1000, message: 'Invalid year' },
                    max: { value: new Date().getFullYear(), message: 'Year cannot be in the future' },
                  })}
                  className={errors.publishedYear ? 'error' : ''}
                />
                {errors.publishedYear && (
                  <span className="error-message">{errors.publishedYear.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="totalCopies">Total Copies *</label>
                <input
                  id="totalCopies"
                  type="number"
                  min="1"
                  {...register('totalCopies', {
                    required: 'Total copies is required',
                    min: { value: 1, message: 'Must have at least 1 copy' },
                  })}
                  className={errors.totalCopies ? 'error' : ''}
                />
                {errors.totalCopies && (
                  <span className="error-message">{errors.totalCopies.message}</span>
                )}
              </div>

              <div className="form-group form-group--full">
                <label htmlFor="imageUrl">Image URL (optional)</label>
                <input
                  id="imageUrl"
                  type="url"
                  {...register('imageUrl')}
                  placeholder="https://example.com/book-cover.jpg"
                />
              </div>

              <div className="form-group form-group--full">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  rows={4}
                  {...register('description')}
                  placeholder="Enter book description..."
                />
              </div>
            </div>
          </div>

          <div className="modal__footer">
            <button
              type="button"
              className="btn btn--outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
            >
              <Save size={20} />
              {isSubmitting ? 'Saving...' : book ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
