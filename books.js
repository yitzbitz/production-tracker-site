const BOOKS_STORAGE_KEY = "production-books-dashboard-v1";
const bookStages = ["כתיבה", "עריכה", "עימוד", "עיצוב", "הגהה", "הקדשות", "דפוס"];

const defaultBooks = [
  {
    id: generateId(),
    name: "ספר חדש והאר עינינו",
    owner: "",
    dueDate: "",
    notes: "דוגמה לפתיחת תהליך ספר מלא",
    delayReason: "",
    completedStages: [],
    createdAt: new Date().toISOString(),
  },
];

const els = {
  seedBooksBtn: document.querySelector("#seedBooksBtn"),
  resetBooksBtn: document.querySelector("#resetBooksBtn"),
  bookStatsGrid: document.querySelector("#bookStatsGrid"),
  bookList: document.querySelector("#bookList"),
  bookForm: document.querySelector("#bookForm"),
  bookName: document.querySelector("#bookName"),
  bookOwner: document.querySelector("#bookOwner"),
  bookDueDate: document.querySelector("#bookDueDate"),
  bookNotes: document.querySelector("#bookNotes"),
  activeBookTitle: document.querySelector("#activeBookTitle"),
  activeBookMeta: document.querySelector("#activeBookMeta"),
  activeBookProgress: document.querySelector("#activeBookProgress"),
  bookStageSummary: document.querySelector("#bookStageSummary"),
  bookSearchInput: document.querySelector("#bookSearchInput"),
  bookStatusFilter: document.querySelector("#bookStatusFilter"),
  bookItemList: document.querySelector("#bookItemList"),
  printBooksBtn: document.querySelector("#printBooksBtn"),
  exportBooksCsvBtn: document.querySelector("#exportBooksCsvBtn"),
  bookCardTemplate: document.querySelector("#bookCardTemplate"),
  bookItemTemplate: document.querySelector("#bookItemTemplate"),
};

let books = loadBooks();
let activeBookId = books[0]?.id || "";

init();

function init() {
  els.bookForm.addEventListener("submit", handleAddBook);
  els.bookSearchInput.addEventListener("input", renderBooksApp);
  els.bookStatusFilter.addEventListener("change", renderBooksApp);
  els.seedBooksBtn.addEventListener("click", seedBookDemo);
  els.resetBooksBtn.addEventListener("click", resetBooks);
  els.printBooksBtn.addEventListener("click", printBooksReport);
  els.exportBooksCsvBtn.addEventListener("click", exportBooksCsv);
  renderBooksApp();
}

function generateId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadBooks() {
  try {
    const raw = localStorage.getItem(BOOKS_STORAGE_KEY);
    if (raw) return normalizeBooks(JSON.parse(raw));
  } catch (error) {
    console.error(error);
  }
  return cloneDefaultBooks();
}

function normalizeBooks(savedBooks) {
  if (!Array.isArray(savedBooks) || !savedBooks.length) return cloneDefaultBooks();
  const normalized = savedBooks.map((book) => ({
    ...book,
    owner: book.owner || "",
    dueDate: book.dueDate || "",
    notes: book.notes || "",
    delayReason: book.delayReason || "",
    completedStages: Array.isArray(book.completedStages)
      ? book.completedStages.filter((stage) => bookStages.includes(stage))
      : [],
  }));
  localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

function cloneDefaultBooks() {
  return defaultBooks.map((book) => ({ ...book, completedStages: [...book.completedStages] }));
}

function saveBooks() {
  localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(books));
}

function renderBooksApp() {
  if (!getActiveBook() && books[0]) activeBookId = books[0].id;
  renderBookStats();
  renderBookList();
  renderActiveBook();
}

function renderBookStats() {
  const doneBooks = books.filter((book) => getBookPercent(book) === 100).length;
  const overdueBooks = books.filter((book) => getBookDateStatus(book) === "overdue").length;
  const totalPercent = books.length
    ? Math.round(books.reduce((sum, book) => sum + getBookPercent(book), 0) / books.length)
    : 0;

  const stats = [
    { label: "התקדמות כללית", value: `${totalPercent}%` },
    { label: "ספרים", value: books.length },
    { label: "פתוחים", value: books.length - doneBooks },
    { label: "באיחור", value: overdueBooks },
  ];

  els.bookStatsGrid.innerHTML = stats
    .map((stat) => `<article class="stat-card"><span>${stat.label}</span><strong>${stat.value}</strong></article>`)
    .join("");
}

