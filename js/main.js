(function () {
  "use strict";

  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && matchMedia("(pointer: fine)").matches;
  var hasIO = "IntersectionObserver" in window;

  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------------------------------------------------------------- *
   *  hero name boot-in (per-character)
   * ---------------------------------------------------------------- */
  function heroName() {
    var name = $(".hero__name");
    if (!name || reduced) return;
    var chars = name.textContent.trim().split("");
    name.setAttribute("aria-label", "ak4cse — Ankush, computer science student");
    name.textContent = "";
    chars.forEach(function (c, i) {
      var s = document.createElement("span");
      s.className = "char";
      s.setAttribute("aria-hidden", "true");
      if (c === " ") s.innerHTML = "&nbsp;";
      else s.textContent = c;
      s.style.transitionDelay = (40 + i * 35) + "ms";
      name.appendChild(s);
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        name.parentNode.classList.add("js-on");
      });
    });
  }

  /* ---------------------------------------------------------------- *
   *  crosshair diagnostics (hero)
   * ---------------------------------------------------------------- */
  function crosshair() {
    var hero = $(".hero");
    var xhair = $("#crosshair");
    var lineX = $(".xhair__x", xhair);
    var lineY = $(".xhair__y", xhair);
    var tag = $(".xhair__tag", xhair);
    var coord = $("[data-coord]");
    if (!hero || !xhair || reduced || !finePointer) return;

    var ticking = false;
    var seen = false;

    function setOn(on) {
      var o = on ? "1" : "0";
      lineX.style.opacity = o;
      lineY.style.opacity = o;
      tag.style.opacity = o;
    }

    function render(x, y) {
      var r = hero.getBoundingClientRect();
      var nx = (x - r.left) / r.width;
      var ny = (y - r.top) / r.height;
      lineY.style.transform = "translateX(" + (x - r.left) + "px)";
      lineX.style.transform = "translateY(" + (y - r.top) + "px)";

      var tagTx = Math.min(Math.max(x - r.left - 26, 6), r.width - 120);
      var tagTy = Math.min(Math.max(y - r.top + 16, 6), r.height - 30);
      tag.style.transform = "translate(" + tagTx + "px," + tagTy + "px)";
      tag.textContent = "TARGET " + nx.toFixed(3) + " / " + ny.toFixed(3);

      if (coord) coord.innerHTML = "X&nbsp;" + nx.toFixed(3) + " / Y&nbsp;" + ny.toFixed(3);
    }

    hero.addEventListener("mousemove", function (e) {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        if (!seen) {
          seen = true;
          setOn(true);
        }
        render(e.clientX, e.clientY);
        ticking = false;
      });
    });

    hero.addEventListener("mouseleave", function () {
      seen = false;
      setOn(false);
      if (coord) coord.innerHTML = "X&nbsp;\u2014\u2014 / Y&nbsp;\u2014\u2014";
      tag.textContent = "";
      lineX.style.transform = "translateY(-100%)";
      lineY.style.transform = "translateX(-100%)";
    });
  }

  /* ---------------------------------------------------------------- *
   *  scroll progress bar
   * ---------------------------------------------------------------- */
  function progress() {
    var bar = $(".progress");
    if (!bar) return;
    var ticking = false;
    function set() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    }
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        set();
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener("resize", set);
    var buildList = $("#build-list");
    if (buildList) {
      buildList.addEventListener("toggle", function () {
        set();
        setTimeout(set, 430);
      }, true);
    }
    set();
  }

  /* ---------------------------------------------------------------- *
   *  reveal on scroll
   * ---------------------------------------------------------------- */
  function reveals() {
    $$(".rv-stack").forEach(function (stack) {
      Array.prototype.slice.call(stack.children).forEach(function (el, i) {
        el.classList.add("rv");
        el.style.transitionDelay = Math.min(i * 20, 120) + "ms";
      });
    });

    var items = $$(".rv");
    if (!hasIO || reduced) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 80px 0px" });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- *
   *  build log (synced with projects.md)
   * ---------------------------------------------------------------- */
  var builds = [
    {
      id: "B-001",
      name: "SYNCWAVE",
      tier: "flagship",
      badge: "FLAGSHIP",
      tag: "WINDOWS MULTI-DEVICE AUDIO SYNC",
      status: "V1.1 PUBLISHED",
      open: true,
      links: [
        { label: "GITHUB REPO ↗", url: "https://github.com/ak4cse/SyncWave" }
      ],
      build: "A Windows desktop application that routes system audio to multiple playback devices while keeping their output synchronized. Combines a native C++20 audio engine with a WebView2 desktop interface.",
      problem: "Different audio devices have different latency characteristics and clock timing. Simply duplicating audio streams doesn't guarantee simultaneous playback.",
      learned: [
        "C++20",
        "Windows Core Audio",
        "WASAPI",
        "Audio Loopback Capture",
        "Multi-Device Playback",
        "Delay Compensation",
        "Clock Drift Correction",
        "DSP & Resampling",
        "CMake",
        "WebView2",
        "Windows Packaging"
      ],
      stack: ["C++20", "WASAPI", "CMake", "WebView2", "Windows"]
    },
    {
      id: "B-002",
      name: "POCKETPILOT",
      tier: "flagship",
      badge: "V1.3.0 APK",
      tag: "LOCAL-FIRST ANDROID POCKET-MONEY APP",
      status: "V1.3.0 SHIPPED · SIGNED PUBLIC APK",
      open: false,
      links: [
        { label: "APP PAGE ↗", url: "https://pocketpilot.ak4cse.me/" },
        { label: "RELEASES & APK ↗", url: "https://github.com/ak4cse/PocketPilot-Releases" }
      ],
      build: "A calm, 100% local-first Android pocket-money app built for students on a fixed monthly allowance. Centers on a single daily metric — Today's Pocket (Remaining Weekly Envelope ÷ Remaining Days) — with a custom haptic numpad, home screen widget, 3:00 AM day boundary, Savings Vault, and in-app update checker.",
      problem: "Replacing anxiety-inducing red budget warnings and slow forms with a deterministic, event-sourced Room ledger (integer-paise math, pure-Kotlin :engine module tested with JUnit) iterated through daily Android 15 usage and Shake-to-Feedback. Next up: JSON backup/export and Play Store .aab packaging.",
      learned: [
        "Event-Sourced Ledger",
        "Integer-Paise Math",
        "Multi-Module (:engine / :app)",
        "Jetpack Compose & M3",
        "Room + WorkManager",
        "Android Home Widget",
        "Signed APK Distribution",
        "Shake-to-Feedback"
      ],
      stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room (SQLite)", "WorkManager", "JUnit"]
    },
    {
      id: "B-003",
      name: "SNACKING INDIA",
      tier: "flagship",
      badge: "SHIPPED",
      tag: "REAL-WORLD FOOD BRAND WEBSITE",
      status: "LIVE / DEPLOYED",
      open: false,
      links: [
        { label: "LIVE SITE ↗", url: "https://www.snackingindia.com/" }
      ],
      build: "A real-world website designed, built, and deployed for a food brand — from visual assets and responsive layout to domain configuration.",
      problem: "Shipping something beyond a classroom demo: a fast, responsive site living behind a real domain people can actually visit.",
      learned: [
        "Frontend Dev",
        "Responsive Design",
        "Visual Branding",
        "Git & GitHub",
        "Cloudflare",
        "DNS Management",
        "Domain Config",
        "SEO Basics"
      ],
      stack: ["HTML / CSS / JS", "Cloudflare", "Git", "GitHub"]
    },
    {
      id: "B-004",
      name: "FALCON",
      tier: "secondary",
      tag: "FACIAL ATTENDANCE HARDWARE COUNTER",
      status: "COMPLETED · TEAM OF 5",
      open: false,
      note: "// college team project (5 members). my role: team lead + physical hardware implementation.",
      build: "Combines facial attendance recognition with a physical hardware-based attendance counter and visual state indicator (Present, Duplicate, Unregistered).",
      problem: "Coordinating a 5-member team while integrating digital electronics — Arduino Uno, 7-segment display, and LEDs — to respond reliably to attendance events.",
      learned: [
        "Digital Electronics",
        "Arduino Programming",
        "GPIO",
        "7-Segment Displays",
        "Hardware-Software Sync",
        "Team Leadership"
      ],
      stack: ["Arduino Uno", "7-Segment", "LEDs", "Breadboard", "C / Arduino"]
    },
    {
      id: "B-005",
      name: "DIGITVISION-AI",
      tier: "secondary",
      tag: "ALPHANUMERIC RECOGNITION & CHEQUE SCANNER",
      status: "ACADEMIC MINI-PROJECT · UPDATED NOV 2026",
      open: false,
      links: [
        { label: "LIVE DEMO ↗", url: "https://digitvision.ak4cse.me/" },
        { label: "GITHUB REPO ↗", url: "https://github.com/ak4cse/DigitVision-AI" }
      ],
      build: "A deep learning handwritten alphanumeric recognition project featuring a Neural Activation Lab and an Automated Bank Cheque Scanner, evolved from an initial MNIST digit classification experiment.",
      problem: "Exploring how image classification models work internally, visualizing neural activations, and applying recognition to a practical cheque-scanning workflow.",
      learned: [
        "Image Classification",
        "Alphanumeric Recognition",
        "Neural Activation Lab",
        "Cheque Scanner Workflow",
        "ML Frontend Presentation"
      ],
      stack: ["Python", "TensorFlow", "MNIST"]
    },
    {
      id: "B-006",
      name: "OFFERSHIELD",
      tier: "secondary",
      badge: "HACKATHON",
      tag: "JOB SCAM TRIAGE & CYBERCRIME PACKAGER",
      status: "DEVSPRINT 2027 PROTOTYPE · DEPLOYED",
      open: false,
      links: [
        { label: "LIVE APP ↗", url: "https://ak4cse.me/builds/offershield" },
        { label: "GITHUB REPO ↗", url: "https://github.com/ak4cse/OfferShield" },
        { label: "DEMO VIDEO ↗", url: "https://youtu.be/cqEIXMHyyj4" }
      ],
      build: "Automated fake job and internship scam triage and India cybercrime evidence packager built by Team UnderDevelopers for DevSprint 2027 (Cybersecurity Track).",
      problem: "Helping students and freshers quickly evaluate suspicious internship/job offers without storing personal identity data (stateless architecture, 6/6 Pytest checks passing).",
      learned: [
        "Problem Framing",
        "Stateless Privacy Design",
        "Hackathon Prototyping (AI-Assisted)",
        "Testing & Deployment"
      ],
      stack: ["Python", "FastAPI", "Next.js 15", "Pytest"]
    },
    {
      id: "B-007",
      name: "WATTLOCK",
      tier: "secondary",
      badge: "HACKATHON",
      tag: "PAY-PER-USE IoT POWER NODE",
      status: "BALOON HACKATHON 2.0 · ROUND 2",
      open: false,
      links: [
        { label: "LIVE APP ↗", url: "https://wattlock-frontend-woad.vercel.app/" },
        { label: "WOKWI ESP32 ↗", url: "https://wokwi.com/projects/484204572616182785" },
        { label: "GITHUB REPO ↗", url: "https://github.com/ak4cse/wattlock" },
        { label: "DEMO VIDEO ↗", url: "https://youtu.be/t-AeOK6vhJk" }
      ],
      build: "A pay-per-use IoT power node prototype combining a user PWA, an owner dashboard, and an ESP32 hardware simulation in Wokwi.",
      problem: "Exploring how a physical power socket can be metered and controlled as a self-service utility under hackathon constraints.",
      learned: [
        "IoT Product Ideation",
        "Wokwi ESP32 Simulation",
        "Hackathon Prototyping (AI-Assisted)",
        "Vercel Deployment"
      ],
      stack: ["JavaScript", "PWA", "ESP32 (Wokwi)"]
    },
    {
      id: "B-008",
      name: "SHORTLIST",
      tier: "secondary",
      badge: "HACKATHON",
      tag: "AI HR & TALENT COPILOT",
      status: "PROTOTYPE · DEPLOYED",
      open: false,
      links: [
        { label: "LIVE DEMO ↗", url: "https://ak4cse.me/shortlist-ai-hr-copilot/" },
        { label: "GITHUB REPO ↗", url: "https://github.com/ak4cse/shortlist-ai-hr-copilot" },
        { label: "DEMO VIDEO ↗", url: "https://youtu.be/RtOQgLtb-dg" }
      ],
      build: "An AI HR and Talent Copilot prototype for evidence-backed batch resume screening, live rubric calibration, Candidate X-Ray, and JD inclusivity auditing.",
      problem: "Exploring how structured rubric calibration and evidence citations can make automated resume screening more transparent.",
      learned: [
        "Workflow Design",
        "Rubric Calibration",
        "Rapid Prototyping (AI-Assisted)"
      ],
      stack: ["React 19", "TypeScript", "Tailwind v4", "Gemini 2.5"]
    }
  ];

  function renderBuilds() {
    var list = $("#build-list");
    if (!list) return;

    var html = "";
    builds.forEach(function (b) {
      var linksHtml = "";
      if (b.links && b.links.length) {
        linksHtml = '<div class="build__links">' +
          b.links.map(function (lnk) {
            return '<a class="link-line" href="' + esc(lnk.url) + '" target="_blank" rel="noopener">' + esc(lnk.label) + "</a>";
          }).join("") +
          "</div>";
      } else if (b.note) {
        linksHtml = '<div class="build__links"><span class="build__note mono">' + esc(b.note) + "</span></div>";
      }

      var tierCls = b.tier === "flagship" ? " build--flagship" : " build--secondary";
      var badgeHtml = b.badge ? '<span class="build__badge mono">' + esc(b.badge) + "</span>" : "";

      html +=
        '<details class="build' + tierCls + '"' + (b.open ? " open" : "") + ">" +
        "<summary>" +
        '<span class="build__meta"><span class="build__id">' + esc(b.id) + badgeHtml + "</span>" +
        '<span class="build__status">STATUS: <span class="build__status-val">' + esc(b.status) + "</span></span></span>" +
        '<span class="build__head">' +
        '<span class="build__name">' + esc(b.name) + "</span>" +
        '<span class="build__tag">' + esc(b.tag) + "</span>" +
        '<span class="build__toggle" aria-hidden="true">+</span>' +
        "</span>" +
        "</summary>" +
        '<div class="build__body"><div class="build__body-in"><div class="build__grid">' +
        '<dl class="build__row"><dt>BUILD</dt><dd><p>' + esc(b.build) + "</p></dd></dl>" +
        '<dl class="build__row"><dt>PROBLEM</dt><dd><p>' + esc(b.problem) + "</p></dd></dl>" +
        '<dl class="build__row"><dt>EXPLORED</dt><dd><div class="chips">' +
        b.learned.map(function (l) { return '<span class="chip">' + esc(l) + "</span>"; }).join("") +
        "</div></dd></dl>" +
        '<dl class="build__row"><dt>STACK</dt><dd><div class="chips">' +
        b.stack.map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") +
        "</div></dd></dl>" +
        "</div>" +
        linksHtml +
        "</div></div>" +
        "</details>";
    });

    list.innerHTML =
      html +
      '<div class="build build--empty">' +
      "<h3>+ ON THE WORKBENCH</h3>" +
      '<p class="mono">// planned systems builds: a Unix shell, a memory allocator, and a simple HTTP server.</p>' +
      "</div>";
  }

  /* ---------------------------------------------------------------- *
   *  rabbit holes (synced with WhoAmI.md & roadmap.md)
   * ---------------------------------------------------------------- */
  var holes = [
    { key: "C & MODERN C++", note: "pointers, memory management, RAII, move semantics, templates, and STL internals." },
    { key: "WINDOWS & WASAPI", note: "Core Audio, loopback capture, per-device delay compensation, and clock drift (SyncWave)." },
    { key: "LINUX & POSIX", note: "system calls, processes, threads, file descriptors, and living inside the terminal." },
    { key: "OPERATING SYSTEMS", note: "scheduling, virtual memory, paging, deadlocks, synchronization, and kernels." },
    { key: "COMP. ARCHITECTURE", note: "registers, instruction sets, caches, memory hierarchy, and logic gates." },
    { key: "DSA & CP", note: "complexity analysis, graphs, DP, Codeforces contests (~850), and upsolving editorials." },
    { key: "NETWORKING", note: "OSI & TCP/IP, DNS, HTTP, sockets, and what happens when a packet leaves the NIC." },
    { key: "OPEN SOURCE", note: "reading unfamiliar codebases, reproducing bugs, writing minimal patches, and GSoC prep." }
  ];

  function renderHoles() {
    var list = $("#hole-list");
    var log = $("#hole-log");
    if (!list || !log) return;

    var els = holes.map(function (h) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hole";
      b.setAttribute("role", "listitem");
      b.setAttribute("aria-pressed", "false");
      b.textContent = h.key;
      b._hole = h;
      list.appendChild(b);
      return b;
    });

    function write(html) {
      log.innerHTML = html;
    }

    function show(hole) {
      if (!hole) {
        write(
          "<p>-- no hole selected --</p>" +
          "<p>// hover or tap a topic to inspect.</p>"
        );
        return;
      }
      write(
        "<span class='log-line'><span class='k'>[log]</span> begin_hole: " + esc(hole.key.toLowerCase()) + "</span>" +
        "<span class='log-line'>&nbsp;</span>" +
        "<span class='log-line'><span class='k'>[note]</span> " + esc(hole.note) + "</span>"
      );
    }

    function setPressed(active) {
      els.forEach(function (b) {
        b.setAttribute("aria-pressed", b === active ? "true" : "false");
      });
    }

    function selectBtn(btn) {
      if (!btn || !btn._hole) {
        show(null);
        setPressed(null);
        return;
      }
      show(btn._hole);
      setPressed(btn);
    }

    var gated = finePointer && !reduced;

    function restorePinned() {
      var pinnedBtn = els.filter(function (x) {
        return x.getAttribute("aria-pressed") === "true";
      })[0];
      if (pinnedBtn) show(pinnedBtn._hole);
      else show(null);
    }

    els.forEach(function (b) {
      b.addEventListener("focus", function () {
        show(b._hole);
      });
      b.addEventListener("blur", restorePinned);
      b.addEventListener("click", function () {
        var isOpen = b.getAttribute("aria-pressed") === "true";
        if (isOpen) {
          selectBtn(null);
        } else {
          selectBtn(b);
        }
      });

      if (gated) {
        b.addEventListener("mouseenter", function () {
          show(b._hole);
        });
        b.addEventListener("mouseleave", restorePinned);
      }
    });

    /* pre-select first rabbit hole so the terminal is alive on load */
    selectBtn(els[0]);
  }

  /* ---------------------------------------------------------------- *
   *  deeper — scroll-driven descent (clean crossfade, no overlap)
   * ---------------------------------------------------------------- */
  function deeper() {
    var section = $(".deeper");
    if (!section) return;
    var layers = $$(".deeper__layer", section);
    var go = $(".deeper__go", section);
    if (!layers.length) return;

    if (reduced) {
      layers.forEach(function (l, i) {
        l.style.opacity = i === layers.length - 1 ? "0.25" : "0";
        l.style.transform = "none";
      });
      if (go) go.style.opacity = "1";
      return;
    }

    var vh = window.innerHeight;
    var total = section.offsetHeight;

    function smoothstep(edge0, edge1, x) {
      var t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    }

    function fill(lo) {
      /* 4 layers occupy 0.0 -> 0.78, then GO DEEPER occupies 0.76 -> 1.0 */
      var n = layers.length;
      var slot = 0.78 / n;
      layers.forEach(function (l, i) {
        var start = i * slot;
        var mid = start + slot * 0.5;
        var end = start + slot * 1.15;
        var fadeIn = smoothstep(start, mid, lo);
        var fadeOut = 1 - smoothstep(mid + slot * 0.15, end, lo);
        var alpha = Math.max(0, Math.min(1, fadeIn * fadeOut));
        var scale = 0.92 + fadeIn * 0.08 + (1 - fadeOut) * 0.12;
        var ty = (1 - fadeIn) * 28 - (1 - fadeOut) * 24;
        l.style.opacity = String(alpha);
        l.style.transform = "translateY(" + ty.toFixed(1) + "px) scale(" + scale.toFixed(3) + ")";
      });

      if (go) {
        var gp = smoothstep(0.74, 0.92, lo);
        go.style.opacity = String(gp);
        go.style.transform = "translateY(" + ((1 - gp) * 24).toFixed(1) + "px)";
      }
    }

    var ticking = false;
    function update() {
      if (!vh || !total || total <= vh) return;
      var r = section.getBoundingClientRect();
      var lo = Math.min(1, Math.max(0, (-r.top) / (total - vh)));
      fill(lo);
    }

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        update();
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener("resize", function () {
      vh = window.innerHeight;
      total = section.offsetHeight;
      update();
    });
    requestAnimationFrame(update);
  }

  /* ---------------------------------------------------------------- *
   *  fig. 07 — interactive problem-solving notes switcher
   * ---------------------------------------------------------------- */
  var sketches = [
    {
      caption: "fig. 07 — approach notes: sliding window",
      code:
        " 01 // problem snippet (simplified)\n" +
        " 02 //\n" +
        " 03 // given array a[] of n ints,\n" +
        " 04 // find largest subarray with\n" +
        " 05 // sum <= k.        n up to 2e5.\n" +
        " 06 //\n" +
        " 07 // naive : check every window     O(n²)   ✗\n" +
        " 08 // idea  : two pointers, sliding\n" +
        " 09 //         window keeps sum <= k  O(n)    ✓\n" +
        " 10 //\n" +
        " 11 // [still proving the invariant\n" +
        " 12 //  before writing the loop...]",
      n1: "← sum only < k when window shrinks",
      n2: "not sorted — the invariant is \"window stays valid\""
    },
    {
      caption: "fig. 07 — approach notes: binary search on answer",
      code:
        " 01 // problem snippet (simplified)\n" +
        " 02 //\n" +
        " 03 // split array into k parts,\n" +
        " 04 // minimize the max subarray sum.\n" +
        " 05 //\n" +
        " 06 // brute : try every split        O(2^n)  ✗\n" +
        " 07 // idea  : binary search cap X;\n" +
        " 08 //         check(X) greedy pass   O(n log S) ✓\n" +
        " 09 //\n" +
        " 10 // [monotonicity: if X works,\n" +
        " 11 //  any X' > X also works...]",
      n1: "← lo = max(a[i]), hi = sum(a)",
      n2: "predicate check(mid) is true/false monotonic"
    },
    {
      caption: "fig. 07 — approach notes: shortest path (BFS)",
      code:
        " 01 // problem snippet (simplified)\n" +
        " 02 //\n" +
        " 03 // unweighted grid with walls,\n" +
        " 04 // min steps from S to T.\n" +
        " 05 //\n" +
        " 06 // naive : DFS all paths          O(4^nm) ✗\n" +
        " 07 // idea  : queue-based BFS explores\n" +
        " 08 //         ring-by-ring by dist   O(n·m)  ✓\n" +
        " 09 //\n" +
        " 10 // [mark visited ON PUSH, not pop,\n" +
        " 11 //  to avoid duplicate queue entries]",
      n1: "← first visit to T is guaranteed shortest",
      n2: "push-time visited[] prevents TLE/MLE on grids"
    }
  ];

  function renderSketchTabs() {
    var tabs = $$(".sketch__tab");
    var caption = $("#sketch-caption");
    var code = $("#sketch-code");
    var n1 = $("#sketch-n1");
    var n2 = $("#sketch-n2");
    if (!tabs.length || !code) return;

    function select(idx) {
      var s = sketches[idx];
      if (!s) return;
      tabs.forEach(function (t, i) {
        t.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
      if (caption) caption.textContent = s.caption;
      code.textContent = s.code;
      if (n1) n1.textContent = s.n1;
      if (n2) n2.textContent = s.n2;
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        select(i);
      });
      tab.addEventListener("keydown", function (e) {
        var next = -1;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== -1) {
          e.preventDefault();
          select(next);
          tabs[next].focus();
        }
      });
    });
  }

  /* ---------------------------------------------------------------- *
   *  theme toggle (light default / dark with radial wipe animation)
   * ---------------------------------------------------------------- */
  function themeToggle() {
    var btn = $("#theme-toggle");
    if (!btn) return;
    var label = $(".theme-toggle__label", btn);
    var root = document.documentElement;
    var metaTheme = $('meta[name="theme-color"]');

    function apply(isDark) {
      if (isDark) root.setAttribute("data-theme", "dark");
      else root.removeAttribute("data-theme");
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      if (label) label.textContent = isDark ? "LIGHT" : "DARK";
      else btn.textContent = isDark ? "LIGHT" : "DARK";
      if (metaTheme) metaTheme.setAttribute("content", isDark ? "#12120E" : "#171712");
    }

    apply(root.getAttribute("data-theme") === "dark");
    window.__AK4CSE_APPLY_THEME__ = apply;

    var activeTransition = null;
    var activeShockwave = null;

    function spawnShockwave(cx, cy, endRadius, duration, easing) {
      if (activeShockwave && activeShockwave.parentNode) {
        activeShockwave.parentNode.removeChild(activeShockwave);
      }
      var ring = document.createElement("div");
      ring.className = "theme-shockwave";
      ring.setAttribute("aria-hidden", "true");
      ring.style.left = cx + "px";
      ring.style.top = cy + "px";
      document.body.appendChild(ring);
      activeShockwave = ring;

      var scaleTarget = (endRadius * 2) / 20;
      var anim = ring.animate(
        [
          { transform: "scale(0.1)", opacity: 1 },
          { transform: "scale(" + scaleTarget + ")", opacity: 0.9, offset: 0.78 },
          { transform: "scale(" + (scaleTarget * 1.05) + ")", opacity: 0 }
        ],
        { duration: duration, easing: easing, fill: "forwards" }
      );
      anim.onfinish = function () {
        if (ring.parentNode) ring.parentNode.removeChild(ring);
        if (activeShockwave === ring) activeShockwave = null;
      };
    }

    btn.addEventListener("click", function () {
      if (window.__AK4CSE_FAIRY_THEME__ || document.querySelector('script[src*="fairy-theme.js"]')) return;
      var nextDark = root.getAttribute("data-theme") !== "dark";
      try {
        localStorage.setItem("ak4cse-theme", nextDark ? "dark" : "light");
      } catch (e) {}

      if (reduced || !document.startViewTransition) {
        root.classList.add("theme-anim");
        apply(nextDark);
        setTimeout(function () { root.classList.remove("theme-anim"); }, 480);
        return;
      }

      if (activeTransition && activeTransition.skipTransition) {
        activeTransition.skipTransition();
      }

      var r = btn.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height / 2;
      var endRadius = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      );
      var dur = 720;
      var ease = "cubic-bezier(0.76, 0, 0.24, 1)";

      var transition = document.startViewTransition(function () {
        apply(nextDark);
      });
      activeTransition = transition;

      transition.ready.then(function () {
        spawnShockwave(cx, cy, endRadius, dur, ease);
        root.animate(
          {
            clipPath: [
              "circle(0px at " + cx + "px " + cy + "px)",
              "circle(" + endRadius + "px at " + cx + "px " + cy + "px)"
            ]
          },
          { duration: dur, easing: ease, pseudoElement: "::view-transition-new(root)" }
        );
        root.animate(
          {
            transform: ["scale(1)", "scale(0.97)"],
            filter: ["brightness(1)", "brightness(0.72)"]
          },
          { duration: dur, easing: ease, pseudoElement: "::view-transition-old(root)" }
        );
      }).catch(function () {});

      transition.finished.then(function () {
        if (activeTransition === transition) activeTransition = null;
      }).catch(function () {});
    });
  }

  /* ---------------------------------------------------------------- *
   *  live codeforces.log (client-side API + 15m cache + fallback)
   * ---------------------------------------------------------------- */
  function renderCodeforces() {
    var metricsEl = $("#cf-metrics");
    var bodyEl = $("#cf-body");
    var statusEl = $("#cf-status");
    if (!metricsEl || !bodyEl || !window.fetch) return;

    var HANDLE = "ankush404";
    var CACHE_KEY = "ak4cse-cf-v1";
    var TTL_MS = 15 * 60 * 1000;

    function dayKey(sec) {
      var d = new Date(sec * 1000);
      return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    }

    function ago(sec) {
      var diff = Math.max(0, Math.floor(Date.now() / 1000) - sec);
      if (diff < 60) return diff + "s ago";
      if (diff < 3600) return Math.floor(diff / 60) + "m ago";
      if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
      return Math.floor(diff / 86400) + "d ago";
    }

    function problemUrl(p) {
      if (!p || !p.contestId || !p.index) return "https://codeforces.com/profile/" + HANDLE;
      if (p.contestId >= 100000) {
        return "https://codeforces.com/gym/" + p.contestId + "/problem/" + encodeURIComponent(p.index);
      }
      return "https://codeforces.com/problemset/problem/" + p.contestId + "/" + encodeURIComponent(p.index);
    }

    function computeStats(user, subs) {
      var now = new Date();
      var startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 1000;
      var start7d = startToday - 6 * 86400;
      var start30d = startToday - 29 * 86400;

      var seen = {};
      var solvedDays = {};
      var tagCounts = {};
      var recents = [];
      var todayCount = 0;
      var weekCount = 0;
      var monthCount = 0;

      subs.forEach(function (s) {
        if (s.verdict !== "OK" || !s.problem) return;
        var pid = (s.problem.contestId || "") + "-" + (s.problem.index || "");
        if (seen[pid]) return;
        seen[pid] = true;

        var ts = s.creationTimeSeconds || 0;
        solvedDays[dayKey(ts)] = true;
        if (ts >= startToday) todayCount++;
        if (ts >= start7d) weekCount++;
        if (ts >= start30d) monthCount++;

        if (recents.length < 5) {
          recents.push({
            id: (s.problem.contestId || "") + (s.problem.index || ""),
            name: s.problem.name || "Untitled",
            rating: s.problem.rating || null,
            url: problemUrl(s.problem),
            ts: ts
          });
        }

        if (Array.isArray(s.problem.tags)) {
          s.problem.tags.forEach(function (t) {
            tagCounts[t] = (tagCounts[t] || 0) + 1;
          });
        }
      });

      /* daily streak ending today or yesterday */
      var streak = 0;
      var cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (!solvedDays[dayKey(cursor.getTime() / 1000)]) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (solvedDays[dayKey(cursor.getTime() / 1000)]) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      }

      var topTags = Object.keys(tagCounts)
        .sort(function (a, b) { return tagCounts[b] - tagCounts[a]; })
        .slice(0, 4);

      return {
        rating: user && typeof user.rating === "number" ? user.rating : null,
        rank: user && user.rank ? user.rank : "",
        today: todayCount,
        week: weekCount,
        month: monthCount,
        streak: streak,
        recents: recents,
        topTags: topTags
      };
    }

    function paint(data, badgeText) {
      if (statusEl) statusEl.textContent = badgeText;

      var ratingHtml = data.rating !== null
        ? esc(data.rating) + (data.rank ? '<span class="cf-rank">' + esc(data.rank) + "</span>" : "")
        : "UNRATED";

      var streakNum = Number(data.streak) || 0;
      var heatHtml = "";
      if (streakNum > 0) {
        var lit = streakNum >= 14 ? 5 : streakNum >= 7 ? 4 : streakNum >= 3 ? 3 : streakNum >= 2 ? 2 : 1;
        var tier = streakNum >= 14 ? 4 : streakNum >= 7 ? 3 : streakNum >= 3 ? 2 : 1;
        var cells = "";
        for (var c = 1; c <= 5; c++) {
          cells += '<span class="cf-heat__cell' + (c <= lit ? " on" : "") + '"></span>';
        }
        heatHtml = '<span class="cf-heat cf-heat--' + tier + '" aria-hidden="true">' + cells + "</span>";
      }

      var heroVal = $("#hero-cf-val");
      if (heroVal) {
        var rText = data.rating !== null ? String(data.rating) : "UNRATED";
        heroVal.textContent = streakNum > 0 ? (streakNum + "d · " + rText) : rText;
      }

      metricsEl.innerHTML =
        '<div class="cf-m"><dt>RATING</dt><dd>' + ratingHtml + "</dd></div>" +
        '<div class="cf-m"><dt>TODAY</dt><dd>' + esc(data.today) + "</dd></div>" +
        '<div class="cf-m"><dt>7 DAYS</dt><dd>' + esc(data.week) + "</dd></div>" +
        '<div class="cf-m"><dt>30 DAYS</dt><dd>' + esc(data.month) + "</dd></div>" +
        '<div class="cf-m"><dt>STREAK</dt><dd><span class="cf-streak">' + esc(streakNum) + "d" + heatHtml + "</span></dd></div>";

      if (!data.recents || !data.recents.length) {
        bodyEl.innerHTML = '<p class="cf-log__msg">// no accepted submissions found yet.</p>';
        return;
      }

      var listHtml = '<p class="cf-log__sub">RECENT ACCEPTED SUBMISSIONS</p><ul class="cf-ac-list">';
      data.recents.forEach(function (item) {
        listHtml +=
          "<li>" +
          '<span class="cf-ac-id">' + esc(item.id) + "</span>" +
          '<a class="cf-ac-name" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(item.name) + " ↗</a>" +
          (item.rating ? '<span class="cf-ac-rate">[' + esc(item.rating) + "]</span>" : "") +
          '<span class="cf-ac-ago">' + esc(ago(item.ts)) + "</span>" +
          "</li>";
      });
      listHtml += "</ul>";

      if (data.topTags && data.topTags.length) {
        listHtml += '<div class="cf-tags"><span>TOP TAGS:</span>' +
          data.topTags.map(function (t) { return '<span class="cf-tag">' + esc(t) + "</span>"; }).join("") +
          "</div>";
      }

      bodyEl.innerHTML = listHtml;
    }

    function paintFallback() {
      if (statusEl) statusEl.textContent = "OFFLINE";
      var heroVal = $("#hero-cf-val");
      if (heroVal) heroVal.textContent = "~850";
      var heroVal = $("#hero-cf-val");
      if (heroVal) {
        var rText = data.rating !== null ? String(data.rating) : "UNRATED";
        heroVal.textContent = streakNum > 0 ? (streakNum + "d · " + rText) : rText;
      }

      metricsEl.innerHTML =
        '<div class="cf-m"><dt>RATING</dt><dd>~850<span class="cf-rank">last reported</span></dd></div>' +
        '<div class="cf-m"><dt>TODAY</dt><dd>—</dd></div>' +
        '<div class="cf-m"><dt>7 DAYS</dt><dd>—</dd></div>' +
        '<div class="cf-m"><dt>30 DAYS</dt><dd>—</dd></div>' +
        '<div class="cf-m"><dt>STREAK</dt><dd>—</dd></div>';
      bodyEl.innerHTML =
        '<p class="cf-log__msg">// codeforces.com/api is temporarily unreachable (contest load or rate limit). view live stats on <a class="cf-ac-name" href="https://codeforces.com/profile/' + HANDLE + '" target="_blank" rel="noopener">codeforces.com/profile/' + HANDLE + " ↗</a>.</p>";
    }

    var cached = null;
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (raw) cached = JSON.parse(raw);
    } catch (e) {}

    if (cached && cached.data && (Date.now() - cached.ts) < TTL_MS) {
      paint(cached.data, "CACHED");
      return;
    }

    function fetchJson(url) {
      return fetch(url).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }).then(function (json) {
        if (!json || json.status !== "OK") throw new Error("API error");
        return json.result;
      });
    }

    function wait(ms) {
      return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    fetchJson("https://codeforces.com/api/user.info?handles=" + HANDLE)
      .then(function (users) {
        var user = users && users[0] ? users[0] : {};
        return wait(550).then(function () {
          return fetchJson("https://codeforces.com/api/user.status?handle=" + HANDLE + "&from=1&count=500")
            .then(function (subs) {
              return computeStats(user, subs || []);
            });
        });
      })
      .then(function (stats) {
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: stats }));
        } catch (e) {}
        paint(stats, "LIVE");
      })
      .catch(function () {
        if (cached && cached.data) paint(cached.data, "STALE CACHE");
        else paintFallback();
      });
  }

  /* ---------------------------------------------------------------- */
  themeToggle();
  heroName();
  crosshair();
  progress();
  renderBuilds();
  renderHoles();
  renderSketchTabs();
  renderCodeforces();
  reveals();
  deeper();
})();
