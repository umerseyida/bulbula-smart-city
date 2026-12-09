const services = [
  { name: "Vital Records", info: "Birth, marriage, and ID certificates." },
  { name: "Tax & Payments", info: "Municipal fees and property tax." },
  { name: "Business License", info: "New permits and annual renewals." },
  { name: "Water & Sanitation", info: "Schedules and leak reporting." },
  { name: "Roads & Lighting", info: "Streetlight and road maintenance." },
  { name: "City Announcements", info: "Latest public notices for residents." }
];

const servicesList = document.getElementById("services-list");
const searchInput = document.getElementById("service-search");

function renderServices() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = services.filter(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.info.toLowerCase().includes(query)
  );

  servicesList.innerHTML = filtered.length
    ? filtered
        .map(
          (s) => 
        <div class="card">
          <h3>${s.name}</h3>
          <p>${s.info}</p>
        </div>
        )
        .join("")
    : <div class="card"><p>No matching service found.</p></div>;
}

searchInput.addEventListener("input", renderServices);
renderServices();

// Login Modal Toggle
const loginModal = document.getElementById("login-modal");
document.getElementById("open-login-btn").addEventListener("click", () => {
  loginModal.hidden = false;
});
document.getElementById("close-login-btn").addEventListener("click", () => {
  loginModal.hidden = true;
});
loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) loginModal.hidden = true;
});

// Login Form Validation
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value.trim();
  const status = document.getElementById("login-status");

  if (!email || !pass) {
    status.textContent = "Please enter both email/phone and password.";
    status.className = "status-msg error";
    return;
  }

  status.textContent = "Signed in (Frontend demo — database connects next week).";
  status.className = "status-msg success";
});

// Feedback Form Validation
document.getElementById("feedback-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fb-name").value.trim();
  const topic = document.getElementById("fb-topic").value;
  const message = document.getElementById("fb-message").value.trim();
  const status = document.getElementById("fb-status");

  if (!name  !topic  !message) {
    status.textContent = "Please fill in all fields.";
    status.className = "status-msg error";
    return;
  }

  status.textContent = Thank you, ${name}. Your feedback has been recorded.;
  status.className = "status-msg success";
  e.target.reset();
});