const DATA_KEY = "fitplan-data-v1";
const SESSION_KEY = "fitplan-session-v1";
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const exercises = [
  { id: "squat", name: "Bodyweight squat", level: "Beginner", group: "Strength", description: "A lower-body movement using your own body weight.", steps: ["Stand with feet about shoulder-width apart.", "Bend at the hips and knees as if sitting back into a chair.", "Keep your chest comfortable and knees tracking in the direction of your toes.", "Press through your feet to return to standing."] },
  { id: "pushup", name: "Incline push-up", level: "Beginner", group: "Strength", description: "A push-up variation performed against a stable raised surface.", steps: ["Place hands on a secure bench or wall, slightly wider than your shoulders.", "Step back so your body forms a straight line.", "Bend your elbows and bring your chest towards the surface.", "Press through your hands to return to the start."] },
  { id: "lunge", name: "Reverse lunge", level: "Beginner", group: "Strength", description: "A controlled single-leg movement for balance and lower-body strength.", steps: ["Stand tall with feet hip-width apart.", "Step one foot back and lower only as far as comfortable.", "Keep your front knee aligned with your foot.", "Push through the front foot and return; repeat on the other side."] },
  { id: "plank", name: "Forearm plank", level: "Intermediate", group: "Core", description: "A static exercise that challenges trunk stability.", steps: ["Rest on your forearms and toes, with elbows below shoulders.", "Keep your body in a comfortable straight line.", "Breathe steadily and avoid holding your breath.", "Stop when you can no longer keep a steady position."] },
  { id: "bridge", name: "Glute bridge", level: "Beginner", group: "Strength", description: "A floor-based hip extension movement.", steps: ["Lie on your back with knees bent and feet flat.", "Gently brace your middle and press through both feet.", "Lift your hips to a comfortable height without arching your back.", "Lower with control."] },
  { id: "jacks", name: "Step jack", level: "Beginner", group: "Cardio", description: "A lower-impact alternative to a jumping jack.", steps: ["Stand tall with arms by your sides.", "Step one foot out while raising your arms comfortably.", "Step back to the middle and lower your arms.", "Alternate sides at a steady pace."] },
  { id: "deadbug", name: "Dead bug", level: "Beginner", group: "Core", description: "A controlled floor exercise coordinating opposite arm and leg movement.", steps: ["Lie on your back with arms pointing up and knees bent.", "Keep your back in a comfortable neutral position.", "Slowly lower one arm and the opposite leg only as far as controlled.", "Return and alternate sides."] },
  { id: "calfraise", name: "Standing calf raise", level: "Beginner", group: "Strength", description: "A standing movement raising and lowering the heels.", steps: ["Stand near a stable support for balance if needed.", "Rise onto the balls of both feet.", "Pause briefly at a comfortable height.", "Lower your heels slowly."] },
  { id: "mountain", name: "Slow mountain climber", level: "Intermediate", group: "Cardio", description: "A controlled alternating knee drive from a high plank position.", steps: ["Begin in a high plank with hands below shoulders.", "Bring one knee towards your chest without rounding sharply.", "Return that foot and change sides.", "Move slowly enough to maintain control."] },
  { id: "wallsit", name: "Wall sit", level: "Beginner", group: "Strength", description: "A static lower-body hold against a wall.", steps: ["Stand with your back against a clear wall.", "Walk your feet forward and slide down to a comfortable position.", "Keep your knees aligned over your feet and breathe normally.", "Press through your feet to stand back up."] },
  { id: "bird-dog", name: "Bird dog", level: "Beginner", group: "Core", description: "A floor-based balance and trunk-control exercise.", steps: ["Start on hands and knees with hands below shoulders.", "Extend one arm and the opposite leg only as far as you can control.", "Keep your trunk steady and hips facing the floor.", "Return and alternate sides."] },
  { id: "hinge", name: "Hip hinge practice", level: "Beginner", group: "Mobility", description: "A movement pattern practising bending at the hips.", steps: ["Stand with feet hip-width apart and knees soft.", "Push your hips backwards while keeping your spine comfortable.", "Stop when you feel a gentle stretch at the back of your legs.", "Press your hips forward to stand tall."] }
];
let db = loadData();
let authMode = "login";
let reminderTimers = new Map();

