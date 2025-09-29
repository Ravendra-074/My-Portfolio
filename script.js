// Contact form submission handler
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent form refresh
  document.getElementById("responseMsg").textContent = "Thank you! Your message has been sent.";
  this.reset(); // Clear form fields
});
