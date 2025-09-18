import SupabaseBookRepository from '../infra/SupabaseBookRepository.js';

export default function BookLibrary({ userName, onBack }) {
  const container = document.createElement('div');
  const bookRepo = new SupabaseBookRepository();
  let allBooks = [];
  let userBooks = [];

  container.innerHTML = `
    <div class="library-header">
      <h1>Welcome to the Library, ${userName}!</h1>
      <button id="back-button" class="back-button">← Back</button>
    </div>
    
    <div class="search-container">
      <input 
        type="text" 
        id="book-search" 
        placeholder="Search books by title, author, or genre..." 
        class="search-input"
      >
      <div class="search-stats">
        <span id="search-results-count"></span>
      </div>
    </div>

    <div class="books-container">
      <h2>Available Books</h2>
      <div id="books-list" class="books-grid"></div>
    </div>
    
    <div class="user-books-container">
      <h2>Your Reading Progress</h2>
      <div id="user-books-list" class="books-grid"></div>
    </div>
  `;

  const backButton = container.querySelector('#back-button');
  const searchInput = container.querySelector('#book-search');
  const booksList = container.querySelector('#books-list');
  const userBooksList = container.querySelector('#user-books-list');
  const searchResultsCount = container.querySelector('#search-results-count');

  backButton.addEventListener('click', onBack);

  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    filterBooks(searchTerm);
  });

  function filterBooks(searchTerm) {
    if (!searchTerm) {
      displayBooks(allBooks, booksList, false);
      searchResultsCount.textContent = '';
      return;
    }

    const filteredBooks = allBooks.filter(book => 
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm) ||
      (book.genre && book.genre.toLowerCase().includes(searchTerm)) ||
      (book.description && book.description.toLowerCase().includes(searchTerm))
    );

    displayBooks(filteredBooks, booksList, false);
    searchResultsCount.textContent = filteredBooks.length === 0 
      ? 'No books found' 
      : `Found ${filteredBooks.length} book${filteredBooks.length !== 1 ? 's' : ''}`;
  }

  async function loadBooks() {
    try {
      booksList.innerHTML = '<p>Loading books...</p>';
      userBooksList.innerHTML = '<p>Loading your books...</p>';

      [allBooks, userBooks] = await Promise.all([
        bookRepo.getAllBooks(),
        bookRepo.getUserBooks(localStorage.getItem('userId') || '')
      ]);

      displayBooks(allBooks, booksList, false);
      displayUserBooks(userBooks, userBooksList);
      searchResultsCount.textContent = '';
    } catch (error) {
      booksList.innerHTML = `<p class="error">Error loading books: ${error.message}</p>`;
      userBooksList.innerHTML = `<p class="error">Error loading your books: ${error.message}</p>`;
    }
  }

  function displayBooks(books, container, isUserBooks = false) {
    if (books.length === 0) {
      container.innerHTML = '<p>No books available</p>';
      return;
    }

    container.innerHTML = books.map(book => `
      <div class="book-card" data-book-id="${book.id}">
        ${book.cover_url ? `<img src="${book.cover_url}" alt="${book.title}" class="book-cover">` : ''}
        <div class="book-info">
          <h3>${book.title}</h3>
          <p>by ${book.author}</p>
          <p>${book.genre} • ${book.year_published}</p>
          ${book.description ? `<p class="book-description">${book.description}</p>` : ''}
          ${!isUserBooks ? `
            <div class="book-actions">
              <select class="status-select">
                <option value="unread">Unread</option>
                <option value="reading">Reading</option>
                <option value="completed">Completed</option>
              </select>
              <select class="rating-select">
                <option value="">No rating</option>
                <option value="1">⭐</option>
                <option value="2">⭐⭐</option>
                <option value="3">⭐⭐⭐</option>
                <option value="4">⭐⭐⭐⭐</option>
                <option value="5">⭐⭐⭐⭐⭐</option>
              </select>
              <button class="save-status">Save</button>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    if (!isUserBooks) {
      container.querySelectorAll('.save-status').forEach(button => {
        button.addEventListener('click', async (e) => {
          const card = e.target.closest('.book-card');
          const bookId = card.dataset.bookId;
          const statusSelect = card.querySelector('.status-select');
          const ratingSelect = card.querySelector('.rating-select');
          
          const status = statusSelect.value;
          const rating = ratingSelect.value ? parseInt(ratingSelect.value) : null;

          try {
            await bookRepo.updateBookStatus(
              localStorage.getItem('userId'),
              bookId,
              status,
              rating
            );
            alert('Book status updated successfully!');
            loadBooks();
          } catch (error) {
            alert('Error updating book status: ' + error.message);
          }
        });
      });
    }
  }

  function displayUserBooks(userBooks, container) {
    if (userBooks.length === 0) {
      container.innerHTML = '<p>You haven\'t added any books yet</p>';
      return;
    }

    container.innerHTML = userBooks.map(item => `
      <div class="book-card" data-book-id="${item.book_id}">
        ${item.books.cover_url ? `<img src="${item.books.cover_url}" alt="${item.books.title}" class="book-cover">` : ''}
        <div class="book-info">
          <h3>${item.books.title}</h3>
          <p>by ${item.books.author}</p>
          <div class="status-container">
            <span class="status-badge ${item.read_status}">${item.read_status}</span>
            ${item.rating ? `<div class="rating">${'⭐'.repeat(item.rating)}</div>` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }
  setTimeout(loadBooks, 0);

  return container;
}