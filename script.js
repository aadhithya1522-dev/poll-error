// Find the poll form and the message on the page.
const pollForm = document.getElementById('poll-form');
const successMessage = document.getElementById('success-message');

// Run this function when someone submits the form.
pollForm.addEventListener('submit', function (event) {
  // Keep the browser from reloading the page.
  event.preventDefault();

  // Show the success message. This demo does not save or count votes.
  successMessage.hidden = false;
});
