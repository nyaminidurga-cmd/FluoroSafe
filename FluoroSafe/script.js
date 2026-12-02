const configured = SUPABASE_URL && !SUPABASE_URL.startsWith("YOUR");
const db = configured ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const $ = id => document.getElementById(id);

let signupMode = false;
let lastResult = null;

/* ---------- AUTH ---------- */
function toggleAuth(e){
  e.preventDefault();
  signupMode = !signupMode;
  $("authBtn").textContent = signupMode ? "Sign Up" : "Login";
  $("authText").textContent = signupMode ? "Already have an account?" : "New here?";
  $("authToggle").textContent = signupMode ? "Login" : "Create account";
  $("authMsg").textContent = "";
}

async function submitAuth(){
  const email = $("email").value.trim(), password = $("password").value;
  const msg = $("authMsg"); msg.style.color = "";
  if(!db){ msg.textContent = "Add your Supabase URL and key in config.js first."; return; }
  if(!email || password.length < 6){ msg.textContent = "Enter a valid email and a password of 6+ characters."; return; }
  const { data, error } = signupMode
    ? await db.auth.signUp({ email, password })
    : await db.auth.signInWithPassword({ email, password });
  if(error){ msg.textContent = error.message; return; }
  if(signupMode && !data.session){
    msg.style.color = "#2f9e44";
    msg.textContent = "Account created. Check your email to confirm, then log in.";
    return;
  }
  showApp(data.session.user);
}

async function logout(){ await db.auth.signOut(); showAuth(); }

function showApp(user){
  $("authView").hidden = true; $("appView").hidden = false;
  $("userEmail").textContent = user.email;
  page("home");
}
function showAuth(){
  $("appView").hidden = true; $("authView").hidden = false;
  $("password").value = ""; lastResult = null;
}

/* ---------- NAVIGATION ---------- */
function page(name){
  document.querySelectorAll(".box").forEach(x => x.classList.remove("active"));
  $(name).classList.add("active");
  document.querySelectorAll(".sidebar [data-page]").forEach(b => b.classList.toggle("on", b.dataset.page === name));
  if(name === "history") loadHistory();
}

/* ---------- ANALYSIS ---------- */
function assess(f, ph){
  let r;
  if(f < 0.5) r = {risk:"Low", status:"Safe (low fluoride)", cls:"safe", pos:8,
    msg:"Fluoride is below the optimal range. The water is safe, but very low fluoride may slightly raise the risk of tooth decay.",
    diseases:["No fluorosis risk","Slightly higher tooth-decay risk if fluoride stays very low"],
    precautions:["Water is fine to drink","Maintain good dental hygiene","Use fluoride toothpaste","Re-test every 6 months"]};
  else if(f <= 1.0) r = {risk:"Low", status:"Safe", cls:"safe", pos:28,
    msg:"Fluoride is within the ideal range for drinking water.",
    diseases:["No significant health risk at this level"],
    precautions:["Water is safe to drink","Re-test every 6 months","Keep your storage tank clean"]};
  else if(f <= 1.5) r = {risk:"Medium", status:"Use Filter", cls:"warn", pos:50,
    msg:"Fluoride is close to the WHO limit of 1.5 mg/L. Long-term use may be a concern, especially for children.",
    diseases:["🦷 Mild dental fluorosis (spots on teeth) with long-term use","Higher risk for children under 8"],
    precautions:["Use a RO or activated-alumina filter for drinking water","Avoid using this water for infant formula","Test again in 1–2 months","Include calcium-rich food in the diet"]};
  else if(f <= 3.0) r = {risk:"High", status:"Not Safe", cls:"bad", pos:75,
    msg:"Fluoride is above the WHO limit of 1.5 mg/L. This water is not safe for regular drinking.",
    diseases:["🦷 Dental fluorosis (staining, pitting of teeth)","🦴 Early skeletal fluorosis (joint pain and stiffness)","🤢 Stomach and digestive problems"],
    precautions:["Do not drink without treatment","Use a RO filter or switch to a safe water source","Give extra calcium, vitamin C and vitamin D","Consult a doctor if you have joint pain or tooth discoloration"]};
  else r = {risk:"Severe", status:"Not Safe (Severe)", cls:"severe", pos:94,
    msg:"Fluoride is dangerously high. Stop drinking and cooking with this water.",
    diseases:["🦴 Skeletal fluorosis (bone deformity, restricted movement)","🦷 Severe dental fluorosis","🩺 Kidney problems","🤢 Chronic stomach issues","Possible nerve and muscle weakness"],
    precautions:["Stop using this water for drinking and cooking immediately","Switch to a safe source or a certified defluoridation plant","Seek medical advice, especially for children and pregnant women","Report the source to local water authorities"]};

  if(ph < 6.5) r.phNote = "Acidic (ideal 6.5–8.5)";
  else if(ph > 8.5) r.phNote = "Alkaline (ideal 6.5–8.5)";
  else r.phNote = "Normal";
  if(r.phNote !== "Normal") r.precautions.push("pH is outside 6.5–8.5. Consider pH correction or treatment");
  return r;
}

