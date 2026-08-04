// Ported verbatim (in behaviour) from Claude's original single-file build.
// GSAP + ScrollTrigger are loaded globally from CDN in BaseLayout, so we read
// them off the window rather than importing an npm package.
declare const gsap: any;
declare const ScrollTrigger: any;

const g = (window as any).gsap as any;
const ST = (window as any).ScrollTrigger as any;

if (g && ST) {
  g.registerPlugin(ST);

  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOB = matchMedia('(max-width:900px)').matches;
  const hex = '0123456789abcdef';
  const rnd = (n: number) => Array.from({ length: n }, () => hex[(Math.random() * 16) | 0]).join('');
  const p2 = (n: number) => String(n).padStart(2, '0');

  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;

  /* THEME TOGGLE */
  const tgl = $('tgl');
  if (tgl) {
    tgl.onclick = () => {
      const r = document.documentElement;
      r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark';
    };
  }

  /* NAV STATE */
  const nav = $('nav');
  function navState() {
    if (nav) nav.classList.toggle('on', scrollY > 40);
  }
  addEventListener('scroll', navState, { passive: true });
  navState();

  /* ARTIFACT LAYER */
  const d1 = $('d1');
  const d2 = $('d2');
  const d3 = $('d3');
  const GLYPH = ['∎', '⊢', '∴', '≡', '⟨⟩', '⌗', '∀', '⊨'];
  function build(host: HTMLElement | null, count: number, sizeRange: number[], opRange: number[]) {
    if (!host) return;
    for (let n = 0; n < count; n++) {
      const el = document.createElement('div');
      el.className = 'af';
      const r = Math.random();
      if (r < 0.42) {
        el.textContent = GLYPH[(Math.random() * GLYPH.length) | 0];
        el.classList.add('serifglyph');
        if (Math.random() < 0.14) el.classList.add('ok');
      } else if (r < 0.72) {
        el.textContent = rnd(8);
      } else if (r < 0.88) {
        const d = new Date(Date.now() - Math.random() * 9e6);
        el.textContent = p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds());
      } else {
        const k = 3 + ((Math.random() * 4) | 0);
        const pts: number[][] = [];
        let s = '<svg width="70" height="56" viewBox="0 0 70 56">';
        for (let i = 0; i < k; i++) pts.push([6 + Math.random() * 58, 6 + Math.random() * 44]);
        pts.forEach((p, i) => {
          if (i) s += '<line x1="' + pts[i - 1][0] + '" y1="' + pts[i - 1][1] + '" x2="' + p[0] + '" y2="' + p[1] + '"/>';
        });
        pts.forEach((p) => {
          s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8"/>';
        });
        el.innerHTML = s + '</svg>';
      }
      const sz = sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]);
      el.style.fontSize = sz + 'px';
      el.style.left = Math.random() * 104 - 2 + '%';
      el.style.top = Math.random() * 190 - 45 + '%';
      el.style.opacity = (opRange[0] + Math.random() * (opRange[1] - opRange[0])).toFixed(3);
      el.style.transform = 'translate(-50%,-50%) rotate(' + (Math.random() * 30 - 15).toFixed(1) + 'deg)';
      el.dataset.rot = (Math.random() * 26 - 13).toFixed(1);
      host.appendChild(el);
    }
  }
  if (!RM) {
    build(d1, MOB ? 4 : 11, MOB ? [9, 14] : [11, 20], [0.05, 0.085]);
    build(d2, MOB ? 5 : 11, MOB ? [12, 19] : [16, 30], [0.06, 0.1]);
    build(d3, MOB ? 3 : 8, MOB ? [16, 26] : [24, 46], [0.07, 0.13]);
    ([[d1, 0.14], [d2, 0.34], [d3, 0.62]] as [HTMLElement | null, number][]).forEach(function (pair) {
      if (!pair[0]) return;
      g.to(pair[0], {
        y: function () {
          return -(document.body.scrollHeight - innerHeight) * pair[1];
        },
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true, invalidateOnRefresh: true },
      });
    });
    g.utils.toArray('.af').forEach(function (el: HTMLElement) {
      g.to(el, { rotate: '+=' + el.dataset.rot, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1.4 } });
    });
    if (!MOB && document.getElementById('artifacts')) {
      let t: number;
      ST.create({
        start: 0,
        end: 'max',
        onUpdate: function (self: any) {
          const v = Math.min(Math.abs(self.getVelocity()) / 380, 3);
          g.set('#artifacts', { filter: 'blur(' + v.toFixed(2) + 'px)' });
          clearTimeout(t);
          t = window.setTimeout(function () {
            g.to('#artifacts', { filter: 'blur(0px)', duration: 0.6, ease: 'sine.out' });
          }, 90);
        },
      });
    }
  }

  /* HASH STRIP */
  const flow = $('flow');
  const ACTS = ['action.signed', 'identity.issued', 'approval.recorded', 'record.verified', 'scope.checked', 'credential.rotated'];
  function items() {
    return Array.from({ length: 16 }, function () {
      const d = new Date(Date.now() - Math.random() * 6e6);
      return (
        '<span>' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()) + ' · ' +
        ACTS[(Math.random() * ACTS.length) | 0] + ' · <b>' + rnd(10) + '</b></span>'
      );
    }).join('');
  }
  if (flow) {
    flow.innerHTML = items() + items();
    setInterval(function () {
      flow.innerHTML = items() + items();
    }, 48000);
  }

  /* REVEALS — suppressed under reduced motion (CSS keeps [data-r] visible). */
  if (!RM)
    g.utils.toArray('[data-r]').forEach(function (el: HTMLElement) {
      g.from(el, { opacity: 0, y: 26, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });

  /* CHART */
  const lnI = $('lnI') as unknown as SVGPathElement | null;
  const lnA = $('lnA') as unknown as SVGPathElement | null;
  const labI = $('labI');
  const labA = $('labA');
  const gapfill = $('gapfill');
  const gapTag = $('gapTag');
  const gapN = $('gapN');
  if (lnI && lnA && gapN && RM) {
    // Static, complete state: lines fully drawn, labels/fill/tag shown, gap at 340%.
    g.set([labI, labA, gapTag], { opacity: 1 });
    g.set(gapfill, { opacity: 0.15 });
    gapN.textContent = '340%';
  } else if (lnI && lnA && gapN) {
    [lnI, lnA].forEach(function (p) {
      const L = p.getTotalLength();
      g.set(p, { strokeDasharray: L, strokeDashoffset: L });
    });
    g.timeline({ scrollTrigger: { trigger: '#s1', start: 'top 30%', end: 'bottom 65%', scrub: 0.8 } })
      .to(lnA, { strokeDashoffset: 0, duration: 1 })
      .to(lnI, { strokeDashoffset: 0, duration: 1.5 }, '<')
      .to([labI, labA], { opacity: 1, duration: 0.4 }, '-=.5')
      .to(gapfill, { opacity: 0.15, duration: 0.7 }, '-=.3')
      .to(gapTag, { opacity: 1, duration: 0.5 }, '<');
    g.to({ v: 0 }, {
      v: 340,
      ease: 'none',
      scrollTrigger: { trigger: '#s1', start: 'top 30%', end: 'bottom 65%', scrub: 0.8 },
      onUpdate: function (this: any) {
        gapN.textContent = Math.round(this.targets()[0].v) + '%';
      },
    });
  }

  /* WALL */
  const qField = $('qField');
  const wl1 = $('wl1');
  const wl2 = $('wl2');
  const qAns = $('qAns');
  if (qField && wl1 && wl2 && qAns) {
    const QS: [string, string][] = [
      ["Are you accessing files you shouldn't be?", 'm'], ['Who approved this?', 's'],
      ['Did you just modify production?', 'n'], ['How much did that cost us?', 's'], ['Are you hallucinating this?', 'm'],
      ['What happens when the regulator asks?', 's'], ['Can we undo what you just did?', 'n'],
      ['Who is managing your token spend?', 'm'], ['Will this hold up in an audit?', 's'],
      ['Are you sending data outside our jurisdiction?', 'm'], ['Why did you choose this action?', 'n'],
      ['Did a human actually review this?', 'm'], ["What if you're wrong and nobody catches it?", 's'],
      ['Is this within the permission we granted?', 'n'], ['Which model made this decision?', 'm'],
    ];
    const POS = [[15, 18], [79, 15], [25, 76], [86, 70], [10, 46], [63, 9], [38, 90], [90, 38], [19, 63], [71, 84], [7, 85], [53, 20], [33, 36], [81, 53], [46, 68]];
    const MPOS = [[26, 14], [74, 22], [22, 80], [78, 74], [16, 50], [60, 9], [42, 90], [84, 42]];
    const useQ = MOB ? QS.slice(0, 8) : QS;
    const useP = MOB ? MPOS : POS;
    useQ.forEach(function (item, n) {
      const d = document.createElement('div');
      d.className = 'q ' + item[1];
      d.textContent = item[0];
      d.style.left = useP[n][0] + '%';
      d.style.top = useP[n][1] + '%';
      qField.appendChild(d);
    });
    const bigQ = document.createElement('div');
    bigQ.className = 'q big';
    bigQ.textContent = 'Can we actually answer for what our agents do?';
    bigQ.style.left = '50%';
    bigQ.style.top = '50%';
    qField.appendChild(bigQ);
    const qEls = ([] as HTMLElement[]).slice.call(qField.querySelectorAll('.q:not(.big)'));
    g.timeline({ scrollTrigger: { trigger: '#s2', start: 'top top', end: 'bottom bottom', scrub: 0.7 } })
      .to(wl1, { opacity: 1, duration: 0.5 })
      .to(wl2, { opacity: 1, duration: 0.5 }, '+=.3')
      .to([wl1, wl2], { opacity: 0.12, y: -28, duration: 0.8 }, '+=.5')
      .to(qEls, { opacity: 1, duration: 0.5, stagger: { each: 0.11, from: 'random' } }, '-=.6')
      .to(bigQ, { opacity: 1, duration: 0.6 }, '+=.2')
      .to(qEls, { opacity: 0.11, duration: 0.5 }, '+=.4')
      .to(bigQ, { opacity: 0.11, duration: 0.5 }, '<')
      .to(qAns, { opacity: 1, duration: 0.7 }, '-=.2')
      .to(qEls.concat([bigQ]), { opacity: 0, duration: 0.6 }, '+=.4');
    if (!RM && !MOB)
      qEls.forEach(function (el, n) {
        g.to(el, {
          y: '+=' + (n % 2 ? 13 : -13), x: '+=' + (n % 3 ? 7 : -7),
          duration: 5 + (n % 4), repeat: -1, yoyo: true, ease: 'sine.inOut', delay: n * 0.14,
        });
      });
  }

  /* DIMENSIONS */
  const dimNum = $('dimNum');
  const dimTitle = $('dimTitle');
  const dimQ = $('dimQ');
  const dimOwner = $('dimOwner');
  const dimProg = $('dimProg');
  if (dimNum && dimTitle && dimQ && dimOwner && dimProg) {
    const DIMS = [
      ['01', 'Attribution', 'Who did this, and on whose authority?', 'LemmaShield'],
      ['02', 'Explainability', 'Why this action, and not another?', 'LemmaBrain'],
      ['03', 'Scope', 'Was it inside the permission granted?', 'LemmaComputer'],
      ['04', 'Auditability', "Can we prove it to someone who doesn't trust us?", 'LemmaShield'],
      ['05', 'Answerability', 'Can a human stand up and explain this?', 'LemmaShield'],
      ['06', 'Cost & Return', 'What did it cost, and was it worth it?', 'All four products'],
    ];
    let cur = -1;
    function setDim(n: number) {
      if (n === cur) return;
      cur = n;
      const d = DIMS[n];
      g.to([dimNum, dimTitle, dimQ, dimOwner], {
        opacity: 0, y: -14, duration: 0.2, ease: 'power2.in',
        onComplete: function () {
          dimNum!.textContent = d[0];
          dimTitle!.textContent = d[1];
          dimQ!.textContent = d[2];
          dimOwner!.textContent = d[3];
          g.fromTo([dimNum, dimTitle, dimQ, dimOwner], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
        },
      });
      ([] as HTMLElement[]).slice.call(dimProg!.children).forEach(function (el, k) {
        el.classList.toggle('on', k <= n);
      });
    }
    setDim(0);
    ST.create({
      trigger: '#s5', start: 'top top', end: 'bottom bottom',
      onUpdate: function (s: any) {
        setDim(Math.min(5, Math.floor(s.progress * 6)));
      },
    });
  }

  /* PRODUCT STACK (§6) — pinned auto-advance + synced panel.
     The demos below are wired by class so the same markup animates on the
     homepage panel, the mobile cards, and every product sub-page. */
  const stack3d = $('stack3d');
  const spText = $('spText');
  const stackDataEl = $('stackData');
  if (stack3d && spText && stackDataEl && !MOB) {
    type SP = { slug: string; idx: string; name: string; line: string; body: string; caps: { k: string; v: string }[]; dims: string[] };
    let DATA: SP[] = [];
    try {
      DATA = JSON.parse(stackDataEl.textContent || '[]');
    } catch (_e) {
      DATA = [];
    }
    const layers = ([] as HTMLElement[]).slice.call(stack3d.querySelectorAll('.layer'));
    const spIdx = $('spIdx');
    const spName = $('spName');
    const spLine = $('spLine');
    const spBody = $('spBody');
    const spCaps = $('spCaps');
    const spDims = $('spDims');
    const spCta = $('spCta') as HTMLAnchorElement | null;
    const demos = ([] as HTMLElement[]).slice.call(document.querySelectorAll('#s6 .sp-demo'));
    let curLayer = -1;

    function paintPanel(d: SP) {
      if (spIdx) spIdx.textContent = d.idx;
      if (spName) spName.textContent = d.name;
      if (spLine) spLine.textContent = d.line;
      if (spBody) spBody.textContent = d.body;
      if (spCaps)
        spCaps.innerHTML = d.caps
          .map(function (c) {
            return '<div class="cap"><div class="ck">' + c.k + '</div><div class="cv">' + c.v + '</div></div>';
          })
          .join('');
      if (spDims)
        spDims.innerHTML = d.dims
          .map(function (x) {
            return '<span>' + x + '</span>';
          })
          .join('');
      if (spCta) {
        spCta.href = '/' + d.slug + '/';
        spCta.textContent = 'Explore ' + d.name + ' →';
      }
    }

    function setLayer(n: number) {
      if (n === curLayer) return;
      curLayer = n;
      layers.forEach(function (el, k) {
        el.classList.toggle('is-active', k === n);
      });
      demos.forEach(function (el, k) {
        el.style.display = k === n ? '' : 'none';
      });
      const d = DATA[n];
      if (!d) return;
      if (RM) {
        paintPanel(d);
        return;
      }
      g.to(spText, {
        opacity: 0, duration: 0.16, ease: 'power2.in',
        onComplete: function () {
          paintPanel(d);
          g.to(spText, { opacity: 1, duration: 0.34, ease: 'power2.out' });
        },
      });
    }

    setLayer(0);
    if (!RM) {
      ST.create({
        trigger: '#s6', start: 'top top', end: 'bottom bottom',
        onUpdate: function (s: any) {
          setLayer(Math.min(layers.length - 1, Math.floor(s.progress * layers.length)));
        },
      });
      // Hover still selects a layer (desktop pointers only).
      layers.forEach(function (el, k) {
        el.addEventListener('mouseenter', function () {
          setLayer(k);
        });
      });
    }
  }

  /* DEMO: terminal — reveal lines, then one blinking block caret (last line). */
  g.utils.toArray('.js-term').forEach(function (root: HTMLElement) {
    const lines = ([] as HTMLElement[]).slice.call(root.querySelectorAll('.tl'));
    if (RM) {
      g.set(lines, { opacity: 1 });
      return;
    }
    lines.forEach(function (l, n) {
      g.to(l, { opacity: 1, duration: 0.3, delay: n * 0.22, scrollTrigger: { trigger: root, start: 'top 80%' } });
    });
    const caret = root.querySelector<HTMLElement>('.caret');
    if (caret && !MOB) g.to(caret, { opacity: 1, duration: 0.01, repeat: -1, yoyo: true, repeatDelay: 0.55, ease: 'none' });
  });

  /* DEMO: approval card — flip Pending -> Approved once in view. */
  g.utils.toArray('.js-cardvis').forEach(function (root: HTMLElement) {
    const pchip = root.querySelector<HTMLElement>('.js-pchip');
    const pchipT = root.querySelector<HTMLElement>('.js-pchipt');
    const signedBy = root.querySelector<HTMLElement>('.js-signedby');
    if (!pchip || !pchipT || !signedBy) return;
    if (RM) {
      pchip.classList.add('ok');
      pchipT.textContent = 'Approved';
      const dot0 = pchip.querySelector<HTMLElement>('.dot');
      if (dot0) dot0.style.animation = 'none';
      signedBy.textContent = 'p.tan · 14:22:41';
      return;
    }
    ST.create({
      trigger: root, start: 'top 70%', once: true,
      onEnter: function () {
        setTimeout(function () {
          pchip.classList.add('ok');
          pchipT.textContent = 'Approved';
          const dot = pchip.querySelector<HTMLElement>('.dot');
          if (dot) dot.style.animation = 'none';
          signedBy.textContent = 'p.tan · 14:22:41';
          g.fromTo(signedBy, { opacity: 0 }, { opacity: 1, duration: 0.5 });
        }, 900);
      },
    });
  });

  /* DEMO: knowledge graph — draw nodes/edges, then one travelling verdigris pulse. */
  g.utils.toArray('.js-graph').forEach(function (graph: SVGElement) {
    const N = [[52, 158], [104, 104], [158, 146], [212, 92], [148, 48], [248, 142], [88, 56], [196, 168], [262, 66]];
    const edges: SVGLineElement[] = [];
    N.forEach(function (pt, n) {
      if (n) {
        const pv = N[n - 1];
        const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l.setAttribute('x1', String(pv[0]));
        l.setAttribute('y1', String(pv[1]));
        l.setAttribute('x2', String(pt[0]));
        l.setAttribute('y2', String(pt[1]));
        graph.appendChild(l);
        edges.push(l);
        if (RM) g.set(l, { opacity: 1 });
        else g.to(l, { opacity: 1, duration: 0.4, delay: 0.6 + n * 0.16, scrollTrigger: { trigger: graph, start: 'top 80%' } });
      }
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', String(pt[0]));
      c.setAttribute('cy', String(pt[1]));
      c.setAttribute('r', String(n ? 3.4 : 5));
      graph.appendChild(c);
      if (RM) g.set(c, { opacity: 1 });
      else g.to(c, { opacity: 1, duration: 0.4, delay: 0.5 + n * 0.16, scrollTrigger: { trigger: graph, start: 'top 80%' } });
    });
    // One active edge carries a verdigris pulse via strokeDashoffset (the single
    // moving element). Kept subtle and gated off mobile / reduced motion.
    if (!RM && !MOB && edges.length) {
      const active = edges[2] || edges[0];
      active.classList.add('edge-active');
      const len = (active as any).getTotalLength ? (active as any).getTotalLength() : 60;
      g.set(active, { strokeDasharray: len * 0.4 + ' ' + len, strokeDashoffset: len });
      g.to(active, { strokeDashoffset: -len, duration: 2.6, repeat: -1, ease: 'none', delay: 1.6 });
    }
  });

  /* DEMO: CI pipeline — light stages in sequence, then soft-pulse the last. */
  g.utils.toArray('.js-pipe').forEach(function (pipe: HTMLElement) {
    const stages = ([] as HTMLElement[]).slice.call(pipe.querySelectorAll('i'));
    if (RM) {
      stages.forEach(function (el) {
        el.classList.add(el.hasAttribute('data-amb') ? 'amb' : el.hasAttribute('data-grn') ? 'grn' : 'lit');
      });
      return;
    }
    stages.forEach(function (el, n) {
      ST.create({
        trigger: pipe, start: 'top 80%', once: true,
        onEnter: function () {
          setTimeout(function () {
            el.classList.add(el.hasAttribute('data-amb') ? 'amb' : el.hasAttribute('data-grn') ? 'grn' : 'lit');
            if (n === stages.length - 1 && !MOB) g.to(el, { opacity: 0.55, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.4 });
          }, n * 260);
        },
      });
    });
  });

  /* CHAIN */
  const chainPath = $('chainPath') as unknown as SVGPathElement | null;
  const cg = $('chainNodes');
  if (chainPath && cg) {
    const CH = ['IDENTITY', 'ACTION', 'APPROVAL', 'RECORD', 'VERIFY'];
    CH.forEach(function (t, n) {
      const x = 60 + n * 195;
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', String(x));
      c.setAttribute('cy', '45');
      c.setAttribute('r', String(n === 4 ? 7 : 5));
      c.setAttribute('fill', n === 4 ? '#3DA588' : '#08090A');
      c.setAttribute('stroke', '#3DA588');
      c.setAttribute('stroke-width', '1.2');
      c.style.opacity = '0';
      cg.appendChild(c);
      const tx = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      tx.setAttribute('x', String(x));
      tx.setAttribute('y', '72');
      tx.setAttribute('text-anchor', 'middle');
      tx.textContent = t;
      tx.style.opacity = '0';
      cg.appendChild(tx);
      g.to([c, tx], { opacity: 1, duration: 0.4, delay: 0.35 + n * 0.2, scrollTrigger: { trigger: '#s7', start: 'top 62%' } });
    });
    const L = chainPath.getTotalLength();
    g.set(chainPath, { strokeDasharray: L, strokeDashoffset: L });
    g.to(chainPath, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: '#s7', start: 'top 62%' } });
  }

  /* COUNTERS — under reduced motion, render the final value immediately. */
  g.utils.toArray('[data-count]').forEach(function (el: HTMLElement) {
    const t = parseFloat(el.dataset.count!);
    const dec = (el.dataset.count!.split('.')[1] || '').length;
    const pre = el.dataset.pre || '';
    const suf = el.dataset.suf || '';
    if (RM) {
      el.textContent = pre + t.toFixed(dec) + suf;
      return;
    }
    g.to({ v: 0 }, {
      v: t, duration: 1.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: function (this: any) {
        el.textContent = pre + this.targets()[0].v.toFixed(dec) + suf;
      },
    });
  });

  /* TRAIL */
  const rows = $('rows');
  if (rows) {
    const AG = ['claude-7f2a', 'codex-b31', 'openclaw-04e', 'claude-2d9', 'cowork-88a'];
    const AC = [
      'Updated 1,204 CRM records', 'Deployed build #4471', 'Exported Q3 reconciliation',
      'Queried graph · 38 nodes', 'Rotated service credentials', 'Generated invoice batch',
      'Merged PR #812 after gate', 'Read policy · risk-register-v4',
    ];
    const VD: [string, string][] = [['Approved', 'v-ok'], ['Approved', 'v-ok'], ['Approved', 'v-ok'], ['Pending', 'v-wt'], ['Denied', 'v-no']];
    function pushRow() {
      const d = new Date();
      const v = VD[(Math.random() * VD.length) | 0];
      const el = document.createElement('div');
      el.className = 'tr new';
      el.innerHTML =
        '<span>' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()) + '</span>' +
        '<span>' + AG[(Math.random() * AG.length) | 0] + '</span><span class="act">' + AC[(Math.random() * AC.length) | 0] + '</span>' +
        '<span>S$' + (Math.random() * 0.9 + 0.05).toFixed(2) + '</span><span class="' + v[1] + '">' + v[0] + '</span>';
      rows!.prepend(el);
      while (rows!.children.length > 7) rows!.lastChild!.remove();
    }
    for (let k = 0; k < 7; k++) pushRow();
    setInterval(pushRow, 4400);
  }

  addEventListener('load', function () {
    ST.refresh();
  });
}
