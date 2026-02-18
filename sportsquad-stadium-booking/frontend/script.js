document.getElementById("bookingForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const sport = document.getElementById("sport").value;
  const date = document.getElementById("date").value;

  const response = await fetch("http://localhost:5000/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, sport, date })
  });

  const data = await response.json();
  document.getElementById("message").innerText = data.message;
});