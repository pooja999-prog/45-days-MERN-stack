// Select the button and body
const toggleBtn = document.getElementById('toggleBtn');
const body = document.body;

// Add event listener
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  console.log("Dark mode toggled!");
});