const links = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop();

links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.fontWeight = "bold";
  }
});

const form = document.getElementById("feedbackForm");

form.addEventListener("submit", function(e) {
  e.preventDefault(); 

  const oldErrors = document.querySelectorAll(".error");
  oldErrors.forEach(err => err.remove());

 
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  let valid = true;

 
  if (name === "") {
    showError("name", "Name cannot be empty");
    valid = false;
  }


  if (!validateEmail(email)) {
    showError("email", "Enter a valid email");
    valid = false;
  }

  // Validate Message
  if (message.length < 10) {
    showError("message", "Message must be at least 10 characters");
    valid = false;
  }

  // Success
  if (valid) {
    // Option 1: Save to localStorage
    const feedback = { name, email, message };
    let feedbackList = JSON.parse(localStorage.getItem("feedbackList")) || [];
    feedbackList.push(feedback);
    localStorage.setItem("feedbackList", JSON.stringify(feedbackList));

    alert("Thank you for your feedback!");
    form.reset();
  }
});
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.createElement("span");
  error.className = "error";
  error.style.color = "red";
  error.style.fontSize = "0.9rem";
  error.textContent = message;
  field.parentNode.insertBefore(error, field.nextSibling);
}
function validateEmail(email) {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
