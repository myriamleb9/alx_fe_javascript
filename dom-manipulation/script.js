const quotes = [
  { text: "The only limit to our realization of tomorrow is our doubts of today.", category: "Motivation" },
  { text: "Do not take life too seriously. You will never get out of it alive.", category: "Humor" },
  { text: "Life is what happens when you're busy making other plans.", category: "Life" }
];

function populateCategories() {
  const categories = [...new Set(quotes.map(q => q.category))];
  const select = document.getElementById('categoryFilter');
  select.innerHTML = `<option value="">All Categories</option>`;
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function showRandomQuote() {
  const selectedCategory = document.getElementById('categoryFilter').value;
  const filteredQuotes = selectedCategory 
    ? quotes.filter(q => q.category === selectedCategory)
    : quotes;

  const quoteDisplay = document.getElementById('quoteDisplay');

  if (filteredQuotes.length === 0) {
    quoteDisplay.textContent = "No quotes available in this category.";
    return;
  }

  const randomQuote = filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
  quoteDisplay.textContent = `"${randomQuote.text}" – ${randomQuote.category}`;
}

function addQuote() {
  const textInput = document.getElementById('newQuoteText');
  const categoryInput = document.getElementById('newQuoteCategory');

  const text = textInput.value.trim();
  const category = categoryInput.value.trim();

  if (text === "" || category === "") {
    alert("Please fill in both the quote and the category!");
    return;
  }

  quotes.push({ text, category });
  textInput.value = '';
  categoryInput.value = '';
  populateCategories();
  showRandomQuote();
}

function createAddQuoteForm() {
  // Show New Quote Button
  const button = document.createElement('button');
  button.id = "newQuote";
  button.textContent = "Show New Quote";
  button.addEventListener('click', showRandomQuote);
  document.body.appendChild(button);

  // New Quote Inputs
  const formDiv = document.createElement('div');

  const quoteInput = document.createElement('input');
  quoteInput.id = "newQuoteText";
  quoteInput.type = "text";
  quoteInput.placeholder = "Enter a new quote";

  const categoryInput = document.createElement('input');
  categoryInput.id = "newQuoteCategory";
  categoryInput.type = "text";
  categoryInput.placeholder = "Enter quote category";

  const addButton = document.createElement('button');
  addButton.textContent = "Add Quote";
  addButton.addEventListener('click', addQuote);

  formDiv.appendChild(quoteInput);
  formDiv.appendChild(categoryInput);
  formDiv.appendChild(addButton);

  document.body.appendChild(formDiv);
}

// Create select dropdown dynamically too
function createCategoryFilter() {
  const select = document.createElement('select');
  select.id = "categoryFilter";
  select.innerHTML = `<option value="">All Categories</option>`;
  select.addEventListener('change', showRandomQuote);
  document.body.insertBefore(select, document.getElementById('quoteDisplay'));
}

// Initial Setup
window.onload = function () {
  createCategoryFilter();
  populateCategories();
  showRandomQuote();
  createAddQuoteForm();
};
