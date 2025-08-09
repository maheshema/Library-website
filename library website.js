document.getElementById('addBookForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();

  if (title && author) {
    addBookToList(title, author);
    document.getElementById('addBookForm').reset();
  }
});

function addBookToList(title, author) {
  const bookList = document.getElementById('books');
  const li = document.createElement('li');
  li.textContent = `${title} by ${author}`;
  bookList.appendChild(li);
}

