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
      badge: "PUBLIC APK",
      tag: "LOCAL-FIRST STUDENT EXPENSE APP (ANDROID)",
      status: "INITIAL PUBLIC RELEASE · EARLY / BUGGY",
      open: false,
      links: [
        { label: "RELEASES & APK ↗", url: "https://github.com/ak4cse/PocketPilot-Releases" }
      ],
      build: "A calm, 100% offline Android pocket-money app for students featuring 'Today's Pocket' daily guidance, a custom in-app numpad, and a 3:00 AM financial day boundary. Public APKs are shipped via a dedicated releases repo while the source repo stays private.",
      problem: "Turning a personal daily expense habit into a real public release. It is an initial version with plenty of known bugs and rough edges being actively fixed.",
      learned: [
        "Product Thinking",
        "Android APK Packaging",
        "Local-First Storage",
        "Custom Numpad UX",
        "Release Management (2 Repos)",
        "Iterative Bug Fixing"
      ],
      stack: ["Android (API 26+)", "Offline Storage", "GitHub Releases"]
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
      tag: "HANDWRITTEN DIGIT RECOGNITION",
      status: "ACADEMIC MINI-PROJECT",
      open: false,
      links: [
        { label: "LIVE DEMO ↗", url: "https://digitvision.ak4cse.me/" },
        { label: "GITHUB REPO ↗", url: "https://github.com/ak4cse/DigitVision-AI" }
      ],
      build: "An academic machine learning experiment recognizing handwritten numerical digits from images using the MNIST dataset.",
      problem: "Exploring how an image classification model is trained on a standard dataset and presented through a usable interface.",
      learned: [
        "Image Classification",
        "MNIST Dataset",
        "Model Training",
        "ML Frontend Presentation"
      ],
      stack: ["Python", "TensorFlow", "MNIST"]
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

  /* ---------------------------------------------------------------- */
  themeToggle();
  heroName();
  crosshair();
  progress();
  renderBuilds();
  renderHoles();
  renderSketchTabs();
  reveals();
  deeper();
})();