function renderBookList() {
  els.bookList.innerHTML = "";
  books.forEach((book) => {
    const fragment = els.bookCardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".process-card");
    const button = fragment.querySelector(".process-button");
    const name = fragment.querySelector(".process-name");
    const percent = fragment.querySelector(".process-percent");
    const progress = fragment.querySelector(".process-progress span");
    const meta = fragment.querySelector(".process-meta");
    const bookPercent = getBookPercent(book);

    card.classList.toggle("active", book.id === activeBookId);
    name.textContent = book.name;
    percent.textContent = `${bookPercent}%`;
    progress.style.width = `${bookPercent}%`;
    meta.textContent = [book.owner ? `אחראי: ${book.owner}` : "", book.dueDate ? `עד ${formatDate(book.dueDate)}` : ""]
      .filter(Boolean)
      .join(" | ") || `${bookStages.length} שלבים`;

    button.addEventListener("click", () => {
      activeBookId = book.id;
      els.bookSearchInput.value = "";
      els.bookStatusFilter.value = "all";
      renderBooksApp();
    });

    els.bookList.appendChild(fragment);
  });
}

function renderActiveBook() {
  const activeBook = getActiveBook();
  if (!activeBook) {
    els.activeBookTitle.textContent = "אין ספר להצגה";
    els.activeBookMeta.textContent = "";
    els.bookItemList.innerHTML = `<div class="empty-state">עדיין אין ספרים במערכת.</div>`;
    return;
  }

  const percent = getBookPercent(activeBook);
  els.activeBookTitle.textContent = activeBook.name;
  els.activeBookMeta.textContent = [activeBook.owner ? `אחראי: ${activeBook.owner}` : "", activeBook.notes || ""]
    .filter(Boolean)
    .join(" | ");
  els.activeBookProgress.textContent = `${percent}%`;
  document.querySelector(".progress-ring").style.setProperty("--progress", `${percent}%`);

  renderBookStageSummary();
  renderBookItems();
}

function renderBookStageSummary() {
  els.bookStageSummary.innerHTML = bookStages
    .map((stage) => {
      const completeCount = books.filter((book) => book.completedStages.includes(stage)).length;
      const percent = books.length ? Math.round((completeCount / books.length) * 100) : 0;
      return `<article class="stage-pill"><span>${stage}</span><strong>${completeCount}/${books.length} | ${percent}%</strong></article>`;
    })
    .join("");
}

