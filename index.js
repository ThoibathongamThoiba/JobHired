
const jobs = [
  { title: "Frontend Developer", location: "Remote", type: "Full-Time" },
  { title: "UI/UX Designer", location: "Delhi", type: "On-Site" },
  { title: "Backend Developer", location: "Bangalore", type: "Hybrid" },
  { title: "Intern - Web Developer", location: "Remote", type: "Internship" },
];

const jobContainer = document.querySelector(".jobs-grid");
const jobSelect = document.querySelector("#position");
const applyForm = document.querySelector("#applyForm");
const formMsg = document.querySelector("#formMsg");
const year = document.querySelector("#year");


year.textContent = new Date().getFullYear();


function renderJobs() {
  jobContainer.innerHTML = "";
  jobSelect.innerHTML = '<option value="">Select Position</option>';
  jobs.forEach((job) => {
    const card = document.createElement("div");
    card.classList.add("job-card");
    card.innerHTML = `
      <div>
        <h3>${job.title}</h3>
        <p>${job.location} • ${job.type}</p>
      </div>
      <button class="apply-btn">Apply</button>
    `;
    card.querySelector(".apply-btn").addEventListener("click", () => {
      document.querySelector("#position").value = job.title;
      window.scrollTo({ top: document.querySelector("#apply").offsetTop - 60, behavior: "smooth" });
    });
    jobContainer.appendChild(card);

    const opt = document.createElement("option");
    opt.value = job.title;
    opt.textContent = job.title;
    jobSelect.appendChild(opt);
  });
}
renderJobs();

applyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const position = jobSelect.value;
  const portfolio = document.querySelector("#portfolio").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (!name || !email || !position) {
    formMsg.style.color = "red";
    formMsg.textContent = "Please fill in all required fields.";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formMsg.style.color = "red";
    formMsg.textContent = "Please enter a valid email.";
    return;
  }

  formMsg.style.color = "green";
  formMsg.textContent = "Application submitted successfully!";

  const application = { name, email, position, portfolio, message, date: new Date().toLocaleString() };
  console.log("New Application:", application);

  applyForm.reset();
  setTimeout(() => (formMsg.textContent = ""), 3000);
});
