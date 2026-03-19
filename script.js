/* ── Warm-Up Data ── */
const roster = [
    {name: "Amara Johnson", gpa: 3.8},
    {name: "Devon Carter", gpa: 3.2},
    {name: "Sofia Reyes", gpa: 3.9},
    {name: "Marcus Lee", gpa: 2.7},
    {name: "Priya Patel", gpa: 4.0},
    {name: "Tyler Brooks", gpa: 3.5},
    {name: "Leila Hassan", gpa: 3.6},
    {name: "Caleb Wright", gpa: 2.9}
];

// ── TODO 1 ──────────────────────────────────────
// Select #warmup-btn and add a 'click' listener.
// Use .filter() to find students with gpa >= 3.5.
// Update #warmup-result with the count.
// Example: "4 students with GPA ≥ 3.5"
// ────────────────────────────────────────────────
const warmupBtn = document.querySelector("#warmup-btn");
const warmupResult = document.querySelector("#warmup-result");
warmupBtn.addEventListener("click", function() {
   const filteredRoster = roster.filter(s => s.gpa > 3.5);
   warmupResult.textContent = filteredRoster.length.toString();
});


// ── TODO 2 ──────────────────────────────────────
// Select #warmup-search and add an 'input' listener.
// Filter roster where name.toLowerCase().includes(term).
// Show: "X students match '[term]'"
// ────────────────────────────────────────────────
const warmupSearch = document.querySelector("#warmup-search");
warmupSearch.addEventListener("input", e => {
    const term = e.target.value.toLocaleLowerCase().trim();
    const matches = roster.filter(s => s.name.toLocaleLowerCase().includes(term));
    warmupResult.textContent = matches.length.toString();
});


// ── TODO 4 ──────────────────────────────────────
// Refer to the filled-in blanks in your notes above.
// The completed syntax should be:
//   fetch("url")
//     .then(response => response.json())
//     .then(data => { console.log(data); })
//     .catch(err => { console.error(err); });
// ────────────────────────────────────────────────
fetch("https://jsonplaceholder.typicode.com/users")
    .then(r => r.json())
    .then(data => console.log("Users:" + data))
    .catch(err => console.log(err));


// ── TODO 7 ──────────────────────────────────────
// Select #fetch-btn and add a click listener.
// When clicked:
//   1. Set #fetch-status text to "Loading..."
//   2. fetch("https://jsonplaceholder.typicode.com/users")
//   3. In second .then(), loop users with forEach
//   4. Build HTML and set #user-grid innerHTML
//      Each card should show name and email.
// ────────────────────────────────────────────────
const fetchBtn = document.querySelector("#fetch-btn");
const fetchSel = document.querySelector("#fetch-select");
const userGrid = document.querySelector("#user-grid");
fetchBtn.addEventListener("click", () => {
   const endpoint = fetchSel.value;

   fetch(`https://jsonplaceholder.typicode.com${endpoint}`)
       .then(response => response.json())
       .then(data => {
           const items = Array.isArray(data) ? data : [data];
           let html = "";
           items.forEach(item => {
               let title = '';
               let detail = '';
               let tag = '';

               if (endpoint === "/users"){
                   title = item.name;
                   detail = item.email;
                   tag = item.company?.name ?? "";
               } else if (endpoint === "/posts") {
                   title = title.slice(0, 50);
                   detail = item.body.slice(0, 80) + "...";
                   tag = `post #${item.id}`;
               }else if(endpoint === "/todos") {
                   title = item.title.slice(0, 50);
                   detail = item.complete ? "done" : "pending";
                   tag = `post #${item.userId}`;
               }
               html += `
               <div class="user-card">
               <div class="uc-name">${title}</div>
               <div class="uc-email">${detail}</div>
               ${tag ? `<span class="uc-tag">${tag}</span>` : ""}
               </div> 
               ;`
           });
           userGrid.innerHTML = html;
       })
       .catch(err => console.log(err));
});


// ── TODO 8 ──────────────────────────────────────
// After rendering, update #fetch-status to:
//   "Loaded X users"   (use data.length or users.length)
// ────────────────────────────────────────────────


// ── TODO 9 ──────────────────────────────────────
// After rendering cards:
//   1. document.querySelector('#json-viewer').textContent
//        = JSON.stringify(data, null, 2)
//   2. Add class "open" to #json-viewer
//   3. Add class "open" to #json-toggle
// ────────────────────────────────────────────────


// ── TODO 10 ─────────────────────────────────────
// Add .catch(err => { ... }) to your fetch chain.
// Inside it:
//   1. Set #fetch-status text = "Error: " + err.message
//   2. Set its style.color = "#f07178"
//   3. Add class "open" to #error-display
//   4. Set #error-display.textContent = err.message
// ────────────────────────────────────────────────


// ── TODO 11 ─────────────────────────────────────
// Test your error handler:
//   Change the URL to "https://fake.invalid/users"
//   Click Fetch — confirm error appears.
//   Then restore the real URL.
// (No code needed here — just follow the steps.)
// ────────────────────────────────────────────────


// ── TODO 12 ─────────────────────────────────────
// Update your click handler to read the dropdown:
//   const endpoint = document.querySelector('#fetch-select').value;
// Build the URL as:
//   "https://jsonplaceholder.typicode.com" + endpoint
// ────────────────────────────────────────────────


// ── TODO 13 ─────────────────────────────────────
// Inside your .then(data => { ... }), use if/else if
// to render different content per endpoint:
//   /users → name + email
//   /posts → title.slice(0, 50) + body.slice(0, 80)
//   /todos → title + (completed ? "✓ done" : "○ pending")
// ────────────────────────────────────────────────


// ── TODO 14 (BONUS) ─────────────────────────────
// Add a number input and button to the output panel.
// On click, fetch /users/{id} (single object, not array).
// Render: name, email, phone, website, company.name.
// ────────────────────────────────────────────────


/* ── JSON toggle (wired for you) ── */
document.querySelector('#json-toggle').addEventListener('click', () => {
    const viewer = document.querySelector('#json-viewer');
    const toggle = document.querySelector('#json-toggle');
    viewer.classList.toggle('open');
    toggle.textContent = viewer.classList.contains('open')
        ? '▴ hide raw JSON'
        : '▾ show raw JSON';
});