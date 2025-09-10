const message = "✨ Welcome to My Portfolio ✨";
let index = 0;
const speed = 100; // typing speed

function typeWriter() {
  if (index < message.length) {
    document.getElementById("welcome-message").textContent += message.charAt(index);
    index++;
    setTimeout(typeWriter, speed);
  }
}

window.onload = typeWriter;
// Simple contact form alert
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent! Thank you for contacting me.");
  this.reset();
});
