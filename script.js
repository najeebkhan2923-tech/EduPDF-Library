/*
  HOW TO ADD YOUR PDF:
  1. Put your PDF file inside the "pdfs" folder.
  2. Add one object to the pdfs array below.
  3. Use the exact file name and relative path, for example "pdfs/my-notes.pdf".
  Only add PDFs you own or are allowed to distribute.
*/
const pdfs = [
  { title: "Class 10 Mathematics Notes", category: "School", description: "Chapter-wise mathematics notes for revision.", file: "pdfs/class-10-maths.pdf" },
  { title: "Science Study Guide", category: "School", description: "A useful guide to science concepts and revision.", file: "pdfs/science-study-guide.pdf" },
  { title: "General Knowledge Notes", category: "Competitive Exams", description: "General knowledge material for exam preparation.", file: "pdfs/general-knowledge.pdf" },
  { title: "English Grammar", category: "Notes", description: "Grammar rules and helpful study material.", file: "pdfs/english-grammar.pdf" },
  { title: "Computer Fundamentals", category: "College", description: "Introductory notes on computer fundamentals.", file: "pdfs/computer-fundamentals.pdf" },
  { title: "Reasoning Practice Set", category: "Competitive Exams", description: "Practice material for logical reasoning.", file: "pdfs/reasoning-practice.pdf" }
];

let selectedCategory = "All";
const grid = document.getElementById("resourceGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const count = document.getElementById("resourceCount");
const dialog = document.getElementById("viewerDialog");
const frame = document.getElementById("pdfFrame");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderResources() {
  const query = searchInput.value.trim().toLowerCase();
  const results = pdfs.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const searchable = `${item.title} ${item.category} ${item.description}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  grid.innerHTML = "";
  count.textContent = `${results.length} ${results.length === 1 ? "resource" : "resources"}`;
  emptyState.hidden = results.length !== 0;

  results.forEach(item => {
    const card = document.createElement("article");
    card.className = "resource-card";
    card.innerHTML = `
      <div class="resource-top">
        <div class="pdf-icon">PDF</div>
        <span class="category-label">${escapeHTML(item.category)}</span>
      </div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="card-actions">
        <button class="card-btn primary" type="button" data-action="read">Read online ↗</button>
        <a class="card-btn" href="${encodeURI(item.file)}" download>↓ Download</a>
      </div>`;
    card.querySelector('[data-action="read"]').addEventListener("click", () => openViewer(item));
    grid.appendChild(card);
  });
}

function openViewer(item) {
  document.getElementById("viewerTitle").textContent = item.title;
  frame.src = item.file;
  dialog.showModal();
}

function closeViewer() {
  dialog.close();
  frame.src = "about:blank";
}

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderResources();
});
searchInput.addEventListener("input", renderResources);

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(filter => filter.classList.remove("active"));
  button.classList.add("active");
  selectedCategory = button.dataset.category;
  renderResources();
});

document.getElementById("closeViewer").addEventListener("click", closeViewer);
dialog.addEventListener("click", event => {
  if (event.target === dialog) closeViewer();
});
document.getElementById("year").textContent = new Date().getFullYear();
renderResources();
