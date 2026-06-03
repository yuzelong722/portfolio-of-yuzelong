/* ===========================================================
   Yu Zelong · Portfolio JS
   - Custom cursor
   - Scroll reveal
   - Filter chips
   - Theme toggle (T) & Grid overlay (G)
   - Live clock
   - Case study drawer
   - WeChat reveal
   =========================================================== */

(function () {
  'use strict';

  /* ---------- 1. Custom cursor ---------- */
  const cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    function loop() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    const hoverables = 'a, button, .work, .note, .chip, .card, kbd, .case-open';
    document.querySelectorAll(hoverables).forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  /* ---------- 2. Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || (i % 4) * 60;
        setTimeout(() => el.classList.add('in'), delay);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- 3. Filter chips ---------- */
  const chips = document.querySelectorAll('.chip');
  const works = document.querySelectorAll('.work');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const f = chip.dataset.filter;
      works.forEach(w => {
        const cat = w.dataset.cat;
        if (f === 'all' || cat === f) {
          w.classList.remove('dim');
          w.style.display = '';
        } else {
          w.classList.add('dim');
          setTimeout(() => {
            if (w.classList.contains('dim')) w.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  /* ---------- 4. Theme toggle ---------- */
  const themeBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('yzl-theme');
  if (stored === 'light') root.setAttribute('data-theme', 'light');

  function toggleTheme() {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.setItem('yzl-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('yzl-theme', 'light');
    }
  }
  themeBtn?.addEventListener('click', toggleTheme);

  /* ---------- 5. Grid overlay (G) + Theme (T) + Esc ---------- */
  const gridOverlay = document.getElementById('gridOverlay');
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) return;
    const k = e.key.toLowerCase();
    if (k === 'g') gridOverlay?.classList.toggle('show');
    if (k === 't') toggleTheme();
    if (e.key === 'Escape') {
      const ad = document.getElementById('archDrawer');
      if (ad && ad.classList.contains('open')) {
        ad.querySelector('[data-arch-close]')?.click();
      } else {
        closeDrawer();
      }
    }
  });

  /* ---------- 6. Live clock (Asia/Shanghai) ---------- */
  const clock = document.getElementById('clock');
  if (clock) {
    function tick() {
      const now = new Date();
      const opt = { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Shanghai' };
      clock.textContent = now.toLocaleTimeString('en-GB', opt);
    }
    tick(); setInterval(tick, 1000);
  }

  /* ---------- 7. Smooth-scroll fix ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = 64;
      const y = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- 8. Case study drawer ---------- */
  const drawer = document.getElementById('drawer');
  const drawerBody = document.getElementById('drawerBody');
  const drawerTag = document.getElementById('drawerTag');

  function openDrawer(key) {
    const data = window.CASES?.[key];
    if (!data) return;

    drawerTag.textContent = data.tag || 'Case study';
    drawerBody.innerHTML = renderCase(data);
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawer.querySelector('.drawer-panel').scrollTop = 0;
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function renderCase(data) {
    let html = `
      <h2 class="case-title">${data.title}</h2>
      <div class="case-meta">
        <div><span class="caps muted">Role</span> ${data.role || '—'}</div>
        <div><span class="caps muted">Stack</span> ${data.stack || '—'}</div>
      </div>
    `;
    (data.sections || []).forEach(sec => {
      html += `<section class="case-sec">`;
      html += `<h3 class="case-h">${sec.h}</h3>`;
      if (sec.p) html += `<p>${sec.p}</p>`;
      if (sec.list) {
        html += `<ul class="case-list">`;
        sec.list.forEach(li => html += `<li>${li}</li>`);
        html += `</ul>`;
      }
      if (sec.kpi) {
        html += `<div class="case-kpi">`;
        sec.kpi.forEach(k => {
          html += `<div><strong>${k.n}</strong><span>${k.l}</span></div>`;
        });
        html += `</div>`;
      }
      // S3 Decision Log
      if (sec.decisions) {
        html += `<ul class="case-decisions">`;
        sec.decisions.forEach(d => {
          html += `<li><div class="case-dec-q">${d.q}</div><div class="case-dec-a">${d.a}</div></li>`;
        });
        html += `</ul>`;
      }
      // S1 Self-eval Rubric
      if (sec.rubric) {
        html += `<table class="case-rubric"><thead><tr><th>维度</th><th>目标</th><th>实际</th><th>差距</th><th>复盘</th></tr></thead><tbody>`;
        sec.rubric.forEach(r => {
          const cls = r.delta.includes('✗') ? 'rubric-miss' : (r.delta.includes('—') ? 'rubric-neutral' : 'rubric-hit');
          html += `<tr class="${cls}"><td>${r.dim}</td><td>${r.target}</td><td>${r.actual}</td><td class="rubric-delta">${r.delta}</td><td class="rubric-note">${r.note}</td></tr>`;
        });
        html += `</tbody></table>`;
      }
      html += `</section>`;
    });
    return html;
  }

  document.querySelectorAll('.case-open').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      // 优先：如果按钮带 data-pdf，打开 PDF 模态
      const pdfPath = btn.dataset.pdf;
      if (pdfPath) {
        openPdf(pdfPath);
        return;
      }
      openDrawer(btn.dataset.case);
    });
  });
  document.querySelectorAll('.work').forEach(w => {
    w.addEventListener('click', () => {
      const k = w.dataset.case;
      if (k) openDrawer(k);
    });
  });
  drawer?.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeDrawer);
  });

  /* ---------- 9. Contact 链接：点击复制 + Toast ---------- */
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    if (toastText) toastText.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // 降级方案：临时 textarea + execCommand
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch { return false; }
    }
  }

  // WeChat 按钮：展示真实 ID（如未展示）
  const wechatBtn = document.getElementById('wechatBtn');
  if (wechatBtn) {
    wechatBtn.addEventListener('click', () => {
      const val = wechatBtn.querySelector('.contact-val');
      if (val && val.dataset.shown !== '1') {
        val.textContent = 'yumingze722';
        val.dataset.shown = '1';
      }
    });
  }

  // 通用复制：所有带 data-copy 的 contact-link
  document.querySelectorAll('.contact-link[data-copy]').forEach(link => {
    link.addEventListener('click', async (e) => {
      const text = link.dataset.copy;
      if (!text) return;
      e.preventDefault();
      const ok = await copyText(text);
      if (ok) {
        link.classList.add('copied');
        showToast(`已复制 · ${text}`);
        setTimeout(() => link.classList.remove('copied'), 1800);
      } else {
        showToast('复制失败，请手动选择');
      }
    });
  });

  /* ---------- 10. Arch Portfolio Drawer（右侧抽屉式上下滚动） ---------- */
  const archDrawer = document.getElementById('archDrawer');
  const archDrawerBody = document.getElementById('archDrawerBody');
  const archPageIndicator = document.getElementById('archPageIndicator');
  const TOTAL_ARCH_PAGES = 30;
  let archLoaded = false;

  function buildArchPages() {
    if (archLoaded || !archDrawerBody) return;
    let html = '';
    for (let i = 1; i <= TOTAL_ARCH_PAGES; i++) {
      const pad = String(i).padStart(2, '0');
      // 前 3 张直接加载，其余 lazy
      const loadingAttr = i <= 3 ? '' : 'loading="lazy"';
      html += `
        <div class="arch-page-item" data-page="${i}">
          <span class="arch-page-num">${pad} / ${TOTAL_ARCH_PAGES}</span>
          <img src="arch/pages/page_${pad}.jpg" alt="Page ${i}" ${loadingAttr} />
        </div>`;
    }
    archDrawerBody.innerHTML = html;
    archLoaded = true;

    // 滚动时同步页码
    const items = archDrawerBody.querySelectorAll('.arch-page-item');
    const pageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const n = entry.target.dataset.page;
          if (archPageIndicator) {
            archPageIndicator.textContent = `${String(n).padStart(2, '0')} / ${TOTAL_ARCH_PAGES}`;
          }
        }
      });
    }, { root: archDrawerBody, threshold: 0.5 });
    items.forEach(it => pageObserver.observe(it));
  }

  function openPdf(_path) {
    if (!archDrawer) return;
    buildArchPages();
    archDrawer.classList.add('open');
    archDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (archDrawerBody) archDrawerBody.scrollTop = 0;
    if (archPageIndicator) archPageIndicator.textContent = `01 / ${TOTAL_ARCH_PAGES}`;
  }
  function closeArchDrawer() {
    if (!archDrawer) return;
    archDrawer.classList.remove('open');
    archDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  archDrawer?.querySelectorAll('[data-arch-close]').forEach(el => {
    el.addEventListener('click', closeArchDrawer);
  });
  window.__openPdf = openPdf;
  window.__closeArchDrawer = closeArchDrawer;

  /* ---------- 11. ScrollSpy：tab 与当前 section 联动 ---------- */
  const navLinks = document.querySelectorAll('.nav-links a[data-section]');
  const spySections = Array.from(navLinks)
    .map(a => document.getElementById(a.dataset.section))
    .filter(Boolean);

  if (spySections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(a => {
            if (a.dataset.section === id) a.classList.add('active');
            else a.classList.remove('active');
          });
        }
      });
    }, {
      // 视口上 30% 到 60% 之间的 section 算"当前"
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });
    spySections.forEach(s => spy.observe(s));
  }

  /* ---------- 12. 快捷键面板 (?) ---------- */
  const kbdHint = document.getElementById('kbdHint');
  function openKbdHint() {
    kbdHint?.classList.add('open');
    kbdHint?.setAttribute('aria-hidden', 'false');
  }
  function closeKbdHint() {
    kbdHint?.classList.remove('open');
    kbdHint?.setAttribute('aria-hidden', 'true');
  }
  kbdHint?.querySelectorAll('[data-kbd-close]').forEach(el => {
    el.addEventListener('click', closeKbdHint);
  });
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) return;
    // Shift + ? 或单独 ?
    if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
      e.preventDefault();
      if (kbdHint?.classList.contains('open')) closeKbdHint();
      else openKbdHint();
    }
    if (e.key === 'Escape' && kbdHint?.classList.contains('open')) {
      closeKbdHint();
    }
  });

  /* ---------- 13. Konami Code 彩蛋 ---------- */
  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiBuf = [];
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) return;
    konamiBuf.push(e.key);
    if (konamiBuf.length > KONAMI.length) konamiBuf.shift();
    if (konamiBuf.length === KONAMI.length &&
        konamiBuf.every((k, i) => k.toLowerCase() === KONAMI[i].toLowerCase())) {
      triggerKonami();
      konamiBuf = [];
    }
  });
  function triggerKonami() {
    const t = document.createElement('div');
    t.className = 'konami-toast';
    t.innerHTML = `
      你找到了。<br/>
      <small>Curiosity is a feature, not a bug.<br/>
      yzl17660107526@126.com</small>
    `;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 600);
    }, 3500);
  }

  /* ---------- 14. Console 留言 ---------- */
  const css1 = 'background:#ff5e1f;color:#fff;padding:6px 10px;border-radius:4px;font-weight:600;font-size:12px;';
  const css2 = 'color:#888;font-size:11px;line-height:1.6;';
  console.log('%c Hi 👋 ', css1, '');
  console.log(
    '%cIf you\'re inspecting the console, you\'re probably hiring.\n' +
    'I built this site in ~6h via vibe coding with Claude.\n' +
    '\n' +
    '于泽龙 / Yu Zelong — 27 届 AI PM\n' +
    '腾讯 ADP · 快手 AIDP · 智海星河\n' +
    '\n' +
    '📧 yzl17660107526@126.com\n' +
    '💬 WeChat: yumingze722\n' +
    '\n' +
    'Try ↑↑↓↓←→←→BA on the page.',
    css2
  );

  /* ---------- 15. Live Ticker（S4） ---------- */
  const liveTicker = document.getElementById('liveTicker');
  const liveTime = document.getElementById('liveTime');
  const liveCountdown = document.getElementById('liveCountdown');
  function updateLive() {
    if (liveTime) {
      const d = new Date();
      const opt = { hour12: false, hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Shanghai' };
      liveTime.textContent = d.toLocaleTimeString('zh-CN', opt);
    }
    if (liveCountdown) {
      // 27 届秋招按 2026.09.01 算
      const target = new Date('2026-09-01T00:00:00+08:00');
      const days = Math.max(0, Math.ceil((target - new Date()) / 86400000));
      liveCountdown.textContent = `距 27 届秋招开启 ${days} 天`;
    }
  }
  updateLive();
  setInterval(updateLive, 60000);
  // 滚动 200px 后出现
  let liveShown = false;
  window.addEventListener('scroll', () => {
    if (!liveTicker) return;
    if (window.scrollY > 240 && !liveShown) {
      liveTicker.classList.add('show');
      liveShown = true;
    } else if (window.scrollY <= 240 && liveShown) {
      liveTicker.classList.remove('show');
      liveShown = false;
    }
  }, { passive: true });

  /* ---------- 16. 5 段刻度滚动进度（S8） ---------- */
  const progressEl = document.getElementById('scrollProgress');
  const progressSegments = progressEl?.querySelectorAll('span') || [];
  const orderedSections = ['about', 'work', 'experience', 'writing', 'contact']
    .map(id => ({ id, el: document.getElementById(id) }))
    .filter(s => s.el);
  function updateProgress() {
    const winH = window.innerHeight;
    const winY = window.scrollY;
    progressSegments.forEach(seg => {
      const sec = orderedSections.find(s => s.id === seg.dataset.step);
      if (!sec) return;
      const r = sec.el.getBoundingClientRect();
      // 段填充率：[viewport top → section top] / section height
      const top = r.top + winY;
      const h = r.height;
      const filled = Math.max(0, Math.min(1, (winY + winH * 0.4 - top) / h));
      seg.style.setProperty('--fill', `${(filled * 100).toFixed(1)}%`);
    });
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---------- 17. 简历下载短问卷（S7） ---------- */
  const resumeNav = document.getElementById('resumeNavBtn');
  const resumeModal = document.getElementById('resumeModal');
  const resumeForm = document.getElementById('resumeForm');
  const resumeStorageInfo = document.getElementById('resumeStorageInfo');

  function readResumeStorage() {
    try { return JSON.parse(localStorage.getItem('yzl-resume-log') || '[]'); }
    catch { return []; }
  }
  function writeResumeStorage(arr) {
    localStorage.setItem('yzl-resume-log', JSON.stringify(arr.slice(-50))); // 最多留 50 条
  }
  function refreshResumeStorageInfo() {
    if (!resumeStorageInfo) return;
    const arr = readResumeStorage();
    resumeStorageInfo.textContent = `本地已收到 ${arr.length} 次提交（数据仅存于你的浏览器）`;
  }
  refreshResumeStorageInfo();

  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.add('open');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    refreshResumeStorageInfo();
  }
  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove('open');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  resumeNav?.addEventListener('click', (e) => {
    e.preventDefault();
    openResumeModal();
  });
  resumeModal?.querySelectorAll('[data-resume-close]').forEach(el => {
    el.addEventListener('click', closeResumeModal);
  });

  // 选项点击：单选高亮
  const formAnswers = {};
  resumeModal?.querySelectorAll('.resume-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.q;
      resumeModal.querySelectorAll(`.resume-opt[data-q="${q}"]`).forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      formAnswers[q] = btn.dataset.v;
    });
  });

  // 提交 / 跳过：写 localStorage + 关闭弹窗（download 由 a 标签默认行为完成）
  resumeModal?.querySelectorAll('[data-resume-track]').forEach(a => {
    a.addEventListener('click', () => {
      const action = a.dataset.resumeTrack;
      const arr = readResumeStorage();
      arr.push({
        ts: new Date().toISOString(),
        action,
        role: formAnswers.role || null,
        from: formAnswers.from || null,
        ref: document.referrer || null,
        utm_from: new URLSearchParams(location.search).get('from') || null
      });
      writeResumeStorage(arr);
      // 1.2 秒后关闭模态（让浏览器有时间触发下载）
      setTimeout(closeResumeModal, 1000);
    });
  });

  /* ---------- 18. Recruiter Mode（S12 · URL ?from=xxx） ---------- */
  const recruiterMap = {
    tencent: {
      tag: '👋 Hey 腾讯',
      msg: '我现在就在 CSIG · ADP 实习，写这段话的时候离 21.6.226.63 只有 30 米。<br/>简历可以直接看，但更欢迎在司内 IM 给我留言聊聊我们已经怎么用 Coze 做评测。'
    },
    bytedance: {
      tag: '👋 Hey 字节',
      msg: '我已经把 Coze v2 的产品文档读了 3 遍，准备好聊"工作流抽象"为什么是核心战场。<br/>另外——我对 Doubao 应用工坊的观察，可以面试现场聊。'
    },
    kuaishou: {
      tag: '👋 Hey 快手',
      msg: '还记得 AIDP 模型选型那个五维打标方案吗？我可以聊它现在哪里还能优化（提示：第六维我已经想好了）。'
    },
    alibaba: {
      tag: '👋 Hey 阿里',
      msg: '通义千问 / 百炼 / 钉钉 AI 我都用过——可以聊"模型层 vs 应用层"在阿里语境里的产品张力。'
    },
    baidu: {
      tag: '👋 Hey 百度',
      msg: '文心 + 百度智能云的 ToB 路径，对比腾讯 ADP 的差异是我最近在追的。来聊聊？'
    },
    meituan: {
      tag: '👋 Hey 美团',
      msg: 'B 端经销商运营 + 工单 + 评测——这套我在 ADP 落地过。可以聊聊本地生活场景下的 Agent 设计。'
    },
    xiaohongshu: {
      tag: '👋 Hey 小红书',
      msg: '我还有一个 1.4k 粉的小红书账号 @并驾齐驱的屁屁——AI PM 之外，我懂内容侧用户。'
    },
    other: {
      tag: '👋 Hey there',
      msg: '简历可以直接下载，也欢迎按 ? 键看看快捷键面板，或敲 ↑↑↓↓←→←→BA。'
    }
  };
  const fromParam = (new URLSearchParams(location.search).get('from') || '').toLowerCase();
  const recruiterEl = document.getElementById('recruiterGreet');
  if (fromParam && recruiterEl) {
    const data = recruiterMap[fromParam] || recruiterMap.other;
    document.getElementById('recruiterTag').textContent = data.tag;
    document.getElementById('recruiterMsg').innerHTML = data.msg;
    setTimeout(() => {
      recruiterEl.classList.add('show');
      recruiterEl.setAttribute('aria-hidden', 'false');
    }, 600);
    document.getElementById('recruiterClose')?.addEventListener('click', () => {
      recruiterEl.classList.remove('show');
      recruiterEl.setAttribute('aria-hidden', 'true');
    });
  }

})();
