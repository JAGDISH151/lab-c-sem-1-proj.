const form = document.getElementById("transformerForm");
const message = document.getElementById("result");
const units = { ratio: " : 1", efficiency: " %", loading: " %", losses: " W" };

function clearResults() {
  for (const id in units) document.getElementById(id).textContent = "–";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();              // stay on this page
  clearResults();
  message.textContent = "Calculating…";
  try {
    const res = await fetch("/api/transformer", {   // send values to C
      method: "POST",
      body: new URLSearchParams(new FormData(form))
    });
    if (!res.ok) { message.textContent = await res.text(); return; }
    const data = await res.json();                  // values returned by C
    for (const id in units) {
      document.getElementById(id).textContent = data[id] + units[id];
    }
    message.textContent = "";
  } catch {
    message.textContent = "Could not reach the server. Is it running?";
  }
});