async function checkWater(){
  const loc = $("location").value.trim();
  const ph = parseFloat($("ph").value), f = parseFloat($("fluoride").value);
  const err = $("formMsg");
  if(!loc){ err.textContent = "Please enter the location."; return; }
  if(isNaN(ph) || ph < 0 || ph > 14){ err.textContent = "Enter a pH between 0 and 14."; return; }
  if(isNaN(f) || f < 0){ err.textContent = "Enter a valid fluoride level (0 or more)."; return; }
  err.textContent = "";

  const r = assess(f, ph);
  lastResult = {loc, ph, f, ...r};
  renderResult(lastResult);
  page("result");

  $("saveMsg").textContent = "Saving…";
  const { error } = await db.from("water_tests").insert({
    location: loc, ph, fluoride: f, risk: r.risk, status: r.status });
  $("saveMsg").textContent = error ? "Could not save: " + error.message : "✔ Saved to your history.";
}

function renderResult(r){
  $("noResult").hidden = true; $("resultBody").hidden = false;
  $("banner").className = "banner " + r.cls;
  $("banner").textContent = r.status;
  $("rLoc").textContent = r.loc;
  $("rF").textContent = r.f;
  $("rPh").textContent = r.ph;
  $("rPhNote").textContent = r.phNote;
  $("rRisk").textContent = r.risk;
  $("rMsg").textContent = r.msg;
  $("marker").style.left = r.pos + "%";
  const fill = (id, items) => {
    const ul = $(id); ul.innerHTML = "";
    items.forEach(t => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
  };
  fill("rDiseases", r.diseases);
  fill("rPrecautions", r.precautions);
}

/* ---------- HISTORY ---------- */
const CLS = {"Low":"#2f9e44","Medium":"#f08c00","High":"#e03131","Severe":"#8b1a1a"};

async function loadHistory(){
  const msg = $("histMsg"), table = $("histTable");
  msg.textContent = "Loading…"; table.hidden = true;
  const { data, error } = await db.from("water_tests").select("*").order("created_at", {ascending:false}).limit(50);
  if(error){ msg.textContent = "Could not load history: " + error.message; return; }
  if(!data.length){ msg.textContent = "No tests yet."; return; }
  msg.textContent = "";
  const tbody = table.querySelector("tbody"); tbody.innerHTML = "";
  data.forEach(row => {
    const tr = document.createElement("tr");
    const cells = [new Date(row.created_at).toLocaleString(), row.location, row.ph, row.fluoride + " mg/L"];
    cells.forEach(c => { const td = document.createElement("td"); td.textContent = c; tr.appendChild(td); });
    const td = document.createElement("td"), pill = document.createElement("span");
    pill.className = "pill"; pill.textContent = row.status; pill.style.background = CLS[row.risk] || "#888";
    td.appendChild(pill); tr.appendChild(td); tbody.appendChild(tr);
  });
  table.hidden = false;
}

/* ---------- START ---------- */
(async function init(){
  if(!db) return;
  const { data } = await db.auth.getSession();
  if(data.session) showApp(data.session.user);
})();
