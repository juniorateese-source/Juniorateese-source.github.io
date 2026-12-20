// ==========================================
// DATA-HUB FRONTEND SCRIPT (script.js)
// Owner: ATEESE ISAAC JUNIOR
// ==========================================

// 1. SAMPLE BUNDLE PACKAGES (You can edit prices anytime)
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

// 2. AUTOMATIC TIME-BASED GREETING
function updateAutomaticGreeting() {
  const now = new Date();
  const hour = now.getHours();
  const titleEl = document.getElementById("autoGreeting");
  const subEl = document.getElementById("autoSubGreeting");
  const customerName = (localStorage.getItem("datahub_username") || "VALUED CUSTOMER").toUpperCase();

  if (!titleEl || !subEl) return;

  if (hour >= 5 && hour < 12) {
    titleEl.textContent = `MAAKYE, ${customerName}! ☀️`;
    subEl.textContent = "Good Morning! Welcome to Data-Hub";
  } else if (hour >= 12 && hour < 17) {
    titleEl.textContent = `MEMA WO AHA, ${customerName}! 🔥`;
    subEl.textContent = "Good Afternoon! Welcome to Data-Hub";
  } else {
    titleEl.textContent = `MEMA WO ADWO, ${customerName}! 🌙`;
    subEl.textContent = "Good Evening! Welcome to Data-Hub";
  }
}

// 3. SET CUSTOMER NAME (Optional personalization)
function setCustomerName() {
  const current = localStorage.getItem("datahub_username") || "";
  const name = prompt("Enter your name to personalize your Data-Hub dashboard:", current);
  if (name && name.trim() !== "") {
    localStorage.setItem("datahub_username", name.trim());
    updateAutomaticGreeting();
  }
}

// 4. NETWORK SELECTION & WHATSAPP ORDER FLOW
function selectNetwork(network) {
  const packages = bundleData[network];
  if (!packages) return;

  // Build simple menu prompt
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

  // Send order details to Owner's WhatsApp (23355698143)
  const ownerWhatsApp = "23355698143";
  const message =
    `Hello Data-Hub! I want to buy a data bundle:%0A` +
    `• Network: ${network}%0A` +
    `• Package: ${chosenPkg.size} (${chosenPkg.price})%0A` +
    `• Recipient Number: ${recipientNumber.trim()}`;

  window.open(`https://wa.me{ownerWhatsApp}?text=${message}`, "_blank");
}

// 5. INITIALIZE ON PAGE LOAD
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Make profile icon clickable to set customer name
  const accountBadge = document.querySelector('.circle-badge[title="Account"]');
  if (accountBadge) {
    accountBadge.style.cursor = "pointer";
    accountBadge.addEventListener("click", setCustomerName);
  }

  updateAutomaticGreeting();
});
