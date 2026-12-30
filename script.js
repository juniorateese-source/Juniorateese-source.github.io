// SAMPLE PRICES in GH₵: change these to your real ones. [size, price]
const PRICES = {
  MTN:     [["1GB",6],["2GB",12],["5GB",27],["10GB",50]],
  AirtelTigo: [["1GB",5],["5GB",23],["10GB",44]],
  Telecel: [["5GB",25],["10GB",47],["20GB",90]]
};
const $ = id => document.getElementById(id);
let net = "MTN", pick = null, user = null;
const orders = [];
let gb = 0, sum = 0;
const h = new Date().getHours();
$("greet").textContent = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
const wa = t => window.open("https://wa.me/233550698143?text=" + encodeURIComponent(t), "_blank");

function render(){
  $("bundles").innerHTML = PRICES[net].map((b,i) =>
    `<div class="bundle"><span class="size">${b[0]}</span><span>GH₵ ${b[1]}</span><button class="primary" data-buy="${i}">Buy</button></div>`).join("");
  $("list").innerHTML = orders.length ? orders.map(o => `<p>${o}</p>`).join("") : "<p>No orders yet. Pick a bundle on the home page.</p>";
  stats();
}
function stats(){
  $("sCount").textContent = orders.length;
  $("sGB").textContent = gb + " GB";
  $("sSum").textContent = "GH₵ " + sum;
  $("recent").innerHTML = $("list").innerHTML;
}
function show(page){
  document.querySelectorAll("main section").forEach(s => s.hidden = s.id !== page);
  $("menu").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded","false");
}
document.addEventListener("click", e => {
  const t = e.target.closest("button"); if(!t) return;
  if(t.id === "deposit") wa("Hello Isc Data-Hub, I want to deposit money.");
  if(t.id === "checker") wa("Hello Isc Data-Hub, I want to buy a result checker.");
  if(t.id === "menuBtn") t.setAttribute("aria-expanded", $("menu").classList.toggle("open"));
  if(t.dataset.page) show(t.dataset.page);
  if(t.dataset.net){
    net = t.dataset.net;
    document.body.className = net.toLowerCase();
    document.querySelectorAll("[data-net]").forEach(b => b.setAttribute("aria-pressed", b === t));
    render();
  }
  if(t.dataset.buy){
    pick = PRICES[net][t.dataset.buy];
    $("buyTitle").textContent = `${net} ${pick[0]} for GH₵ ${pick[1]}`;
    $("phone").value = $("myPhone").value.replace(/\s/g,"");
    $("err").textContent = "";
    $("buy").showModal();
  }
  if(t.hasAttribute("data-close")) t.closest("dialog").close();
  if(t.id === "auth"){
    show("home");
    if(user){ user = null; orders.length = 0; gb = 0; sum = 0; $("myPhone").value = ""; t.textContent = "Log in"; $("hello").textContent = "You've logged out. Pick a bundle to continue."; render(); }
    else $("login").showModal();
  }
  if(t.id === "doLogin" && $("name").value.trim()){
    user = $("name").value.trim();
    $("hello").textContent = `Welcome, ${user}.`;
    $("auth").textContent = "Log out";
    $("login").close();
  }
  if(t.id === "send"){
    const phone = $("phone").value.replace(/\s/g,"");
    if(!/^0\d{9}$/.test(phone)){ $("err").textContent = "Enter a 10-digit number starting with 0."; return; }
    const text = `Hello Isc Data-Hub, I want ${net} ${pick[0]} (GH₵ ${pick[1]}) for ${phone}.` + (user ? ` Name: ${user}` : "");
    window.open(`https://wa.me/233550698143?text=${encodeURIComponent(text)}`, "_blank");
    gb += parseInt(pick[0]); sum += pick[1];
    orders.unshift(`${net} ${pick[0]} for ${phone}, GH₵ ${pick[1]} (opened in WhatsApp)`);
    $("buy").close(); render();
  }
});
$("theme").onchange = e => document.documentElement.dataset.theme = e.target.value;
render();