function renderBookItems() {
  const filteredBooks = getFilteredBooks();
  els.bookItemList.innerHTML = "";

  if (!filteredBooks.length) {
    els.bookItemList.innerHTML = `<div class="empty-state">אין ספרים שמתאימים לסינון.</div>`;
    return;
  }

  filteredBooks.forEach((book) => {
    const fragment = els.bookItemTemplate.content.cloneNode(true);
    const title = fragment.querySelector(".item-title");
    const notes = fragment.querySelector(".item-notes");
    const date = fragment.querySelector(".item-date");
    const percent = fragment.querySelector(".item-percent");
    const ring = fragment.querySelector(".item-progress-ring");
    const progress = fragment.querySelector(".item-progress span");
    const checks = fragment.querySelector(".stage-checks");
    const nameInput = fragment.querySelector(".book-name-input");
    const ownerInput = fragment.querySelector(".book-owner-input");
    const notesInput = fragment.querySelector(".book-notes-input");
    const dueInput = fragment.querySelector(".book-due-input");
    const delayInput = fragment.querySelector(".book-delay-input");
    const completeBtn = fragment.querySelector(".complete-btn");
    const clearBtn = fragment.querySelector(".clear-btn");
    const deleteBtn = fragment.querySelector(".delete-btn");
    const bookPercent = getBookPercent(book);

    title.textContent = book.name;
    notes.textContent = [book.owner ? `אחראי: ${book.owner}` : "", book.notes || "אין הערות"].filter(Boolean).join(" | ");
    date.textContent = buildBookDateText(book);
    date.className = `item-date ${getBookDateStatus(book)}`;
    percent.textContent = `${bookPercent}%`;
    ring.style.setProperty("--item-progress", `${bookPercent}%`);
    progress.style.width = `${bookPercent}%`;
    nameInput.value = book.name || "";
    ownerInput.value = book.owner || "";
    notesInput.value = book.notes || "";
    dueInput.value = book.dueDate || "";
    delayInput.value = book.delayReason || "";

    nameInput.addEventListener("change", () => updateBook(book.id, { name: nameInput.value.trim() || book.name }));
    ownerInput.addEventListener("change", () => updateBook(book.id, { owner: ownerInput.value.trim() }));
    notesInput.addEventListener("change", () => updateBook(book.id, { notes: notesInput.value.trim() }));
    dueInput.addEventListener("change", () => updateBook(book.id, { dueDate: dueInput.value }));
    delayInput.addEventListener("change", () => updateBook(book.id, { delayReason: delayInput.value }));

    checks.innerHTML = "";
    bookStages.forEach((stage) => {
      const label = document.createElement("label");
      label.className = "stage-check";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = book.completedStages.includes(stage);
      checkbox.addEventListener("change", () => toggleBookStage(book.id, stage, checkbox.checked));
      const span = document.createElement("span");
      span.textContent = stage;
      label.append(checkbox, span);
      checks.appendChild(label);
    });

    completeBtn.addEventListener("click", () => updateBook(book.id, { completedStages: [...bookStages] }));
    clearBtn.addEventListener("click", () => updateBook(book.id, { completedStages: [] }));
    deleteBtn.addEventListener("click", () => deleteBook(book.id));

    els.bookItemList.appendChild(fragment);
  });
}

function getFilteredBooks() {
  const search = els.bookSearchInput.value.trim().toLowerCase();
  const statusFilter = els.bookStatusFilter.value;

  return books
    .filter((book) => {
      const haystack = `${book.name} ${book.owner} ${book.notes}`.toLowerCase();
      return search ? haystack.includes(search) : true;
    })
    .filter((book) => {
      if (statusFilter === "all") return true;
      const isDone = getBookPercent(book) === 100;
      return statusFilter === "done" ? isDone : !isDone;
    });
}

function handleAddBook(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const book = {
    id: generateId(),
    name: `${formData.get("bookName") || ""}`.trim(),
    owner: `${formData.get("bookOwner") || ""}`.trim(),
    dueDate: `${formData.get("bookDueDate") || ""}`.trim(),
    notes: `${formData.get("bookNotes") || ""}`.trim(),
    delayReason: "",
    completedStages: [],
    createdAt: new Date().toISOString(),
  };
  if (!book.name) return;

  books = [book, ...books];
  activeBookId = book.id;
  els.bookForm.reset();
  saveBooks();
  renderBooksApp();
}

function toggleBookStage(bookId, stage, checked) {
  const book = books.find((item) => item.id === bookId);
  if (!book) return;
  const completedStages = checked
    ? [...new Set([...book.completedStages, stage])]
    : book.completedStages.filter((completedStage) => completedStage !== stage);
  updateBook(bookId, { completedStages });
}

function updateBook(bookId, updates) {
  books = books.map((book) => (book.id === bookId ? { ...book, ...updates } : book));
  saveBooks();
  renderBooksApp();
}

function deleteBook(bookId) {
  const confirmed = window.confirm("למחוק את הספר הזה?");
  if (!confirmed) return;
  books = books.filter((book) => book.id !== bookId);
  activeBookId = books[0]?.id || "";
  saveBooks();
  renderBooksApp();
}

function seedBookDemo() {
  books = [
    {
      id: generateId(),
      name: "והאר עינינו - ספר חדש",
      owner: "צוות עריכה",
      dueDate: "2026-06-11",
      notes: "קמפיין ספר חדש לפי הלו\"ז",
      delayReason: "",
      completedStages: ["כתיבה", "עריכה"],
      createdAt: new Date().toISOString(),
    },
    ...books,
  ];
  activeBookId = books[0].id;
  saveBooks();
  renderBooksApp();
}

