let quotes = [];

function saveQuotes() {
  localStorage.setItem('quotes', JSON.stringify(quotes));
}

function loadQuotes() {
  const stored = localStorage.getItem('quotes');
  if (stored) {
    quotes = JSON.parse(stored);
  } else {
    quotes = [
      { text: "The only limit to our realization of tomorrow is our doubts of today.", category: "Motivation" },
      { text: "Do not take life too seriously. You will never get out of it alive.", category: "Humor" },
      { text: "Life is what happens when you're busy making other plans.", category: "Life" }
    ];
    saveQuotes();
  }
}

function saveLastViewedQuote(quote) {
  sessionStorage.setItem('lastViewedQuote', JSON.stringify(quote));
}

function getLastViewedQuote() {
  const stored = sessionStorage.getItem('lastViewedQuote');
  return stored ? JSON.parse(stored) : null;
}

function filterQuotes() {
  const selectedCategory = document.getElementById('categoryFilter').value;
  localStorage.setItem('selectedCategory', selectedCategory);

  const filteredQuotes = selectedCategory === "all"
    ? quotes
    : quotes.filter(q => q.category === selectedCategory);

  const quoteDisplay = document.getElementById('quoteDisplay');

  if (filteredQuotes.length === 0) {
    quoteDisplay.textContent = "No quotes available in this category.";
    return;
  }

  const randomQuote = filteredQuotes[Math.floor(Math.random() * filteredQuotes.length)];
  quoteDisplay.textContent = `"${randomQuote.text}" – ${randomQuote.category}`;
  saveLastViewedQuote(randomQuote);
}

function populateCategories() {
  const categories = [...new Set(quotes.map(q => q.category))];
  const select = document.getElementById('categoryFilter');

  select.innerHTML = `<option value="all">All Categories</option>`;
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });

  const lastSelected = localStorage.getItem('selectedCategory');
  if (lastSelected) {
    select.value = lastSelected;
    filterQuotes();
  }
}

function showRandomQuote() {
  const quoteDisplay = document.getElementById('quoteDisplay');
  if (quotes.length === 0) {
    quoteDisplay.textContent = "No quotes available.";
    return;
  }

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteDisplay.textContent = `"${randomQuote.text}" – ${randomQuote.category}`;
  saveLastViewedQuote(randomQuote);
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
  saveQuotes();
  populateCategories();
  filterQuotes();
}

function createAddQuoteForm() {
  const controls = document.getElementById('controls');

  const categorySelect = document.createElement('select');
  categorySelect.id = "categoryFilter";
  categorySelect.innerHTML = `<option value="all">All Categories</option>`;
  categorySelect.addEventListener('change', filterQuotes);
  controls.appendChild(categorySelect);

  const quoteInput = document.createElement('input');
  quoteInput.id = "newQuoteText";
  quoteInput.type = "text";
  quoteInput.placeholder = "Enter a new quote";

  const categoryInput = document.createElement('input');
  categoryInput.id = "newQuoteCategory";
  categoryInput.type = "text";
  categoryInput.placeholder = "Enter quote category";

  const addBtn = document.createElement('button');
  addBtn.textContent = "Add Quote";
  addBtn.addEventListener('click', addQuote);

  const showBtn = document.createElement('button');
  showBtn.id = "newQuote";
  showBtn.textContent = "Show New Quote";
  showBtn.addEventListener('click', showRandomQuote);

  controls.appendChild(quoteInput);
  controls.appendChild(categoryInput);
  controls.appendChild(addBtn);
  controls.appendChild(showBtn);
}

function exportToJsonFile() {
  const dataStr = JSON.stringify(quotes, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "quotes.json";
  a.click();
  URL.revokeObjectURL(url);
}

function importFromJsonFile(event) {
  const fileReader = new FileReader();
  fileReader.onload = function(event) {
    try {
      const importedQuotes = JSON.parse(event.target.result);
      if (Array.isArray(importedQuotes)) {
        quotes.push(...importedQuotes);
        saveQuotes();
        populateCategories();
        filterQuotes();
        alert('Quotes imported successfully!');
      } else {
        alert('Invalid JSON format');
      }
    } catch (e) {
      alert('Failed to parse JSON file.');
    }
  };
  fileReader.readAsText(event.target.files[0]);
}

window.onload = function () {
  loadQuotes();
  createAddQuoteForm();
  populateCategories();

  const lastQuote = getLastViewedQuote();
  if (lastQuote) {
    document.getElementById('quoteDisplay').textContent = `"${lastQuote.text}" – ${lastQuote.category}`;
  } else {
    showRandomQuote();
  }
};
