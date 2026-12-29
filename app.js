(function(){
  var C = window.CONFIG || {};
  var $ = function(id){ return document.getElementById(id); };
  var name = C.girlfriendName || "Manifa";
  var yearLabel = C.yearLabel || "2027";
  var photos = C.photos || [];

  /* ---------- Config-driven text ---------- */
  if (C.unlockLabel) $("unlockLabel").textContent = C.unlockLabel;
  $("yearLabel").textContent = yearLabel;
  if (C.letterTitle) $("letterTitle").textContent = C.letterTitle;
  if (C.letterIntro) $("letterIntro").textContent = C.letterIntro;
  if (C.letterText) $("letterText").textContent = C.letterText;
  if (C.signature) $("loveSignature").textContent = C.signature;

  /* ---------- Unlock time (2027-01-01 00:00 Asia/Dhaka) ---------- */
  var target = new Date(C.targetDate || "2027-01-01T00:00:00+06:00").getTime();
  var preview = false;
  try { preview = !!(C.previewEnabled && /[?&]preview=1(?:&|$)/.test(window.location.search)); } catch(e) {}
  if (preview) target = Date.now() - 1000; // owner-only ?preview=1 test link

  var unlocked = false;
  function pad(n){ return String(n).padStart(2, "0"); }
  function updateCountdown(){
    var diff = target - Date.now();
    if (diff <= 0) { unlock(); return; }
    var s = Math.floor(diff / 1000);
    $("cdSecs").textContent = pad(s % 60);
    $("cdMins").textContent = pad(Math.floor(s / 60) % 60);
    $("cdHours").textContent = pad(Math.floor(s / 3600) % 24);
    $("cdDays").textContent = pad(Math.floor(s / 86400));
    $("countdownStatus").textContent = "Counting down to midnight — " + pad(Math.floor(s / 86400)) + "d " + pad(Math.floor(s / 3600) % 24) + "h " + pad(Math.floor(s / 60) % 60) + "m " + pad(s % 60) + "s to go...";
  }

  function unlock(){
    if (unlocked) return; unlocked = true;
    $("lockedSection").classList.add("hidden");
    $("unlockedSection").classList.remove("hidden");
    $("letterSection").classList.remove("hidden");
    window.scrollTo(0, 0);
    startTyping();
    celebrate();
    setTimeout(function(){ fireworksShow(4); }, 1800);
  }

  /* ---------- Typed heading (starts at unlock) ---------- */
  var typingStarted = false;
  function startTyping(){
    if (typingStarted) return; typingStarted = true;
    var full = "Happy New Year, " + name + "! " + yearLabel;
    var typedEl = $("typedText"); typedEl.setAttribute("aria-label", full);
    var i = 0;
    (function step(){ typedEl.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(step, 70); })();
  }

  /* ---------- Photo tap-through (one by one) ---------- */
  var idx = 0;
  var dotsWrap = $("slideDots");
  photos.forEach(function(){ var d = document.createElement("span"); d.className = "dot"; dotsWrap.appendChild(d); });
  photos.forEach(function(p){ var im = new Image(); im.src = p.src; }); // preload
  function showPhoto(n){
    if (!photos.length) return;
    idx = Math.max(0, Math.min(n, photos.length - 1));
    var p = photos[idx];
    var img = $("slidePhoto");
    img.src = p.src;
    img.alt = "A beautiful photo of Manifa";
    $("slideCaption").textContent = p.caption || "";
    $("slideCounter").textContent = (idx + 1) + " / " + photos.length;
    Array.prototype.forEach.call(dotsWrap.children, function(d, i){ d.classList.toggle("on", i === idx); });
    $("prevPhotoBtn").style.visibility = idx === 0 ? "hidden" : "visible";
    $("nextPhotoBtn").textContent = idx === photos.length - 1 ? "Read my letter ↓" : "Next photo →";
    var wrap = $("photoTap");
    wrap.classList.remove("float-in"); void wrap.offsetWidth; wrap.classList.add("float-in");
  }
  function nextPhoto(){
    if (idx < photos.length - 1) showPhoto(idx + 1);
    else { var l = $("letterSection"); if (l) l.scrollIntoView({ behavior: "smooth" }); }
  }
  $("nextPhotoBtn").addEventListener("click", function(e){ e.stopPropagation(); nextPhoto(); });
  $("prevPhotoBtn").addEventListener("click", function(e){ e.stopPropagation(); showPhoto(idx - 1); });
  $("photoTap").addEventListener("click", function(e){ e.stopPropagation(); nextPhoto(); });
  showPhoto(0);

  /* ---------- Petals ---------- */
  function spawnPetals(){
    var wrap = $("petals");
    for (var i = 0; i < 22; i++) {
      var p = document.createElement("span"); p.className = "petal";
      var size = 10 + Math.random() * 14;
      p.style.left = (Math.random() * 100) + "vw";
      p.style.width = size + "px"; p.style.height = (size * 1.35) + "px";
      p.style.animationDuration = (7 + Math.random() * 7) + "s";
      p.style.animationDelay = (Math.random() * 6) + "s";
      p.style.opacity = (0.45 + Math.random() * 0.5);
      wrap.appendChild(p);
      (function(el){ setTimeout(function(){ el.remove(); }, 16000); })(p);
    }
  }
  spawnPetals(); setInterval(spawnPetals, 12000);

  /* ---------- Fireworks ---------- */
  var fwCanvas = $("fireworksCanvas"), fwCtx = fwCanvas.getContext("2d");
  var fireworks = [], sparks = [], fwRunning = false;
  function resizeFw(){ fwCanvas.width = window.innerWidth; fwCanvas.height = window.innerHeight; }
  resizeFw(); window.addEventListener("resize", resizeFw);
  var fwColors = ["#ff6fa5","#c084fc","#ffd166","#f9a8d4","#a855f7","#ffffff","#67e8f9"];
  function launchFirework(x, y){
    var cx = (typeof x === "number") ? x : Math.random() * fwCanvas.width;
    var cy = (typeof y === "number") ? y : (80 + Math.random() * fwCanvas.height * 0.35);
    fireworks.push({ x: cx, y: fwCanvas.height + 10, tx: cx, ty: cy, speed: 9 + Math.random() * 4 });
    if (!fwRunning) runFireworks();
  }
  function burst(x, y){
    var color = fwColors[Math.floor(Math.random() * fwColors.length)];
    for (var i = 0; i < 70; i++) {
      var a = Math.random() * Math.PI * 2, v = 1 + Math.random() * 4.5;
      sparks.push({ x:x, y:y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, life:1, decay:0.008+Math.random()*0.012, color:color, size:1.5+Math.random()*2 });
    }
  }
  function runFireworks(){
    fwRunning = true;
    (function frame(){
      fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height);
      fireworks = fireworks.filter(function(f){
        f.y -= f.speed;
        fwCtx.beginPath(); fwCtx.arc(f.x, f.y, 3, 0, Math.PI*2); fwCtx.fillStyle = "#ffd166"; fwCtx.fill();
        if (f.y <= f.ty) { burst(f.tx, f.ty); return false; }
        return true;
      });
      sparks = sparks.filter(function(s){
        s.x += s.vx; s.y += s.vy; s.vy += 0.045; s.vx *= 0.99; s.life -= s.decay;
        if (s.life <= 0) return false;
        fwCtx.globalAlpha = Math.max(s.life, 0);
        fwCtx.beginPath(); fwCtx.arc(s.x, s.y, s.size, 0, Math.PI*2); fwCtx.fillStyle = s.color; fwCtx.fill();
        fwCtx.globalAlpha = 1;
        return true;
      });
      if (fireworks.length || sparks.length) requestAnimationFrame(frame);
      else { fwRunning = false; fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height); }
    })();
  }
  function fireworksShow(n){
    for (var i = 0; i < (n || 5); i++) {
      (function(delay){ setTimeout(function(){ launchFirework(); }, delay); })(i * 350);
    }
  }

  /* ---------- Confetti ---------- */
  var confettiRunning = false;
  function launchConfetti(){
    if (confettiRunning) return; confettiRunning = true;
    var canvas = $("confettiCanvas"), ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    var colors = ["#ff6fa5","#c084fc","#ffd166","#f9a8d4","#a855f7","#ffffff"];
    var pieces = [];
    for (var i = 0; i < 180; i++) pieces.push({ x:Math.random()*canvas.width, y:-20-Math.random()*canvas.height*0.4, w:6+Math.random()*8, h:8+Math.random()*10, vy:2+Math.random()*3.2, vx:-1.5+Math.random()*3, rot:Math.random()*Math.PI, vr:-0.08+Math.random()*0.16, color:colors[i%colors.length] });
    var start = Date.now();
    (function frame(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pieces.forEach(function(pc){
        pc.x += pc.vx; pc.y += pc.vy; pc.rot += pc.vr;
        ctx.save(); ctx.translate(pc.x, pc.y); ctx.rotate(pc.rot); ctx.fillStyle = pc.color; ctx.fillRect(-pc.w/2, -pc.h/2, pc.w, pc.h); ctx.restore();
      });
      if (Date.now() - start < 4200) requestAnimationFrame(frame);
      else { ctx.clearRect(0,0,canvas.width,canvas.height); confettiRunning = false; }
    })();
  }
  function celebrate(){ fireworksShow(6); launchConfetti(); }

  /* ---------- Buttons & taps (fireworks only after unlock) ---------- */
  $("fireworksBtn").addEventListener("click", function(e){ e.stopPropagation(); fireworksShow(5); });
  $("celebrateBtn").addEventListener("click", function(e){ e.stopPropagation(); launchConfetti(); });
  $("finaleBtn").addEventListener("click", function(e){ e.stopPropagation(); celebrate(); });
  document.addEventListener("click", function(e){
    if (!unlocked) return;
    if (e.target.closest("button, a")) return;
    launchFirework(e.clientX, Math.max(e.clientY, 70));
  });

  /* ---------- Countdown tick: locked -> auto-unlock at midnight ---------- */
  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
