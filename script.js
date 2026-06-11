const rates = {
  bike: { base: 76, km: 12, eta: 21 },
  scooter: { base: 96, km: 16, eta: 24 },
  mini: { base: 260, km: 26, eta: 31 },
  tempo: { base: 380, km: 34, eta: 38 },
};

const form = document.querySelector("#quoteForm");
const vehicle = document.querySelector("#vehicle");
const distance = document.querySelector("#distance");
const priority = document.querySelector("#priority");
const fare = document.querySelector("#fare");
const eta = document.querySelector("#eta");
const fleetCards = document.querySelectorAll(".fleet-card");

function updateQuote() {
  const selectedRate = rates[vehicle.value];
  const km = Math.max(1, Number(distance.value) || 1);
  const priorityFee = priority.checked ? 69 : 0;
  const total = selectedRate.base + selectedRate.km * km + priorityFee;
  const etaMinutes = Math.max(12, selectedRate.eta - (priority.checked ? 7 : 0));

  fare.textContent = `Rs ${total.toLocaleString("en-IN")}`;
  eta.textContent = `Pickup in ${etaMinutes} mins`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateQuote();
});

[vehicle, distance, priority].forEach((input) => {
  input.addEventListener("input", updateQuote);
  input.addEventListener("change", updateQuote);
});

fleetCards.forEach((card) => {
  card.addEventListener("click", () => {
    fleetCards.forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");

    const title = card.querySelector("h3").textContent.toLowerCase();
    if (title.includes("bike")) vehicle.value = "bike";
    if (title.includes("scooter")) vehicle.value = "scooter";
    if (title.includes("mini")) vehicle.value = "mini";
    if (title.includes("tempo")) vehicle.value = "tempo";

    updateQuote();
    document.querySelector("#quote").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

updateQuote();
