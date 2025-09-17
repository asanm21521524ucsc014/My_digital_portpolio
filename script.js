document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (email && message) {
    alert(`Thank you! Your message has been sent.\nEmail: ${email}\nMessage: ${message}`);
    // Clear form
    this.reset();
  } else {
    alert('Please fill out both fields.');
  }
});
