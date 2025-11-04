let studentData = [];

// Fetch JSON data
fetch("students.json")
  .then((response) => response.json())
  .then((data) => {
    studentData = data;
    displayTable(studentData);
  })
  .catch((error) => console.error("Error loading student data:", error));

// DOM Elements
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const sortAZ = document.getElementById("sortAZ");
const sortZA = document.getElementById("sortZA");
const sortMarks = document.getElementById("sortMarks");
const sortPassing = document.getElementById("sortPassing");
const sortClass = document.getElementById("sortClass");
const sortGender = document.getElementById("sortGender");
const tablesContainer = document.getElementById("tablesContainer");

// Display main table
function displayTable(data) {
  tablesContainer.innerHTML = `
    <table id="studentTable">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Gender</th>
          <th>Class</th>
          <th>Marks</th>
          <th>Passing</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody id="tableBody"></tbody>
    </table>
  `;

  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";
  data.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td>
        <img src="${student.img_src}" alt="Student" width="40" height="40"
          style="border-radius:50%; vertical-align:middle; margin-right:8px;">
        ${student.first_name} ${student.last_name}
      </td>
      <td>${student.gender}</td>
      <td>${student.class}</td>
      <td>${student.marks}</td>
      <td>${student.passing ? "Passing" : "Failed"}</td>
      <td>${student.email}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Search — on button click or typing
searchButton.addEventListener("click", handleSearch);
searchInput.addEventListener("input", handleSearch);

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = studentData.filter((s) => {
    const fullName = `${s.first_name} ${s.last_name}`.toLowerCase();
    return fullName.includes(query) || s.email.toLowerCase().includes(query);
  });
  displayTable(filtered);
}

// Sort A → Z (by full name)
sortAZ.addEventListener("click", () => {
  const sorted = [...studentData].sort((a, b) =>
    `${a.first_name} ${a.last_name}`.localeCompare(`${b.first_name} ${b.last_name}`)
  );
  displayTable(sorted);
});

// Sort Z → A (by full name)
sortZA.addEventListener("click", () => {
  const sorted = [...studentData].sort((a, b) =>
    `${b.first_name} ${b.last_name}`.localeCompare(`${a.first_name} ${a.last_name}`)
  );
  displayTable(sorted);
});

// Sort by Marks (ascending, passing only)
sortMarks.addEventListener("click", () => {
  const passing = studentData.filter((s) => s.passing);
  const sorted = [...passing].sort((a, b) => a.marks - b.marks);
  displayTable(sorted);
});

// Sort by Class (ascending)
sortClass.addEventListener("click", () => {
  const sorted = [...studentData].sort((a, b) => a.class - b.class);
  displayTable(sorted);
});

// Sort by Passing (two tables)
sortPassing.addEventListener("click", () => {
  const passing = studentData.filter((s) => s.passing);
  const failed = studentData.filter((s) => !s.passing);

  tablesContainer.innerHTML = "";

  const passTable = createTable("Passing Students", passing, "#28a745");
  const failTable = createTable("Failed Students", failed, "#dc3545");

  tablesContainer.appendChild(passTable);
  tablesContainer.appendChild(document.createElement("br"));
  tablesContainer.appendChild(failTable);
});

// Sort by Gender (handles all gender categories)
sortGender.addEventListener("click", () => {
  tablesContainer.innerHTML = "";

  // Get all unique genders dynamically
  const genders = [...new Set(studentData.map((s) => s.gender))];

  genders.forEach((gender) => {
    const group = studentData.filter((s) => s.gender === gender);
    const color = getColorForGender(gender);
    const genderTable = createTable(`${gender} Students`, group, color);
    tablesContainer.appendChild(genderTable);
    tablesContainer.appendChild(document.createElement("br"));
  });
});

// Helper: assign consistent color per gender
function getColorForGender(gender) {
  const genderColors = {
    Male: "#007bff",
    Female: "#ff69b4",
    Agender: "#ffc107",
    Bigender: "#6f42c1",
    Genderqueer: "#20c997",
    Polygender: "#fd7e14",
    default: "#17a2b8",
  };
  return genderColors[gender] || genderColors.default;
}

// Helper: Create sub-table for grouped data
function createTable(title, data, color) {
  const table = document.createElement("table");
  table.innerHTML = `
    <thead>
      <tr><th colspan="7" style="background-color:${color}; color:white;">${title}</th></tr>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Gender</th>
        <th>Class</th>
        <th>Marks</th>
        <th>Passing</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
      ${data
        .map(
          (s) => `
        <tr>
          <td>${s.id}</td>
          <td>
            <img src="${s.img_src}" width="40" height="40"
              style="border-radius:50%; vertical-align:middle; margin-right:8px;">
            ${s.first_name} ${s.last_name}
          </td>
          <td>${s.gender}</td>
          <td>${s.class}</td>
          <td>${s.marks}</td>
          <td>${s.passing ? "Passing" : "Failed"}</td>
          <td>${s.email}</td>
        </tr>`
        )
        .join("")}
    </tbody>
  `;
  return table;
}
