/* ============================================================
   app.js — 把 content.js 里的内容填进页面
   一般不需要改这个文件，除非想调交互行为。
   ============================================================ */
(function () {
  "use strict";

  var C = window.SITE_CONTENT || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- 品牌 / 基础文案 ---------- */
  function fillBrand() {
    var b = C.brand || {};
    $$("[data-brand-name]").forEach(function (el) { el.textContent = b.name || "袁良文"; });
    $$("[data-brand-initial]").forEach(function (el) { el.textContent = b.initial || (b.name || "Y").charAt(0); });
    if (b.name) document.title = b.name + "的个人网站";
  }

  function fillHero() {
    var h = C.hero || {};

    if (h.badge) {
      var badge = $("[data-badge]");
      if (badge) badge.textContent = h.badge;
    }

    if (Array.isArray(h.title) && h.title.length) {
      var t = $("[data-hero-title]");
      if (t) t.innerHTML = h.title.map(function (line) { return "<span>" + line + "</span>"; }).join("");
    }

    if (h.sub) {
      var sub = $("[data-hero-sub]");
      if (sub) sub.textContent = h.sub;
    }

    if (h.ctaPrimary) {
      var p = $("[data-cta-hero]");
      if (p) { p.textContent = h.ctaPrimary.text; p.href = h.ctaPrimary.href; }
    }
    if (h.ctaGhost) {
      var g = $("[data-cta-ghost]");
      if (g) { g.textContent = h.ctaGhost.text; g.href = h.ctaGhost.href; }
    }
  }

  /* ---------- 数据条（数字带滚动计数） ---------- */
  function fillStats() {
    var box = $("#stats");
    if (!box) return;

    var posts = (C.posts || []).length;
    var demos = (C.demos || []).length;

    var items = (C.stats || []).map(function (s) {
      var raw = s.value;
      if (s.key === "posts") raw = posts;
      if (s.key === "demos") raw = demos;
      return { value: raw, label: s.label, href: s.href };
    });

    box.innerHTML =
      '<div class="stats__inner">' +
      items.map(function (s) {
        var isNum = /^\d+$/.test(String(s.value));
        var link = !!s.href;
        // 有 href 的统计项整块可点，直接跳到对应区块
        var open = link
          ? '<a class="stat stat--link" href="' + esc(s.href) + '">'
          : '<div class="stat">';
        var close = link ? "</a>" : "</div>";
        return (
          open +
            '<span class="stat__num"' + (isNum ? ' data-count="' + s.value + '"' : "") + ">" +
              esc(s.value) +
            "</span>" +
            '<span class="stat__label">' + esc(s.label) +
              (link ? '<span class="stat__go" aria-hidden="true">↓</span>' : "") +
            "</span>" +
          close
        );
      }).join("") +
      "</div>";

    // 数字从 0 滚上去；万一动画没跑（比如后台标签页），也已经是最终值
    if (document.hidden || !window.requestAnimationFrame) return;
    $$("[data-count]", box).forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (!target) return;
      var start = null;
      var dur = 1000;
      el.textContent = "0";
      function step(ts) {
        if (!start) start = ts;
        var k = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(target * eased);
        if (k < 1) requestAnimationFrame(step);
      }
      setTimeout(function () { requestAnimationFrame(step); }, 420);
    });
  }

  /* ---------- 文章列表 ----------
     首页只露最新 6 条（窗口大约装 4 条，滚两下就看完了），
     全量 39 篇在 articles/index.html，链接由 data-total-posts 填数 */
  var HOME_POSTS = 6;

  function fillPosts() {
    var box = $("#postList");
    if (!box) return;

    var all = C.posts || [];

    box.innerHTML = all.slice(0, HOME_POSTS).map(function (p, i) {
      var draft = !p.href;
      var tags = (p.tags || []).map(function (t) {
        return '<span class="tag">' + esc(t) + "</span>";
      }).join("");
      if (draft) tags += '<span class="tag tag--draft">写作中</span>';

      var inner =
        '<time class="post__date">' + esc(p.date || "") + "</time>" +
        '<div class="post__main">' +
          '<h3 class="post__title">' + esc(p.title || "未命名") + "</h3>" +
          (p.excerpt ? '<p class="post__excerpt">' + esc(p.excerpt) + "</p>" : "") +
        "</div>" +
        '<div class="post__tags">' + tags + "</div>" +
        '<span class="post__arrow" aria-hidden="true">' + (draft ? "·" : "→") + "</span>";

      return (
        '<li class="post' + (draft ? " post--draft" : "") + ' reveal" style="--i:' + i + '">' +
          (draft
            ? '<div class="post__link" aria-disabled="true">' + inner + "</div>"
            : '<a class="post__link" href="' + esc(p.href) + '">' + inner + "</a>") +
        "</li>"
      );
    }).join("");

    $$("[data-total-posts]").forEach(function (el) {
      el.textContent = all.length;
    });
  }

  /* ---------- Demo 卡片 ---------- */
  function fillDemos() {
    var box = $("#demoGrid");
    if (!box) return;

    var cards = (C.demos || []).map(function (d, i) {
      var tone = d.tone && d.tone.length === 2 ? d.tone : ["#eee7d9", "#cfd9de"];
      var draft = !d.href;
      var num = ("0" + (i + 1)).slice(-2);

      var hasCover = !draft && d.cover;
      var fileName = (d.href || "").split("/").pop();
      var stage =
        '<div class="demo__stage' + (hasCover ? " demo__stage--cover" : "") + '" style="--g:linear-gradient(135deg,' + esc(tone[0]) + " 0%," + esc(tone[1]) + ' 100%)">' +
          '<span class="demo__badge">' + (draft ? "wip" : "live") + "</span>" +
          '<span class="demo__num" aria-hidden="true">' + num + "</span>" +
          (hasCover
            ? '<figure class="demo__shot">' +
                '<span class="demo__chrome" aria-hidden="true">' +
                  "<i></i><i></i><i></i>" +
                  '<span class="demo__url">' + esc(fileName) + "</span>" +
                "</span>" +
                '<img class="demo__img" src="' + esc(d.cover) + '" alt="" loading="lazy" decoding="async">' +
              "</figure>"
            : "") +
        "</div>";

      var body =
        '<div class="demo__body">' +
          '<h3 class="demo__title">' + esc(d.title || "未命名") + "</h3>" +
          (d.desc ? '<p class="demo__desc">' + esc(d.desc) + "</p>" : "") +
          '<div class="demo__foot">' +
            '<span class="demo__tags">' + esc((d.tags || []).join(" · ")) + "</span>" +
            '<span class="demo__go">' + (draft ? "占位" : "打开") + ' <span aria-hidden="true">' + (draft ? "…" : "↗") + "</span></span>" +
          "</div>" +
        "</div>";

      // 还没做的 Demo 不整块可点，但保留完整的视觉位置
      if (draft) return '<div class="demo reveal" style="--i:' + i + '">' + stage + body + "</div>";

      return '<a class="demo reveal" href="' + esc(d.href) + '" style="--i:' + i + '">' + stage + body + "</a>";
    });

    box.innerHTML = cards.join("");
    // 只有一张卡片时别把它拉满整行，限宽靠左放
    box.classList.toggle("lab-grid--single", cards.length === 1);

    // 点击卡片先进播放页，让 Demo 有个模糊对焦的入场；按着修饰键或新窗口打开仍直达原页面
    if (!box._playBound) {
      box._playBound = true;
      box.addEventListener("click", function (ev) {
        var a = ev.target && ev.target.closest ? ev.target.closest("a.demo") : null;
        if (!a) return;
        if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        var href = a.getAttribute("href") || "";
        if (!/^demos\/[^/?#]+\.html?$/i.test(href)) return;
        ev.preventDefault();
        var slug = href.replace(/^demos\//, "").replace(/\.html?$/i, "");
        location.href = "demos/play.html?d=" + encodeURIComponent(slug) + "&v=20261218";
      });
      box.addEventListener("pointerover", function (ev) {
        if (box._prefetched) return;
        var a = ev.target && ev.target.closest ? ev.target.closest("a.demo") : null;
        if (!a) return;
        var href = a.getAttribute("href") || "";
        if (!/^demos\/[^/?#]+\.html?$/i.test(href)) return;
        box._prefetched = true;
        var slug = href.replace(/^demos\//, "").replace(/\.html?$/i, "");
        ["demos/play.html?d=" + encodeURIComponent(slug) + "&v=20261218", href].forEach(function (u) {
          var l = document.createElement("link");
          l.rel = "prefetch";
          l.href = u;
          document.head.appendChild(l);
        });
      });
    }

    // 网格下面那条虚线带：明确告诉你"这里还能再加一个"
    // 注意要插到滚动区外面，别把它也塞进那个固定高度的小窗口里
    if (C.showAddStrip !== false) {
      var strip = document.createElement("div");
      strip.className = "addstrip reveal";
      strip.innerHTML =
        '<span class="addstrip__plus" aria-hidden="true">+</span>' +
        '<span class="addstrip__text">下一个作品的位置</span>' +
        '<span class="addstrip__hint">reserved</span>';
      var scroller = box.closest ? box.closest(".scrollwrap") : null;
      var host = scroller || box;
      host.parentNode.insertBefore(strip, host.nextSibling);
    }
  }

  /* ---------- 关于 ---------- */
  function fillAbout() {
    var a = C.about || {};

    var t = $("[data-about-title]");
    if (t && a.title) t.textContent = a.title;

    var paras = $("#aboutParas");
    if (paras && a.paragraphs) {
      paras.innerHTML = a.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    }

    var facts = $("#facts");
    if (facts && a.facts) {
      facts.innerHTML = a.facts.map(function (f) {
        return '<div class="facts__row"><dt>' + esc(f.k) + "</dt><dd>" + esc(f.v) + "</dd></div>";
      }).join("");
    }

    var links = $("#aboutLinks");
    if (links) {
      var list = a.links || [];
      links.innerHTML = list.map(function (l) {
        return '<li><a href="' + esc(l.href) + '">' + esc(l.text) + ' <span aria-hidden="true">→</span></a></li>';
      }).join("");
      links.style.display = list.length ? "" : "none";
    }
  }

  /* ---------- 联系 ---------- */
  function fillReach() {
    var r = C.reach || {};
    var title = $("[data-reach-title]");
    if (title && r.title) title.textContent = r.title;

    var mail = $("[data-reach-mail]");
    if (mail && r.email) { mail.textContent = r.email; mail.href = "mailto:" + r.email; }

    var note = $("[data-reach-note]");
    if (note && r.note) note.textContent = r.note;

    var fn = $("[data-footer-note]");
    if (fn && C.footer) fn.textContent = C.footer.note || "";

    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- 导航：吸顶、移动端菜单、当前区块高亮 ---------- */
  function initNav() {
    var nav = $("#nav");
    var burger = $("#burger");

    function onScroll() {
      if (!nav) return;
      nav.classList.toggle("is-stuck", window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (burger) {
      burger.addEventListener("click", function () {
        var open = document.body.classList.toggle("menu-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        burger.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
      });
      $$("#navLinks a").forEach(function (a) {
        a.addEventListener("click", function () {
          document.body.classList.remove("menu-open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }

    // 滚动到哪个区块，导航就高亮哪一项
    var links = $$("#navLinks a");
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- 滚动淡入 ---------- */
  function initReveal() {
    var items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 视频：播不动就退回渐变底 ---------- */
  function initVideo() {
    var v = $("#heroVideo");
    if (!v) return;
    var hero = $(".hero");
    var failed = function () { if (hero) hero.classList.add("hero--fallback"); };
    v.addEventListener("error", failed);
    var src = v.querySelector("source");
    if (src) src.addEventListener("error", failed);

    // 移动端省流量：小屏或省流模式下不自动播
    if (window.matchMedia("(max-width: 600px)").matches) {
      v.removeAttribute("autoplay");
    }
    var p = v.play && v.play();
    if (p && p.catch) p.catch(function () { /* 被浏览器拦了也没关系，画面停第一帧 */ });
  }

  /* ---------- 滚动窗口：固定高度 + 对齐到整条 ----------
     窗口高度只由「预算高度（CSS 里的 max-height）」和行距决定，
     跟里面有几条内容无关：内容不足时留白，内容多了在窗口里滚动，
     这样加/删文章时区块高度不会跳。 */
  function initScrollBoxes() {
    var boxes = $$(".scrollwrap__box");
    if (!boxes.length) return;

    function fit() {
      boxes.forEach(function (box) {
        box.style.height = "";
        var inner = box.firstElementChild;
        if (!inner) return;

        // 预算高度：不能读 clientHeight，内容少时那只是内容高。
        // 文章窗口在桌面端没有 CSS 预算，按「一屏减去导航/标题/底部入口」现算，
        // 这样窗口能把一屏剩下的高度都吃掉，并且底部入口始终贴底
        var limit = NaN;
        if (box.closest(".scrollwrap--posts") && window.matchMedia("(min-width: 761px)").matches) {
          var sec = box.closest(".section");
          var head = sec && sec.querySelector(".sec-head");
          var all = sec && sec.querySelector(".journal-all");
          if (head && all) {
            var cs = window.getComputedStyle(sec);
            var as = window.getComputedStyle(all);
            limit = window.innerHeight - 70
              - (parseFloat(cs.paddingTop) || 0)
              - (parseFloat(cs.paddingBottom) || 0)
              - head.offsetHeight
              - all.offsetHeight
              - (parseFloat(as.marginTop) || 0);
          }
        }
        if (isNaN(limit)) limit = parseFloat(window.getComputedStyle(box).maxHeight);
        if (!limit || isNaN(limit)) return;      // 手机上 max-height:none，不套窗口

        var items = Array.prototype.slice.call(inner.children);
        if (!items.length) return;

        var base = items[0].offsetTop;                 // 第一行距窗口顶（网格有上内边距）
        var rowH = items[0].offsetHeight;              // 一行本身多高

        // 逐行累加：文章标题有长有短，行高不再统一，
        // 所以按每行真实底边判断，装满整行就停，不露出半行字
        var bottom = rowH;
        for (var i = 1; i < items.length; i++) {
          var b = items[i].offsetTop - base + items[i].offsetHeight;
          if (b > limit + 2) break;
          bottom = b;
        }
        box.style.height = Math.round(base + bottom) + "px";
      });
    }

    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener("resize", fit);
  }

  /* ---------- 启动 ---------- */
  function boot() {
    fillBrand();
    fillHero();
    fillStats();
    fillPosts();
    fillDemos();
    fillAbout();
    fillReach();
    initNav();
    initVideo();
    initReveal();   // 放在渲染之后，动态生成的卡片也能淡入
    initScrollBoxes();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
