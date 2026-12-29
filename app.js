(function(){
  var C = window.CONFIG || {};
  var $ = function(id){ return document.getElementById(id); };
  var name = C.girlfriendName || "Manifa";
  var yearLabel = C.yearLabel || "2027";

  /* ---------- Config-driven text & photo ---------- */
  if (C.heroPhoto) $("heroPhoto").src = C.heroPhoto;
  $("heroCaption").textContent = C.heroCaption || "";
  $("wishYear").textContent = yearLabel;
  $("yearLabel").textContent = yearLabel;
  if (C.loveLetterTitle) $("loveLetterTitle").textContent = C.loveLetterTitle;
  if (C.signature) $("loveSignature").textContent = C.signature;
  if (C.fireworksButton) $("fireworksBtn").textContent = C.fireworksButton;
  if (C.celebrateButton) $("celebrateBtn").textContent = C.celebrateButton;
  (C.loveLetter || []).forEach(function(para){
    var p = document.createElement("p"); p.textContent = para; $("loveLetterBody").appendChild(p);
  });

  /* ---------- Typed heading ---------- */
  var full = (C.headingPrefix || "Happy New Year, ") + name + "!";
  if (yearLabel) full += " " + yearLabel;
  var typedEl = $("typedText"); typedEl.setAttribute("aria-label", full);
  (function tick(){ var i = 0; (function step(){ typedEl.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(step, 80); })(); })();

  /* ---------- Countdown to 1 Jan 2027 (Asia/Dhaka) ---------- */
  var target = new Date(C.targetDate || "2027-01-01T00:00:00+06:00").getTime();
  var celebratedShown = false;
  function pad(n){ return String(n).padStart(2, "0"); }
  function updateCountdown(){
    var diff = target - Date.now();
    if (diff <= 0) {
      $("cdDays").textContent = "00"; $("cdHours").textContent = "00"; $("cdMins").textContent = "00"; $("cdSecs").textContent = "00";
      $("countdownStatus").textContent = "Happy New Year, " + name + "! " + yearLabel + " is here!";
      $("countdown").classList.add("hidden");
      if (!celebratedShown) { celebratedShown = true; $("celebrated").classList.remove("hidden"); celebrate(); }
      return;
    }
    var s = Math.floor(diff / 1000);
    $("cdSecs").textContent = pad(s % 60);
    $("cdMins").textContent = pad(Math.floor(s / 60) % 60);
    $("cdHours").textContent = pad(Math.floor(s / 3600) % 24);
    $("cdDays").textContent = pad(Math.floor(s / 86400));
    $("countdownStatus").textContent = "Counting down to 1 January " + yearLabel + " (midnight, Dhaka time)...";
  }
  updateCountdown(); setInterval(updateCountdown, 1000);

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

  /* ---------- Wishes cards ---------- */
  var grid = $("wishesGrid");
  (C.wishes || []).forEach(function(text){
    var b = document.createElement("button"); b.type = "button"; b.className = "wish-card";
    var star = document.createElement("span"); star.className = "star"; star.textContent = "✨";
    b.appendChild(star); b.appendChild(document.createTextNode(text));
    b.setAttribute("aria-label", "Keep this wish: " + text);
    b.addEventListener("click", function(){ b.classList.toggle("kept"); star.textContent = b.classList.contains("kept") ? "💖" : "✨"; });
    grid.appendChild(b);
  });

  /* ---------- Buttons & taps ---------- */
  $("fireworksBtn").addEventListener("click", function(){ fireworksShow(5); });
  $("celebrateBtn").addEventListener("click", function(){ launchConfetti(); });
  $("makeWishBtn").addEventListener("click", function(){
    $("wishMessage").textContent = "Your wish for " + yearLabel + " is on its way, my love ♥";
    celebrate();
  });
  $("finaleBtn").addEventListener("click", celebrate);
  document.addEventListener("click", function(e){
    if (e.target.closest("button, a")) return;
    launchFirework(e.clientX, Math.max(e.clientY, 70));
  });

  /* ---------- Gentle welcome fireworks ---------- */
  setTimeout(function(){ fireworksShow(3); }, 700);
})();
