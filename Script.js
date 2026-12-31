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
const wa = t => window.open("https://wa.me/233550698143?text=" + encodeURIComponent(t), "_blank","noopener,noreferrer");

// WEEKLY LEADERBOARD: add ["First name", total GB] and clear the list every Monday.
const LEADERS = [];
// Network logos: upload mtn.png, airteltigo.png and telecel.png next to index.html.
const badge = n => `<span class="net n-${n}">${n === "AirtelTigo" ? "AT" : n === "Telecel" ? "T" : n}<img src="${n.toLowerCase()}.png" alt=""></span>`;
document.addEventListener("error", e => { if(e.target.matches(".net img")) e.target.remove(); }, true);
document.querySelectorAll("[data-net]").forEach(b => b.insertAdjacentHTML("afterbegin", badge(b.dataset.net)));

function board(){
  const box = $("ranks"); box.textContent = "";
  if(!LEADERS.length) box.textContent = "No buyers listed yet this week.";
  [...LEADERS].sort((a,b) => b[1]-a[1]).slice(0,10).forEach((l,i) => {
    const row = document.createElement("div"), a = document.createElement("span"), c = document.createElement("span");
    row.className = "rank"; a.textContent = `${i+1}. ${l[0]}`; c.textContent = `${l[1]} GB`; row.append(a,c); box.append(row);
  });
  const now = new Date(), end = new Date(now);
  end.setUTCDate(now.getUTCDate() + (7 - now.getUTCDay()) % 7 + 1); end.setUTCHours(0,0,0,0);
  const m = Math.floor((end - now) / 60000);
  $("left").textContent = `${Math.floor(m/1440)}d ${Math.floor(m/60)%24}h ${m%60}m`;
}
board(); setInterval(board, 60000);

function answer(q){
  q = q.toLowerCase();
  if(/pin|password|code/.test(q)) return "Never share your PIN, password or verification code. We will not ask for it.";
  if(/price|cost|how much|bundle/.test(q)) return Object.entries(PRICES).map(([n,l]) => `${n}: ${l.map(b => `${b[0]} GH₵${b[1]}`).join(", ")}`).join(". ");
  if(/deliver|receiv|not (come|got)|delay/.test(q)) return "If your data has not arrived, tap the WhatsApp button below and send us the number and bundle.";
  if(/order|buy|pay|momo/.test(q)) return "Pick your network, tap Buy, enter the receiving number and confirm the order.";
  if(/leader|reward|challenge/.test(q)) return "Open Leaderboard in the menu to see this week's top buyers.";
  if(/contact|phone|number|where|location/.test(q)) return "Call 0550698143. We are in the Ashanti Region, Ghana.";
  return "I can't answer that one. Tap the WhatsApp button below to ask a person.";
}
function say(text, me){
  const p = document.createElement("p"); p.textContent = text; if(me) p.className = "me";
  $("log").append(p); $("log").scrollTop = $("log").scrollHeight;
}
function ask(){
  const q = $("q").value.trim(); if(!q) return;
  say(q, true); say(answer(q)); $("q").value = "";
}
$("q").addEventListener("keydown", e => { if(e.key === "Enter") ask(); });

function render(){
  $("bundles").innerHTML = PRICES[net].map((b,i) =>
    `<div class="bundle">${badge(net)}<span class="size">${b[0]}</span><span>GH₵ ${b[1]}</span><button class="primary" data-buy="${i}">Buy</button></div>`).join("");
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
  if(t.id === "chatOpen") $("chat").showModal();
  if(t.id === "ask") ask();
  if(t.id === "human") wa("Hello Isc Data-Hub, I need help." + ($("q").value.trim() ? " " + $("q").value.trim() : ""));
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
    window.open(`https://wa.me/233550698143?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    gb += parseInt(pick[0]); sum += pick[1];
    orders.unshift(`${net} ${pick[0]} for ${phone}, GH₵ ${pick[1]} (opened in WhatsApp)`);
    $("buy").close(); render();
  }
});
$("theme").onchange = e => document.documentElement.dataset.theme = e.target.value;
render();
