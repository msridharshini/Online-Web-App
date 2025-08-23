function saveText() {
  let paragraph = document.getElementById("editableParagraph").innerText;
  localStorage.setItem("savedParagraph", paragraph);
  alert("Text saved successfully!");
}

// Load saved paragraph on page load
window.onload = function () {
  let savedText = localStorage.getItem("savedParagraph");
  if (savedText) {
    document.getElementById("editableParagraph").innerText = savedText;
  }
};
// Save diary entry
async function saveEntry(username, content) {
  const res = await fetch("/api/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, content }),
  });
  const data = await res.json();
  alert(data.message);
}

// Update entry
async function updateEntry(id, content) {
  const res = await fetch(`/api/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  const data = await res.json();
  alert(data.message);
}
// Frontend JavaScript code to send a POST request when submitting the form
async function submitDiaryEntry(username, content) {
  const res = await fetch("http://localhost:5000/api/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, content }),
  });

  const data = await res.json();
  alert(data.message); // Show success message
}

// Example usage: when the form is submitted
document.querySelector("#submit-button").addEventListener("click", function () {
  const username = document.querySelector("#username").value;
  const content = document.querySelector("#content").value;
  submitDiaryEntry(username, content);
});
