const jsonInput = document.getElementById("jsonInput");
const parseBtn = document.getElementById("parseBtn");
const resetBtn = document.getElementById("resetBtn");
const output = document.getElementById("output");

function formatObject(obj) {
  return JSON.stringify(obj, null, 2);
}

function showOutput(text, type) {
  output.textContent = text;
  output.className = type;
}

function parseJson() {
  const raw = jsonInput.value.trim();

  if (!raw) {
    showOutput("Please enter a JSON string to parse.", "error");
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    showOutput(formatObject(parsed), "success");
  } catch (err) {
    showOutput(`Parsing error: ${err.message}`, "error");
  }
}

parseBtn.addEventListener("click", parseJson);
resetBtn.addEventListener("click", () => {
  jsonInput.value = "";
  showOutput("", "");
});
