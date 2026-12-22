const countEl = document.getElementById("count");
const statusEl = document.getElementById("status");
const btn = document.getElementById("btn");

let count = 0;

btn.addEventListener("click", () => {
  count += 1;
  countEl.textContent = count;
  statusEl.textContent = `Last clicked at ${new Date().toLocaleTimeString()}`;
});
