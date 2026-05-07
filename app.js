// ---- Mock users data ----
let users = [
  { id: 1, name: "Ana Garcia", email: "ana@demo.com", role: "Admin" },
  { id: 2, name: "Carlos Lopez", email: "carlos@demo.com", role: "Editor" },
  { id: 3, name: "Maria Ruiz", email: "maria@demo.com", role: "Viewer" },
  { id: 4, name: "Jorge Diaz", email: "jorge@demo.com", role: "Editor" }
];
let nextUserId = 5;
let pendingDeleteId = null;

// ---- Login ----
const loginBtn = document.getElementById("login-btn");
const loginMessage = document.getElementById("login-message");

loginBtn.addEventListener("click", () => {
  const username = document.getElementById("username-input").value.trim();
  const password = document.getElementById("password-input").value.trim();

  if (!username || !password) {
    showMessage(loginMessage, "Please fill in all fields", "error");
    return;
  }

  if (username === "demo" && password === "demo123") {
    showMessage(loginMessage, "Welcome, " + username + "!", "success");
  } else {
    showMessage(loginMessage, "Invalid credentials", "error");
  }
});

// ---- Contact form ----
const submitContactBtn = document.getElementById("submit-contact-btn");
const contactMessage = document.getElementById("contact-message");

submitContactBtn.addEventListener("click", () => {
  const name = document.getElementById("name-input").value.trim();
  const email = document.getElementById("email-input").value.trim();
  const topic = document.getElementById("topic-select").value;
  const message = document.getElementById("message-input").value.trim();

  if (!name || !email || !topic || !message) {
    showMessage(contactMessage, "Please complete all fields", "error");
    return;
  }

  if (!email.includes("@")) {
    showMessage(contactMessage, "Invalid email address", "error");
    return;
  }

  showMessage(contactMessage, "Message sent successfully!", "success");
  document.getElementById("contact-form").reset();
});

// ---- Users table ----
const usersTbody = document.getElementById("users-tbody");
const searchInput = document.getElementById("search-input");
const addUserBtn = document.getElementById("add-user-btn");

function renderUsers() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(query)
  );

  usersTbody.innerHTML = "";

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML =
      '<td colspan="4" style="text-align:center; color:#7a7f8a;">No users found</td>';
    usersTbody.appendChild(row);
    return;
  }

  filtered.forEach((user) => {
    const row = document.createElement("tr");
    row.setAttribute("data-user-id", user.id);
    row.innerHTML =
      "<td>" + user.name + "</td>" +
      "<td>" + user.email + "</td>" +
      "<td>" + user.role + "</td>" +
      '<td><button class="danger delete-btn" data-testid="delete-user-' +
      user.id +
      '" data-id="' +
      user.id +
      '">Delete</button></td>';
    usersTbody.appendChild(row);
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.getAttribute("data-id"), 10);
      openDeleteConfirm(id);
    });
  });
}

searchInput.addEventListener("input", renderUsers);

addUserBtn.addEventListener("click", () => {
  const newUser = {
    id: nextUserId++,
    name: "New User " + (nextUserId - 1),
    email: "user" + (nextUserId - 1) + "@demo.com",
    role: "Viewer"
  };
  users.push(newUser);
  renderUsers();
});

// ---- Modal ----
const modal = document.getElementById("confirm-modal");
const modalText = document.getElementById("modal-text");
const modalConfirmBtn = document.getElementById("modal-confirm-btn");
const modalCancelBtn = document.getElementById("modal-cancel-btn");

function openDeleteConfirm(userId) {
  pendingDeleteId = userId;
  const user = users.find((u) => u.id === userId);
  modalText.textContent =
    'Are you sure you want to delete "' + (user ? user.name : "") + '"?';
  modal.classList.remove("hidden");
}

modalCancelBtn.addEventListener("click", () => {
  pendingDeleteId = null;
  modal.classList.add("hidden");
});

modalConfirmBtn.addEventListener("click", () => {
  if (pendingDeleteId !== null) {
    users = users.filter((u) => u.id !== pendingDeleteId);
    pendingDeleteId = null;
    renderUsers();
  }
  modal.classList.add("hidden");
});

// ---- Helpers ----
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;
}

// ---- Init ----
renderUsers();
