/* ============================================================
   archive.js — 文章归档页
   读 content.js 的 posts，按年份摊开，可按「主线 / 年份」筛。
   首页只留最新 6 条，全量在这里，所以这一页不写死任何条目。
   ============================================================ */
(function () {
  "use strict";

  var C = window.SITE_CONTENT || {};
  var posts = (C.posts || []).slice();

  /* 四条主线：
     判断（值不值得做、AI 能到哪）、交付（怎么把它做出来）、
     算账（成本、价格、划不划算）、组织（谁来做、谁负责、怎么排） */
  var CATS = [
    {
      key: "judge",
      label: "判断",
      slugs: [
        "when-ai-should-stay-quiet",
        "live-generated-ui-exceptions",
        "cheaper-models-harder-pm",
        "open-weights-two-trillion",
        "miit-notice-line",
        "nano-banana-batch-problem",
        "one-sentence-to-design-file",
        "who-picks-the-model",
        "competitor-table-not-enough",
        "mai-ui-three-gates",
        "three-questions-before-ai-generate",
        "no-chat-box-in-smart-photo"
      ]
    },
    {
      key: "build",
      label: "交付",
      slugs: [
        "user-research",
        "commerce-agent-guide-rebuild",
        "astra-rollout-three-rounds",
        "skill-recording-review",
        "deepseek-v4-back-inside",
        "ecommerce-asset-agent-gap",
        "one-agent-per-task-traceability",
        "dify-competitor-monitor",
        "everything-is-sop",
        "claude-as-a-reader",
        "user-interview-5-steps",
        "meeting-notes-confirm-step",
        "ask-to-the-bottom",
        "prd-in-dify-still-wrong"
      ]
    },
    {
      key: "cost",
      label: "算账",
      slugs: [
        "copyright-and-product-images",
        "still-paying-2000-a-month",
        "cost-down-35x-not-the-point",
        "chinese-models-usage-overtake",
        "sd15-base-model",
        "claude-code-quota"
      ]
    },
    {
      key: "org",
      label: "组织",
      slugs: [
        "hiring-ai-pm-without-ai",
        "shared-credentials-key",
        "team-agent-not-tomorrow",
        "agent-industrialization-too-early",
        "junior-pm-lost-seat",
        "who-takes-the-blame",
        "tangseng-harder-than-wukong"
      ]
    }
  ];

  var catLabel = {};
  var catOf = {};
  CATS.forEach(function (c) {
    catLabel[c.key] = c.label;
    c.slugs.forEach(function (s) { catOf[s] = c.key; });
  });

  var state = { cat: "all", year: "all" };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 归档页就在 articles/ 里，href 去掉目录前缀 */
  function slugOf(href) {
    return String(href || "").replace(/^.*\//, "").replace(/\.html$/, "");
  }

  function catOfPost(p) {
    return catOf[slugOf(p.href)] || "build";
  }

  function yearOf(p) {
    return String(p.date || "").slice(0, 4);
  }

  function monthOf(p) {
    var m = parseInt(String(p.date || "").slice(5, 7), 10);
    return m ? m + " 月" : "";
  }

  /* ---------- 渲染 ---------- */
  function rowHTML(p) {
    var slug = slugOf(p.href);
    var cat = catOfPost(p);
    return (
      '<a class="arc-row" href="' + esc(slug) + '.html" data-year="' + esc(yearOf(p)) + '" data-cat="' + cat + '">' +
        '<span class="arc-row__date">' + esc(monthOf(p)) + "</span>" +
        '<span class="arc-row__body">' +
          '<span class="arc-row__title">' + esc(p.title || "未命名") + "</span>" +
          (p.excerpt ? '<span class="arc-row__excerpt">' + esc(p.excerpt) + "</span>" : "") +
        "</span>" +
        '<span class="arc-row__tag">' + esc(catLabel[cat]) + "</span>" +
        '<span class="arc-row__arrow" aria-hidden="true">→</span>' +
      "</a>"
    );
  }

  function render() {
    var list = document.getElementById("arcList");
    if (!list) return;

    // 按日期倒序，同年同月按原有顺序（content.js 里已经是排好的）
    posts.sort(function (a, b) {
      return a.date === b.date ? 0 : a.date < b.date ? 1 : -1;
    });

    var years = [];
    var byYear = {};
    posts.forEach(function (p) {
      var y = yearOf(p);
      if (!byYear[y]) { byYear[y] = []; years.push(y); }
      byYear[y].push(p);
    });
    years.sort().reverse();

    list.innerHTML = years.map(function (y) {
      return (
        '<section class="arc-year" data-year="' + y + '">' +
          '<h2 class="arc-year__head">' +
            '<span class="arc-year__num">' + y + "</span>" +
            '<span class="arc-year__line" aria-hidden="true"></span>' +
            '<span class="arc-year__n"><span data-year-count>' + byYear[y].length + "</span> 篇</span>" +
          "</h2>" +
          '<div class="arc-year__rows">' + byYear[y].map(rowHTML).join("") + "</div>" +
        "</section>"
      );
    }).join("");

    // 顶部数字
    var total = document.querySelectorAll("[data-arc-total]");
    for (var i = 0; i < total.length; i++) total[i].textContent = posts.length;

    var span = "—";
    if (posts.length) {
      var first = posts[posts.length - 1].date;
      var last = posts[0].date;
      span = first + " — " + last;
      var months = (parseInt(last.slice(0, 4), 10) - parseInt(first.slice(0, 4), 10)) * 12 +
        (parseInt(last.slice(5, 7), 10) - parseInt(first.slice(5, 7), 10)) + 1;
      var spanEl = document.querySelector("[data-arc-span]");
      if (spanEl) spanEl.textContent = months + " 个月";
    }
    var rangeEl = document.querySelector("[data-arc-range]");
    if (rangeEl) rangeEl.textContent = span;
    var latestEl = document.querySelector("[data-arc-latest]");
    if (latestEl && posts.length) latestEl.textContent = posts[0].date;
  }

  /* ---------- 筛选 ---------- */
  function count(cat, year) {
    return posts.filter(function (p) {
      return (cat === "all" || catOfPost(p) === cat) &&
             (year === "all" || yearOf(p) === year);
    }).length;
  }

  function apply() {
    var shown = 0;

    document.querySelectorAll(".arc-row").forEach(function (r) {
      var ok = (state.cat === "all" || r.dataset.cat === state.cat) &&
               (state.year === "all" || r.dataset.year === state.year);
      r.hidden = !ok;
      if (ok) shown++;
    });

    document.querySelectorAll(".arc-year").forEach(function (sec) {
      var n = 0;
      sec.querySelectorAll(".arc-row").forEach(function (r) { if (!r.hidden) n++; });
      sec.hidden = n === 0;
      var c = sec.querySelector("[data-year-count]");
      if (c) c.textContent = n;
    });

    document.querySelectorAll(".arc-chip").forEach(function (b) {
      var cat = b.getAttribute("data-cat");
      var year = b.getAttribute("data-year");
      var n = null;

      if (cat !== null) {
        b.classList.toggle("is-on", state.cat === cat);
        b.setAttribute("aria-pressed", String(state.cat === cat));
        n = count(cat, state.year);
      }
      if (year !== null) {
        b.classList.toggle("is-on", state.year === year);
        b.setAttribute("aria-pressed", String(state.year === year));
        n = count(state.cat, year);
      }

      var badge = b.querySelector("[data-chip-n]");
      if (badge && n !== null) badge.textContent = n;
    });

    var empty = document.getElementById("arcEmpty");
    if (empty) empty.hidden = shown > 0;
  }

  function bind() {
    document.querySelectorAll(".arc-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.hasAttribute("data-cat")) state.cat = b.getAttribute("data-cat");
        if (b.hasAttribute("data-year")) state.year = b.getAttribute("data-year");
        apply();
      });
    });
  }

  render();
  bind();
  apply();
})();