function resetBooks() {
  const confirmed = window.confirm("לאפס את כל נתוני הספרים?");
  if (!confirmed) return;
  books = cloneDefaultBooks();
  activeBookId = books[0]?.id || "";
  saveBooks();
  renderBooksApp();
}

function printBooksReport() {
  const reportWindow = window.open("", "_blank");
  if (!reportWindow) {
    window.alert("הדפדפן חסם פתיחת חלון להדפסה.");
    return;
  }

  const rows = books
    .map((book) => {
      const missing = bookStages.filter((stage) => !book.completedStages.includes(stage)).join(", ") || "אין";
      const done = book.completedStages.join(", ") || "אין";
      return `
        <tr>
          <td>${escapeHtml(book.name)}</td>
          <td>${getBookPercent(book)}%</td>
          <td>${escapeHtml(book.owner || "")}</td>
          <td>${escapeHtml(book.dueDate ? formatDate(book.dueDate) : "")}</td>
          <td>${escapeHtml(done)}</td>
          <td>${escapeHtml(missing)}</td>
          <td>${escapeHtml(book.delayReason || "")}</td>
        </tr>
      `;
    })
    .join("");

  reportWindow.document.write(`
    <!DOCTYPE html>
    <html lang="he" dir="rtl">
      <head>
        <meta charset="UTF-8" />
        <title>דוח ספרים</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 24px; color: #18202a; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #d9e1df; padding: 9px; text-align: right; vertical-align: top; }
          th { background: #eef4f2; }
        </style>
      </head>
      <body>
        <h1>דוח ספרים</h1>
        <p>הופק: ${formatDate(toDateKey(new Date()))}</p>
        <table>
          <thead>
            <tr>
              <th>ספר</th>
              <th>התקדמות</th>
              <th>אחראי</th>
              <th>צריך להתבצע עד</th>
              <th>בוצע</th>
              <th>נותר</th>
              <th>סיבת עיכוב</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
    </html>
  `);
  reportWindow.document.close();
  reportWindow.focus();
  reportWindow.print();
}

function exportBooksCsv() {
  const headers = ["ספר", "התקדמות", "אחראי", "צריך להתבצע עד", "בוצע", "נותר", "הערות", "סיבת עיכוב"];
  const rows = books.map((book) => [
    book.name,
    `${getBookPercent(book)}%`,
    book.owner || "",
    book.dueDate ? formatDate(book.dueDate) : "",
    book.completedStages.join(", "),
    bookStages.filter((stage) => !book.completedStages.includes(stage)).join(", "),
    book.notes || "",
    book.delayReason || "",
  ]);
  const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "books-report.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function getActiveBook() {
  return books.find((book) => book.id === activeBookId);
}

function getBookPercent(book) {
  return bookStages.length ? Math.round((book.completedStages.length / bookStages.length) * 100) : 0;
}

function buildBookDateText(book) {
  if (!book.dueDate) return "לא הוגדר תאריך יעד";
  const status = getBookDateStatus(book);
  const label = status === "overdue" ? "באיחור" : status === "soon" ? "קרוב" : "מתוכנן";
  return `צריך להתבצע עד ${formatDate(book.dueDate)} | ${label}`;
}

function getBookDateStatus(book) {
  if (!book.dueDate || getBookPercent(book) === 100) return "";
  const daysLeft = getDaysBetween(toDateKey(new Date()), book.dueDate);
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= 14) return "soon";
  return "";
}

function formatDate(dateString) {
  if (!dateString) return "";
  return new Intl.DateTimeFormat("he-IL", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(`${dateString}T00:00:00`));
}

function toDateKey(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function getDaysBetween(fromDateKey, toDateKeyValue) {
  const from = new Date(`${fromDateKey}T00:00:00`);
  const to = new Date(`${toDateKeyValue}T00:00:00`);
  return Math.round((to - from) / 86400000);
}

function escapeHtml(value) {
  return `${value}`
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeCsv(value) {
  return `"${`${value}`.replace(/"/g, '""')}"`;
}
