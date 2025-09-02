let incerementButton = document.getElementById("increment");
let decrementButton = document.getElementById("decrement");
let historyMessage = document.getElementById("history");
let saveButton = document.getElementById("save");
let welcomeMessage = document.getElementById("welcome");
let header = document.getElementById("header");
let count = 0;

function headerCount() {
  header.textContent = count;
}

function increment() {
  count += 1;

  header.textContent = count;
}
function decrement() {
  count -= 1;
  header.textContent = count;
}
function saveFile() {
  historyMessage.textContent += count + " - ";
}
function clearContent() {
  header.textContent = 0;
  historyMessage.textContent = "";
}

headerCount();
increment();
decrement();
saveFile();
clearContent();
