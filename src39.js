// Get elements
const ele1 = document.getElementById('first');
const ele2 = document.getElementById('second');
const res = document.getElementById('result');
const addBtn = document.getElementById('add');

// Add event listener to button
addBtn.addEventListener('click', () => {
  // Convert input values to numbers
  const num1 = Number(ele1.value);
  const num2 = Number(ele2.value);

  // Calculate sum
  const ans = num1 + num2;

  // Display result
  res.value = ans;  // textarea uses .value, not .innerText
});
