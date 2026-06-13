const myLibrary = [];

function Book(title, author, pages, isRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

function addBookToLibrary(title, author, pages, isRead) {
  const book = new Book(title, author, pages, isRead);
  myLibrary.push(book);
  renderLibrary();
}

function removeBook(id) {
  const index = myLibrary.findIndex(book => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    renderLibrary();
  }
}

function toggleRead(id) {
  const book = myLibrary.find(book => book.id === id);
  if (book) {
    book.toggleRead();
    renderLibrary();
  }
}

function renderLibrary() {
  const container = document.querySelector("#library");
  container.innerHTML = "";

  myLibrary.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Status:</strong> ${book.isRead ? "Read" : "Not Read"}</p>

      <button class="toggle">Toggle Read</button>
      <button class="delete">Delete</button>
    `;

    card.querySelector(".delete").addEventListener("click", () => {
      removeBook(book.id);
    });

    card.querySelector(".toggle").addEventListener("click", () => {
      toggleRead(book.id);
    });

    container.appendChild(card);
  });
}

const form = document.querySelector("#bookForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const pages = document.querySelector("#pages").value;
  const isRead = document.querySelector("#isRead").checked;

  addBookToLibrary(title, author, pages, isRead);

  form.reset();
});

addBookToLibrary("1984", "George Orwell", 328, true);
addBookToLibrary("Atomic Habits", "James Clear", 320, false);