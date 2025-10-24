const root = document.getElementById("root");
const colours = ["red", "blue", "green", "yellow", "purple", "orange"];
const greetings=["Hello", "Hi", "Hey", "Greetings", "Salutations", "Hola"];
root.addEventListener("click", (event) => {
  const circle = document.createElement("div");
  circle.className = "circle";
  circle.textContent = "Hi";

  // Position circle at mouse click
  const x = event.clientX;
  const y = event.clientY;
  circle.style.left = `${x - 25}px`; // center horizontally
  circle.style.top  = `${y - 25}px`; // center vertically
  
  circle.style.backgroundColor = colours[Math.floor(Math.random() * colours.length)];
  circle.textContent = greetings[Math.floor(Math.random() * greetings.length)]; 
  root.appendChild(circle);

  // Remove after animation ends
  setTimeout(() => circle.remove(), 1000);
});