function loadData() {
  try { return Object.assign({ account: null, profile: {}, plans: [], logs: [], goal: 3, reminders: [] }, JSON.parse(localStorage.getItem(DATA_KEY) || "{}")); }
  catch { return { account: null, profile: {}, plans: [], logs: [], goal: 3, reminders: [] }; }
}
function saveData() { localStorage.setItem(DATA_KEY, JSON.stringify(db)); }
function byId(id) { return document.getElementById(id); }
function esc(value) { return String(value ?? "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
function localDate(date) { const d = date || new Date(); return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-"); }
function displayInputDate(value) { const [year, month, day] = value.split("-"); return day + "/" + month + "/" + year; }
function parseInputDate(value) { const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((value || "").trim()); if (!match) return ""; const day = Number(match[1]), month = Number(match[2]), year = Number(match[3]); const check = new Date(Date.UTC(year, month - 1, day)); if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return ""; return year + "-" + match[2] + "-" + match[1]; }
const pickerMonths = {};
function renderDatePicker(inputId) {
  const picker = byId(inputId + "-picker");
  const selected = parseInputDate(byId(inputId).value);
  const current = pickerMonths[inputId] || (selected ? new Date(selected + "T12:00:00") : new Date());
  const month = new Date(current.getFullYear(), current.getMonth(), 1);
  pickerMonths[inputId] = month;
  const year = month.getFullYear(), monthIndex = month.getMonth();
  const monthName = month.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const firstOffset = (month.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const weekdayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let content = '<div class="date-picker-heading"><button type="button" data-calendar-prev="' + inputId + '" aria-label="Previous month">‹</button><strong>' + monthName + '</strong><button type="button" data-calendar-next="' + inputId + '" aria-label="Next month">›</button></div>';
  content += '<div class="calendar-grid calendar-weekdays">' + weekdayNames.map(day => '<span>' + day + '</span>').join("") + '</div><div class="calendar-grid calendar-days">';
  for (let cell = 0; cell < 42; cell++) {
    const dayNumber = cell - firstOffset + 1;
    if (dayNumber < 1 || dayNumber > daysInMonth) { content += '<span class="calendar-empty"></span>'; continue; }
    const iso = year + "-" + String(monthIndex + 1).padStart(2, "0") + "-" + String(dayNumber).padStart(2, "0");
    const active = iso === selected ? " is-selected" : "";
    content += '<button type="button" class="calendar-day' + active + '" data-calendar-date="' + iso + '" aria-label="' + dayNumber + ' ' + monthName + '" aria-pressed="' + (iso === selected) + '">' + dayNumber + '</button>';
  }
  picker.innerHTML = content + '</div>';
  picker.hidden = false;
  const toggle = document.querySelector('[data-date-picker="' + inputId + '"]');
  if (toggle) toggle.setAttribute("aria-expanded", "true");
}
function renderTimeOptions() {
  byId("reminder-time-hour").innerHTML = Array.from({length: 24}, (_, hour) => { const value = String(hour).padStart(2, "0"); return '<option value="' + value + '">' + value + '</option>'; }).join("");
  byId("reminder-time-minute").innerHTML = Array.from({length: 60}, (_, minute) => { const value = String(minute).padStart(2, "0"); return '<option value="' + value + '">' + value + '</option>'; }).join("");
}
document.addEventListener("click", event => {
  const toggle = event.target.closest("[data-date-picker]");
  if (toggle) { const id = toggle.dataset.datePicker; const picker = byId(id + "-picker"); if (picker.hidden) renderDatePicker(id); else { picker.hidden = true; toggle.setAttribute("aria-expanded", "false"); } return; }
  const previous = event.target.closest("[data-calendar-prev]");
  if (previous) { const id = previous.dataset.calendarPrev; const current = pickerMonths[id] || new Date(); pickerMonths[id] = new Date(current.getFullYear(), current.getMonth() - 1, 1); renderDatePicker(id); return; }
  const next = event.target.closest("[data-calendar-next]");
  if (next) { const id = next.dataset.calendarNext; const current = pickerMonths[id] || new Date(); pickerMonths[id] = new Date(current.getFullYear(), current.getMonth() + 1, 1); renderDatePicker(id); return; }
  const day = event.target.closest("[data-calendar-date]");
  if (day) { const picker = day.closest(".date-picker"); const id = picker.id.replace("-picker", ""); byId(id).value = displayInputDate(day.dataset.calendarDate); picker.hidden = true; const toggle = document.querySelector('[data-date-picker="' + id + '"]'); if (toggle) toggle.setAttribute("aria-expanded", "false"); byId(id).dispatchEvent(new Event("change", {bubbles:true})); return; }
  if (!event.target.closest(".date-picker")) { document.querySelectorAll(".date-picker").forEach(picker => { picker.hidden = true; }); document.querySelectorAll("[data-date-picker]").forEach(button => button.setAttribute("aria-expanded", "false")); }
});
function formatDate(value) { if (!value) return ""; return new Date(value + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); }
function mondayStart(date) { const d = new Date(date); d.setHours(0,0,0,0); d.setDate(d.getDate() - ((d.getDay()+6)%7)); return d; }
function currentWeekLogs() { const start = localDate(mondayStart(new Date())); const today = localDate(); return db.logs.filter(log => log.date >= start && log.date <= today); }
function planName(planId) { const plan = db.plans.find(item => item.id === planId); return plan ? plan.exerciseName + " · " + plan.day : "Independent workout"; }
function exerciseName(id) { const item = exercises.find(ex => ex.id === id); return item ? item.name : "Exercise"; }
function setStatus(id, text, kind) { const node = byId(id); if (node) { node.textContent = text; node.className = "form-status" + (kind ? " " + kind : ""); } }
function getCurrentUser() { return sessionStorage.getItem(SESSION_KEY) === "active" && db.account ? db.account.username : ""; }
function showApp() {
  if (!db.account || !getCurrentUser()) return;
  byId("auth-section").hidden = true; byId("app-section").hidden = false; byId("account-actions").hidden = false;
  byId("welcome-name").textContent = db.profile.name || db.account.username;
  fillProfile(); renderAll();
}
function showAuth() { byId("auth-section").hidden = false; byId("app-section").hidden = true; byId("account-actions").hidden = true; }
function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";
  byId("auth-name-wrap").hidden = !registering; byId("auth-name").hidden = !registering; byId("auth-name").required = registering;
  byId("auth-submit").textContent = registering ? "Create account" : "Log in";
  byId("show-login").classList.toggle("active", !registering); byId("show-register").classList.toggle("active", registering);
  byId("auth-password").autocomplete = registering ? "new-password" : "current-password";
  setStatus("auth-status", "");
}
function bytesToBase64(bytes) { return btoa(String.fromCharCode.apply(null, Array.from(bytes))); }
function base64ToBytes(text) { return Uint8Array.from(atob(text), c => c.charCodeAt(0)); }
async function passwordDigest(password, salt) {
  if (!window.crypto || !crypto.subtle) throw new Error("Secure browser cryptography is unavailable. Open the HTTPS PWA.");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt, iterations: 120000, hash: "SHA-256" }, key, 256);
  return bytesToBase64(new Uint8Array(bits));
}
async function handleAuth(event) {
  event.preventDefault(); const username = byId("auth-username").value.trim().toLowerCase(); const password = byId("auth-password").value;
  try {
    if (authMode === "register") {
      if (db.account) throw new Error("This device already has a demo account. Log in or delete its local data first.");
      const salt = crypto.getRandomValues(new Uint8Array(16));
      db.account = { username: username, salt: bytesToBase64(salt), digest: await passwordDigest(password, salt) };
      db.profile = { name: byId("auth-name").value.trim(), age: "", height: "", weight: "", goal: "", fitnessLevel: "Beginner" };
      db.plans = []; db.logs = []; db.goal = 3; db.reminders = []; saveData();
    } else {
      if (!db.account || db.account.username !== username) throw new Error("No matching local account was found on this device.");
      const digest = await passwordDigest(password, base64ToBytes(db.account.salt));
      if (digest !== db.account.digest) throw new Error("The password does not match this local account.");
    }
    sessionStorage.setItem(SESSION_KEY, "active"); byId("auth-password").value = ""; showApp();
  } catch (error) { setStatus("auth-status", error.message, "error"); }
}
function fillProfile() {
  byId("profile-name").value = db.profile.name || ""; byId("profile-age").value = db.profile.age || "";
  byId("profile-height").value = db.profile.height || ""; byId("profile-weight").value = db.profile.weight || "";
  byId("profile-goal").value = db.profile.goal || ""; byId("profile-level").value = db.profile.fitnessLevel || "Beginner"; byId("goal-target").value = String(db.goal || 3);
}
function switchView(name) {
  document.querySelectorAll(".app-view").forEach(view => { view.hidden = view.id !== "view-" + name; });
  document.querySelectorAll(".nav-button").forEach(button => button.classList.toggle("active", button.dataset.view === name));
  if (name === "dashboard") drawChart();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderExerciseOptions() {
  byId("plan-exercise").innerHTML = exercises.map(ex => "<option value=\"" + esc(ex.id) + "\">" + esc(ex.name) + "</option>").join("");
  byId("log-plan").innerHTML = "<option value=\"\">Choose a planned session (optional)</option>" + db.plans.map(p => "<option value=\"" + esc(p.id) + "\">" + esc(p.day + " · " + p.exerciseName) + "</option>").join("");
  byId("log-exercise").innerHTML = "<option value=\"\">Choose an exercise</option>" + exercises.map(ex => "<option value=\"" + esc(ex.id) + "\">" + esc(ex.name) + "</option>").join("");
}
function renderPlans() {
  const ordered = db.plans.slice().sort((a,b) => weekdays.indexOf(a.day)-weekdays.indexOf(b.day) || a.time.localeCompare(b.time));
  byId("plan-total").textContent = ordered.length + (ordered.length === 1 ? " session" : " sessions");
  byId("planned-count").textContent = String(ordered.length);
  byId("plan-list").innerHTML = ordered.length ? ordered.map(p => "<article class=\"list-item\"><div><strong>" + esc(p.day) + " · " + esc(p.time || "Any time") + "</strong><p>" + esc(p.exerciseName) + " · " + esc(p.duration) + " min · " + esc(p.sets) + " × " + esc(p.reps) + " reps</p></div><div class=\"item-actions\"><button class=\"text-button\" data-action=\"edit-plan\" data-id=\"" + esc(p.id) + "\" type=\"button\">Edit</button><button class=\"text-button danger-text\" data-action=\"delete-plan\" data-id=\"" + esc(p.id) + "\" type=\"button\">Delete</button></div></article>").join("") : "<p class=\"empty-state\">No sessions yet. Add the first one using the form.</p>";
  const today = weekdays[(new Date().getDay()+6)%7]; const next = ordered.find(p => weekdays.indexOf(p.day) >= weekdays.indexOf(today)) || ordered[0];
  byId("next-workout").innerHTML = next ? "<div class=\"next-card\"><span class=\"pill\">" + esc(next.day) + " · " + esc(next.time || "Any time") + "</span><h3>" + esc(next.exerciseName) + "</h3><p>" + esc(next.duration) + " minutes · " + esc(next.sets) + " sets of " + esc(next.reps) + " reps</p></div>" : "Add a session to your weekly plan to see it here.";
  renderExerciseOptions();
}
function renderLibrary(filter) {
  const q = (filter || "").trim().toLowerCase(); const matches = exercises.filter(ex => [ex.name,ex.group,ex.level,ex.description].join(" ").toLowerCase().includes(q));
  byId("exercise-total").textContent = matches.length + " exercises";
  byId("exercise-list").innerHTML = matches.length ? matches.map(ex => "<article class=\"exercise-card\"><div class=\"exercise-art\" aria-hidden=\"true\"><span>" + esc(ex.name.split(" ").map(part => part[0]).join("").slice(0,2)) + "</span></div><div class=\"exercise-meta\"><span class=\"pill\">" + esc(ex.group) + "</span><span class=\"difficulty\">" + esc(ex.level) + "</span></div><h2>" + esc(ex.name) + "</h2><p>" + esc(ex.description) + "</p><details><summary>View instructions</summary><ol>" + ex.steps.map(step => "<li>" + esc(step) + "</li>").join("") + "</ol></details></article>").join("") : "<p class=\"empty-state\">No exercises match that search. Try another word.</p>";
}
function renderLogs() {
  const logs = db.logs.slice().sort((a,b) => b.date.localeCompare(a.date));
  byId("log-total").textContent = String(logs.length) + " logged";
  byId("log-list").innerHTML = logs.length ? logs.map(log => '<article class="list-item"><div><strong>' + esc(formatDate(log.date)) + " · " + esc(log.title) + "</strong><p>" + esc(log.duration) + " min" + (log.sets && log.reps ? " · " + esc(log.sets) + " × " + esc(log.reps) + " reps" : "") + (log.load !== "" && log.load != null ? " · " + esc(log.load) + " kg" : "") + (log.notes ? " · " + esc(log.notes) : "") + '</p></div><div class="item-actions"><button class="text-button" data-action="edit-log" data-id="' + esc(log.id) + '" type="button">Edit</button><button class="text-button danger-text" data-action="delete-log" data-id="' + esc(log.id) + '" type="button">Delete</button></div></article>').join("") : '<p class="empty-state">Your completed sessions will appear here.</p>';
}function drawChart() {
  const canvas = byId("progress-chart"); if (!canvas) return; const rect = canvas.getBoundingClientRect(); if (!rect.width) return;
  const ratio = window.devicePixelRatio || 1; canvas.width = rect.width*ratio; canvas.height = 180*ratio; const ctx = canvas.getContext("2d"); if (!ctx) return; ctx.scale(ratio,ratio);
  const days = []; const counts = []; const today = new Date();
  for (let i=6;i>=0;i--) { const day = new Date(today); day.setDate(today.getDate()-i); const key = localDate(day); days.push(day.toLocaleDateString("en-GB",{weekday:"short"})); counts.push(db.logs.filter(log => log.date === key).length); }
  const max = Math.max(3, ...counts); const left=24, top=12, chartHeight=125, chartWidth=rect.width-44, slot=chartWidth/7, barWidth=Math.min(28,slot*0.55);
  ctx.clearRect(0,0,rect.width,180); ctx.font="12px system-ui"; ctx.textAlign="center";
  for (let i=0;i<7;i++) { const x=left+slot*i+slot/2; const h=counts[i] ? counts[i]/max*chartHeight : 3; ctx.fillStyle=counts[i] ? "#2e806c" : "#e5ece8"; ctx.beginPath(); if(typeof ctx.roundRect === "function") ctx.roundRect(x-barWidth/2,top+chartHeight-h,barWidth,h,6); else ctx.rect(x-barWidth/2,top+chartHeight-h,barWidth,h); ctx.fill(); ctx.fillStyle="#687771"; ctx.fillText(days[i],x,164); if(counts[i]) {ctx.fillStyle="#183b32";ctx.fillText(String(counts[i]),x,top+chartHeight-h-7);} }
  byId("chart-caption").textContent = counts.reduce((sum,n)=>sum+n,0) ? "Completed sessions in the last seven days." : "No sessions logged in the last seven days yet.";
}
function renderReminders() {
  db.reminders = db.reminders.filter(r => !r.cancelled);
  byId("reminder-list").innerHTML = db.reminders.length ? db.reminders.slice().sort((a,b)=>a.when.localeCompare(b.when)).map(r => "<article class=\"list-item\"><div><strong>" + esc(new Date(r.when).toLocaleString()) + "</strong><p>" + esc(r.message) + (r.fired ? " · sent while app was open" : new Date(r.when)<new Date() ? " · time passed while app was closed" : "") + "</p></div>" + (r.fired || new Date(r.when)<new Date() ? "" : "<button class=\"text-button danger-text\" data-action=\"cancel-reminder\" data-id=\""+esc(r.id)+"\" type=\"button\">Cancel</button>") + "</article>").join("") : "<p class=\"empty-state\">No reminders scheduled.</p>";
}
function renderGoal() {
  const completed = currentWeekLogs().length;
  const target = Math.max(1, Math.min(14, Number(db.goal) || 3));
  const percent = Math.min(100, Math.round((completed / target) * 100));
  byId("goal-count").textContent = completed + " / " + target;
  byId("goal-foot").textContent = completed >= target ? "Weekly target reached" : (target - completed) + " more session" + (target - completed === 1 ? "" : "s") + " to reach your goal";
  byId("goal-progress").innerHTML = '<div class="progress-track" role="progressbar" aria-label="Weekly workout goal progress" aria-valuemin="0" aria-valuemax="' + target + '" aria-valuenow="' + Math.min(completed, target) + '"><span style="width:' + percent + '%"></span></div><p>' + completed + ' of ' + target + ' workouts completed this week</p>';
}
function renderDashboard() {
  byId("today-label").textContent = new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
  byId("weekly-count").textContent = String(currentWeekLogs().length); renderGoal(); drawChart(); renderInsights(); renderRecommendations();
}
function renderInsights() {
  const now=new Date();const weekStart=mondayStart(now);const previousStart=new Date(weekStart);previousStart.setDate(previousStart.getDate()-7);
  const previousCount=db.logs.filter(log=>{const date=new Date(log.date+"T12:00:00");return date>=previousStart&&date<weekStart;}).length;
  const recentStart=new Date(now);recentStart.setDate(recentStart.getDate()-27);const firstDay=localDate(recentStart);const today=localDate(now);
  const recentLogs=db.logs.filter(log=>log.date>=firstDay&&log.date<=today);
  const totalMinutes=recentLogs.reduce((sum,log)=>sum+(Number(log.duration)||0),0);const groups={};
  recentLogs.forEach(log=>{const ex=exercises.find(item=>item.id===log.exerciseId);if(ex)groups[ex.group]=(groups[ex.group]||0)+1;});
  const topGroup=Object.entries(groups).sort((a,b)=>b[1]-a[1])[0];const delta=currentWeekLogs().length-previousCount;
  byId("insight-summary").innerHTML="<div class=\"insight-metric\"><strong>"+recentLogs.length+"</strong><span>sessions in 28 days</span></div><div class=\"insight-metric\"><strong>"+totalMinutes+"</strong><span>training minutes</span></div><div class=\"insight-metric\"><strong>"+(topGroup?esc(topGroup[0]):"—")+"</strong><span>most logged focus</span></div>";
  byId("insight-note").textContent=recentLogs.length?(delta>0?"You logged "+delta+" more session(s) this week than last week.":delta<0?"You logged "+Math.abs(delta)+" fewer session(s) this week than last week.":"Your weekly session count matches last week.")+" These summaries describe your log history, not your health.":"Log a few sessions to see comparisons and training patterns here.";
}
function recommendationFocus(){const goal=(db.profile.goal||"").toLowerCase();if(/cardio|endurance|stamina|fitness|weight|跑|耐力|心肺/.test(goal))return "Cardio";if(/core|腹|核心/.test(goal))return "Core";if(/mobil|flex|stretch|mobility|灵活|柔韧/.test(goal))return "Mobility";if(/strength|muscle|build|力量|肌肉/.test(goal))return "Strength";return "Strength";}
function renderRecommendations(){const level=db.profile.fitnessLevel||"Beginner";const focus=recommendationFocus();const cutoff=new Date();cutoff.setDate(cutoff.getDate()-14);const fromDay=localDate(cutoff);const today=localDate();const recent=new Set(db.logs.filter(log=>log.date>=fromDay&&log.date<=today).map(log=>log.exerciseId));const ranked=exercises.map(ex=>({ex,score:(ex.level===level?3:ex.level==="Beginner"?1:0)+(ex.group===focus?3:0)+(recent.has(ex.id)?-2:1)})).sort((a,b)=>b.score-a.score);
  byId("recommendation-note").textContent="Based on your stated goal, fitness level and exercise variety from the last 14 days. These transparent rules are not medical advice or machine learning.";
  byId("recommendation-list").innerHTML=ranked.slice(0,3).map(({ex})=>"<article class=\"recommendation-card\"><div><span class=\"pill\">"+esc(ex.group)+"</span><h3>"+esc(ex.name)+"</h3><p>"+esc(ex.level)+" · "+esc(ex.description)+"</p><small>Suggested to match your "+esc(focus.toLowerCase())+" focus and add variety.</small></div><button class=\"button button-secondary\" type=\"button\" data-action=\"add-recommended-plan\" data-id=\""+esc(ex.id)+"\">Add to plan</button></article>").join("");}
function renderAll() { renderPlans(); renderLibrary(byId("exercise-search").value); renderLogs(); renderReminders(); renderDashboard(); }
function resetPlanForm() { byId("plan-form").reset(); byId("plan-id").value=""; byId("plan-form-title").textContent="Add a session"; byId("cancel-plan-edit").hidden=true; }
function handlePlanSubmit(event) {
  event.preventDefault();
  const id = byId("plan-id").value; const day = byId("plan-day").value; const exercise = exercises.find(item => item.id === byId("plan-exercise").value);
  const sets = Number(byId("plan-sets").value); const reps = Number(byId("plan-reps").value); const duration = Number(byId("plan-duration").value);
  if (!day || !exercise || !Number.isInteger(sets) || sets < 1 || sets > 20 || !Number.isInteger(reps) || reps < 1 || reps > 100 || !Number.isInteger(duration) || duration < 1 || duration > 300) { setStatus("plan-status", "Choose a day and exercise; use 1–20 sets, 1–100 repetitions and 1–300 minutes.", "error"); return; }
  const item = {id:id || crypto.randomUUID(), day:day, exerciseId:exercise.id, exerciseName:exercise.name, sets:sets, reps:reps, duration:duration, time:byId("plan-time").value || "18:00"};
  db.plans = db.plans.filter(p => p.id !== item.id); db.plans.push(item); saveData(); resetPlanForm(); setStatus("plan-status", "Session saved to your weekly plan.", "success"); renderAll();
}function editPlan(id) { const p=db.plans.find(item=>item.id===id);if(!p)return;byId("plan-id").value=p.id;byId("plan-day").value=p.day;byId("plan-exercise").value=p.exerciseId;byId("plan-sets").value=p.sets;byId("plan-reps").value=p.reps;byId("plan-duration").value=p.duration;byId("plan-time").value=p.time;byId("plan-form-title").textContent="Edit session";byId("cancel-plan-edit").hidden=false;byId("plan-form").scrollIntoView({behavior:"smooth",block:"start"}); }
function handleLogSubmit(event) {
  event.preventDefault();
  const id = byId("log-id").value;
  const plan = db.plans.find(p => p.id === byId("log-plan").value);
  const exercise = exercises.find(ex => ex.id === byId("log-exercise").value) || (plan ? exercises.find(ex => ex.id === plan.exerciseId) : null);
  const setsRaw = byId("log-sets").value;
  const repsRaw = byId("log-reps").value;
  const loadRaw = byId("log-load").value;
  const duration = Number(byId("log-duration").value);
  const date = parseInputDate(byId("log-date").value);
  if (!date || !exercise || !Number.isFinite(duration) || duration < 1 || duration > 500) { setStatus("log-status", "Enter a valid date as DD/MM/YYYY, choose an exercise and use a duration from 1 to 500 minutes.", "error"); return; }
  if ((setsRaw && (!Number.isInteger(Number(setsRaw)) || Number(setsRaw) < 1 || Number(setsRaw) > 20)) || (repsRaw && (!Number.isInteger(Number(repsRaw)) || Number(repsRaw) < 1 || Number(repsRaw) > 100)) || (loadRaw && (!Number.isFinite(Number(loadRaw)) || Number(loadRaw) < 0 || Number(loadRaw) > 500))) { setStatus("log-status", "Check sets, repetitions and load values.", "error"); return; }
  const log = { id: id || crypto.randomUUID(), date: date, title: exercise.name, exerciseId: exercise.id, planId: plan ? plan.id : "", sets: setsRaw ? Number(setsRaw) : (plan ? plan.sets : ""), reps: repsRaw ? Number(repsRaw) : (plan ? plan.reps : ""), load: loadRaw ? Number(loadRaw) : "", duration: duration, notes: byId("log-notes").value.trim() };
  if (id) db.logs = db.logs.map(existing => existing.id === id ? log : existing); else db.logs.push(log);
  saveData(); resetLogForm(); setStatus("log-status", id ? "Workout record corrected on this device." : "Workout recorded on this device.", "success"); renderAll();
}function resetLogForm() {
  byId("log-form").reset(); byId("log-id").value = ""; byId("log-date").value = displayInputDate(localDate()); byId("log-submit").textContent = "Save workout"; byId("cancel-log-edit").hidden = true;
}
function editLog(id) {
  const log = db.logs.find(item => item.id === id); if (!log) return;
  byId("log-id").value = log.id; byId("log-date").value = displayInputDate(log.date); byId("log-plan").value = log.planId || ""; byId("log-exercise").value = log.exerciseId || ""; byId("log-sets").value = log.sets || ""; byId("log-reps").value = log.reps || ""; byId("log-load").value = log.load ?? ""; byId("log-duration").value = log.duration; byId("log-notes").value = log.notes || "";
  byId("log-submit").textContent = "Update workout"; byId("cancel-log-edit").hidden = false; switchView("log"); byId("log-form").scrollIntoView({behavior:"smooth",block:"start"});
}
function handleProfileSubmit(event) {event.preventDefault();db.profile={name:byId("profile-name").value.trim(),age:byId("profile-age").value,height:byId("profile-height").value,weight:byId("profile-weight").value,goal:byId("profile-goal").value.trim(),fitnessLevel:byId("profile-level").value};saveData();byId("welcome-name").textContent=db.profile.name;setStatus("profile-status","Profile updated on this device.","success");renderDashboard();}
function handleGoalSubmit(event) {event.preventDefault();db.goal=Number(byId("goal-target").value);saveData();setStatus("goal-status","Weekly goal saved.","success");renderAll();}
function scheduleLocalReminder(reminder) {
  const wait=new Date(reminder.when).getTime()-Date.now();if(wait<=0||wait>2147480000)return;
  if(reminderTimers.has(reminder.id))clearTimeout(reminderTimers.get(reminder.id));
  const timer=setTimeout(async function(){const current=db.reminders.find(r=>r.id===reminder.id);if(!current||current.cancelled)return;current.fired=true;saveData();const message=current.message;setStatus("reminder-status","Reminder due: "+message,"success");if("Notification" in window&&Notification.permission==="granted"){try{if("serviceWorker" in navigator){const reg=await navigator.serviceWorker.ready;await reg.showNotification("FitPlan workout reminder",{body:message,icon:"./icon-192.png",badge:"./icon-192.png",tag:"fitplan-"+current.id});}else new Notification("FitPlan workout reminder",{body:message});}catch(error){setStatus("reminder-status","Reminder due, but the browser could not display a notification: "+error.message,"error");}}renderReminders();renderDashboard();},wait);
  reminderTimers.set(reminder.id,timer);
}
function handleReminderSubmit(event) {event.preventDefault();const date=parseInputDate(byId("reminder-date").value);const time=byId("reminder-time-hour").value+":"+byId("reminder-time-minute").value;const when=date&&/^([01]\d|2[0-3]):[0-5]\d$/.test(time)?new Date(date+"T"+time):new Date(NaN);if(!Number.isFinite(when.getTime())||when<=new Date()){setStatus("reminder-status","Enter a valid future date as DD/MM/YYYY and time as HH:MM.","error");return;}const reminder={id:crypto.randomUUID(),when:when.toISOString(),message:byId("reminder-message").value.trim(),fired:false};db.reminders.push(reminder);saveData();scheduleLocalReminder(reminder);byId("reminder-form").reset();byId("reminder-message").value="Time for your planned workout!";setInitialDates();setStatus("reminder-status","Reminder saved. It can fire while this app is open; background delivery needs Web Push.","success");renderReminders();}
function restoreReminderTimers(){db.reminders.forEach(reminder=>{if(!reminder.fired&&!reminder.cancelled&&new Date(reminder.when)>new Date())scheduleLocalReminder(reminder);});}
function handleActions(event) {const button=event.target.closest("[data-action]");if(!button)return;const id=button.dataset.id;switch(button.dataset.action){case "edit-plan":editPlan(id);break;case "delete-plan":if(confirm("Delete this planned session? Existing workout records will remain.")){db.plans=db.plans.filter(p=>p.id!==id);saveData();renderAll();}break;case "edit-log":editLog(id);break;case "delete-log":if(confirm("Delete this workout record?")){db.logs=db.logs.filter(log=>log.id!==id);saveData();renderAll();}break;case "cancel-reminder":if(confirm("Cancel this reminder?")){const timer=reminderTimers.get(id);if(timer)clearTimeout(timer);db.reminders=db.reminders.filter(r=>r.id!==id);saveData();renderReminders();}break;}}function setInitialDates(){byId("log-date").value=displayInputDate(localDate());const future=new Date(Date.now()+3600000);future.setMinutes(0,0,0);future.setHours(future.getHours()+1);byId("reminder-date").value=displayInputDate(localDate(future));byId("reminder-time-hour").value=String(future.getHours()).padStart(2,"0");byId("reminder-time-minute").value=String(future.getMinutes()).padStart(2,"0");}

byId("show-login").addEventListener("click",()=>setAuthMode("login"));
byId("show-register").addEventListener("click",()=>setAuthMode("register"));
byId("auth-form").addEventListener("submit",handleAuth);
byId("logout-button").addEventListener("click",()=>{sessionStorage.removeItem(SESSION_KEY);showAuth();});
document.querySelectorAll(".nav-button").forEach(button=>button.addEventListener("click",()=>switchView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>switchView(button.dataset.go)));
byId("plan-form").addEventListener("submit",handlePlanSubmit);byId("cancel-plan-edit").addEventListener("click",resetPlanForm);
byId("exercise-search").addEventListener("input",event=>renderLibrary(event.target.value));
byId("log-form").addEventListener("submit",handleLogSubmit);byId("cancel-log-edit").addEventListener("click",resetLogForm);byId("log-plan").addEventListener("change",()=>{const plan=db.plans.find(p=>p.id===byId("log-plan").value);if(plan){byId("log-exercise").value=plan.exerciseId;byId("log-sets").value=plan.sets;byId("log-reps").value=plan.reps;}});byId("profile-form").addEventListener("submit",handleProfileSubmit);byId("goal-form").addEventListener("submit",handleGoalSubmit);byId("reminder-form").addEventListener("submit",handleReminderSubmit);
document.addEventListener("click",event=>{const button=event.target.closest("[data-action=add-recommended-plan]");if(!button)return;const ex=exercises.find(item=>item.id===button.dataset.id);if(!ex)return;const occupied=new Set(db.plans.map(plan=>plan.day));const day=weekdays.find(item=>!occupied.has(item))||weekdays[(new Date().getDay()+6)%7];db.plans.push({id:crypto.randomUUID(),day,exerciseId:ex.id,exerciseName:ex.name,sets:3,reps:10,duration:30,time:"18:00"});saveData();renderAll();switchView("plan");setStatus("plan-status",ex.name+" was added to "+day+". You can edit this session.","success");});document.addEventListener("click",handleActions);window.addEventListener("resize",drawChart);
byId("reset-data").addEventListener("click",()=>{if(confirm("Delete all local FitPlan demo data from this browser? This cannot be undone.")){for(const timer of reminderTimers.values())clearTimeout(timer);localStorage.removeItem(DATA_KEY);sessionStorage.removeItem(SESSION_KEY);db={account:null,profile:{},plans:[],logs:[],goal:3,reminders:[]};showAuth();setAuthMode("login");setStatus("auth-status","Local demo data deleted.","success");}});
byId("permission-button").addEventListener("click",async()=>{if(!("Notification" in window)){setStatus("reminder-status","Notifications are not supported in this browser. Try the installed Home Screen app on iPhone.","error");return;}try{const permission=await Notification.requestPermission();setStatus("reminder-status","Notification permission: "+permission+". A permission prompt alone does not confirm reminder delivery.",permission==="granted"?"success":"error");}catch(error){setStatus("reminder-status","Could not request notification permission: "+error.message,"error");}});
function getServerBase(){const raw=byId("server-url").value.trim();if(!raw)throw new Error("Enter your HTTPS push server URL first.");const url=new URL(raw);if(url.protocol!=="https:")throw new Error("The push server must use HTTPS.");return url.href.replace(/\/$/,"");}
async function readJson(response){const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||"Request failed with status "+response.status);return payload;}
function decodeVapidKey(value){const padded=value.replace(/-/g,"+").replace(/_/g,"/");const raw=atob(padded+"=".repeat((4-padded.length%4)%4));return Uint8Array.from(raw,c=>c.charCodeAt(0));}
byId("subscribe-button").addEventListener("click",async()=>{setStatus("push-status","Connecting to the test server…");try{if(!("serviceWorker" in navigator)||!("PushManager" in window))throw new Error("Web Push is unavailable here. Open the installed iPhone Home Screen app.");if(Notification.permission!=="granted"){const permission=await Notification.requestPermission();if(permission!=="granted")throw new Error("Notification permission was not granted.");}const base=getServerBase();const keyData=await readJson(await fetch(base+"/api/vapid-public-key"));const registration=await navigator.serviceWorker.ready;let subscription=await registration.pushManager.getSubscription();if(!subscription)subscription=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:decodeVapidKey(keyData.publicKey)});const saved=await readJson(await fetch(base+"/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(subscription)}));setStatus("push-status","Device subscribed. Server has "+saved.subscriptionCount+" test subscription(s).", "success");}catch(error){setStatus("push-status","Subscription failed: "+error.message,"error");}});
byId("send-test-button").addEventListener("click",async()=>{setStatus("push-status","Sending a test push…");try{const base=getServerBase();const token=byId("test-token").value;if(!token)throw new Error("Enter the private test token configured on your push server.");const result=await readJson(await fetch(base+"/api/send-test",{method:"POST",headers:{Authorization:"Bearer "+token}}));setStatus("push-status","Server accepted the push for "+result.sent+" device(s). Check iPhone Notification Centre.","success");}catch(error){setStatus("push-status","Push failed: "+error.message,"error");}});
renderExerciseOptions();renderLibrary("");renderTimeOptions();setInitialDates();restoreReminderTimers();
if("serviceWorker" in navigator){navigator.serviceWorker.register("./service-worker.js",{scope:"./"}).catch(error=>console.error("Service worker registration failed",error));}
if(getCurrentUser())showApp();else showAuth();
