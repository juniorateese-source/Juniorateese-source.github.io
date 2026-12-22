// ==========================================
// ISC DATA-HUB FRONTEND SCRIPT (script.js)
// Owner: ATEESE ISAAC JUNIOR
// ==========================================

const bundleData = {
  MTN: [
    { size: "1GB", price: "GHS 6.00" },
    { size: "2GB", price: "GHS 11.50" },
    { size: "3GB", price: "GHS 16.50" },
    { size: "5GB", price: "GHS 26.00" },
    { size: "10GB", price: "GHS 49.00" }
  ],
  AirtelTigo: [
    { size: "1GB", price: "GHS 5.50" },
    { size: "2GB", price: "GHS 10.50" },
    { size: "3GB", price: "GHS 15.00" },
    { size: "5GB", price: "GHS 24.00" },
    { size: "10GB", price: "GHS 45.00" }
  ],
  Telecel: [
    { size: "5GB", price: "GHS 25.00" },
    { size: "10GB", price: "GHS 47.00" },
    { size: "15GB", price: "GHS 68.00" },
    { size: "20GB", price: "GHS 88.00" }
  ]
};

function updateAutomaticGreeting() {
  const now = new Date();
  const hour = now.getHours();
  const titleEl = document.getElementById("autoGreeting");
  const subEl = document.getElementById("autoSubGreeting");
  const customerName = (localStorage.getItem("datahub_username") || "ATEESE ISAAC JUNIOR").toUpperCase();

  if (!titleEl || !subEl) return;

  if (hour >= 5 && hour < 12) {
    titleEl.textContent = `Maakye, ${customerName}! ☀️`;
    subEl.textContent = "Good Morning! Welcome to ISC Data-Hub";
  } else if (hour >= 12 && hour < 17) {
    titleEl.textContent = `Mema wo aha, ${customerName}! 🔥🔥🔥`;
    subEl.textContent = "Good Afternoon! Welcome to ISC Data-Hub";
  } else {
    titleEl.textContent = `Mema wo adwo, ${customerName}! 🌙`;
    subEl.textContent = "Good Evening! Welcome to ISC Data-Hub";
  }
}

function setCustomerName() {
  const current = localStorage.getItem("datahub_username") || "";
  const name = prompt("Enter your name to personalize your ISC Data-Hub dashboard:", current);
  if (name && name.trim() !== "") {
    localStorage.setItem("datahub_username", name.trim());
    updateAutomaticGreeting();
  }
}

function selectNetwork(network) {
  const packages = bundleData[network];
  if (!packages) return;

  let menuText = `Select ${network} Data Bundle:\n`;
  packages.forEach((pkg, index) => {
    menuText += `${index + 1}. ${pkg.size} - ${pkg.price}\n`;
  });

  const choice = prompt(menuText + "\nEnter option number (e.g., 1):");
  const selectedIndex = parseInt(choice, 10) - 1;

  if (isNaN(selectedIndex) || !packages[selectedIndex]) {
    return;
  }

  const chosenPkg = packages[selectedIndex];
  const recipientNumber = prompt(`Enter the ${network} phone number to receive ${chosenPkg.size}:`);

  if (!recipientNumber || recipientNumber.trim() === "") {
    alert("Order cancelled. Phone number is required.");
    return;
  }

  const ownerWhatsApp = "23355698143";
  const message =
    `Hello ISC Data-Hub! I want to buy a data bundle:%0A` +
    `• Network: ${network}%0A` +
    `• Package: ${chosenPkg.size} (${chosenPkg.price})%0A` +
    `• Recipient Number: ${recipientNumber.trim()}`;

  window.open(`https://wa.me{ownerWhatsApp}?text=${message}`, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const accountBadge = document.querySelector('.circle-badge[title="Account"]');
  if (accountBadge) {
    accountBadge.style.cursor = "pointer";
    accountBadge.addEventListener("click", setCustomerName);
  }

  updateAutomaticGreeting();
});
