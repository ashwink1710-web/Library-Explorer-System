import React, { useState, useEffect } from 'react';
import { bookService, authorService, genreService } from '../services/api';
import '../styles/ManageBooks.css';

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    isbn: '',
    description: '',
    edition: '',
    publisher: '',
    publicationYear: '',
    pages: '',
    totalCopies: 1,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [booksRes, authorsRes, genresRes] = await Promise.all([
        bookService.getBooks({ limit: 100 }),
        authorService.getAuthors(),
        genreService.getGenres(),
      ]);
      setBooks(booksRes.data.data);
      setAuthors(authorsRes.data.data);
      setGenres(genresRes.data.data);
    } catch (error) {
      alert('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await bookService.updateBook(editingId, formData);
        alert('Book updated successfully');
      } else {
        await bookService.addBook(formData);
        alert('Book added successfully');
      }
      setFormData({
        title: '',
        author: '',
        genre: '',
        isbn: '',
        description: '',
        edition: '',
        publisher: '',
        publicationYear: '',
        pages: '',
        totalCopies: 1,
      });
      setShowForm(false);
      setEditingId(null);
      fetchData();
    } catch (error) {
      alert('Error saving book');
    }
  };

  const handleEdit = (book) => {
    setFormData({
      title: book.title,
      author: book.author._id,
      genre: book.genre._id,
      isbn: book.isbn,
      description: book.description,
      edition: book.edition,
      publisher: book.publisher,
      publicationYear: book.publicationYear,
      pages: book.pages,
      totalCopies: book.totalCopies,
    });
    setEditingId(book._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.deleteBook(id);
        alert('Book deleted successfully');
        fetchData();
      } catch (error) {
        alert('Error deleting book');
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="manage-books">
      <h1>Manage Books</h1>

      <button
        className="btn-add-book"
        onClick={() => {
          setShowForm(!showForm);
          setEditingId(null);
          setFormData({
            title: '',
            author: '',
            genre: '',
            isbn: '',
            description: '',
            edition: '',
            publisher: '',
            publicationYear: '',
            pages: '',
            totalCopies: 1,
          });
        }}
      >
        {showForm ? 'Cancel' : '+ Add New Book'}
      </button>

      {showForm && (
        <div className="book-form">
          <h2>{editingId ? 'Edit Book' : 'Add New Book'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>ISBN</label>
                <input
                  type="text"
                  name="isbn"
                  value={formData.isbn}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Author</label>
                <select
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Author</option>
                  {authors.map((a) => (
                    <option key={a._id} value={a._id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Genre</label>
                <select
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Genre</option>
                  {genres.map((g) => (
                    <option key={g._id} value={g._id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
              ></textarea>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Edition</label>
                <input
                  type="text"
                  name="edition"
                  value={formData.edition}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Publisher</label>
                <input
                  type="text"
                  name="publisher"
                  value={formData.publisher}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Publication Year</label>
                <input
                  type="number"
                  name="publicationYear"
                  value={formData.publicationYear}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Pages</label>
                <input
                  type="number"
                  name="pages"
                  value={formData.pages}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Total Copies</label>
                <input
                  type="number"
                  name="totalCopies"
                  value={formData.totalCopies}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-save">
              {editingId ? 'Update Book' : 'Add Book'}
            </button>
          </form>
        </div>
      )}

      <div className="books-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>ISBN</th>
              <th>Copies</th>
              <th>Available</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author?.name}</td>
                <td>{book.genre?.name}</td>
                <td>{book.isbn || '-'}</td>
                <td>{book.totalCopies}</td>
                <td>{book.availableCopies}</td>
                <td>
                  <span className={`status ${book.status.toLowerCase()}`}>
                    {book.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(book)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(book._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBooks;
