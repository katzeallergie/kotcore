"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Pt = { x: number; y: number };
type SpriteName = "idle" | "run" | "walk" | "jump" | "sleep" | "peek";

/** n: コマ数 / foot: 1コマ内で足元が来る位置(0-1)。素材の実測値。 */
const SPRITES: Record<SpriteName, { n: number; foot: number }> = {
  idle: { n: 4, foot: 0.985 },
  run: { n: 8, foot: 0.94 },
  walk: { n: 8, foot: 0.915 },
  jump: { n: 4, foot: 0.985 },
  sleep: { n: 4, foot: 0.985 },
  peek: { n: 4, foot: 0.985 },
};

const IDLE_SEQ = [0, 1, 0, 1, 3, 1, 0, 1, 2, 0, 1, 3];
const PEEK_SEQ = [2, 2, 2, 3, 2, 2, 1, 0, 1, 2];
const SLEEP_AFTER = 9000;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function Choreography() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const q = <T extends Element>(s: string) => document.querySelector<T>(s)!;

    const hero = q<HTMLElement>("[data-hero]");
    const logo = q<HTMLElement>("[data-logo]");
    const spacer = q<HTMLElement>("[data-logo-spacer]");
    const slot = q<HTMLElement>("[data-logo-slot]");
    const ground = q<HTMLElement>("[data-ground]");
    const copy = q<HTMLElement>("[data-hero-copy]");
    const cat = q<HTMLElement>("[data-cat]");
    const letters = Array.from(logo.querySelectorAll<HTMLElement>(".lt"));
    const baseline = logo.querySelector<HTMLElement>(".bl")!;
    // 止まる場所: カード(文書順)の後にフッター。F はフッターの番号
    const perchEls = Array.from(document.querySelectorAll<HTMLElement>("[data-perch]"));
    const F = perchEls.length;
    const pA = q<HTMLElement>("[data-p-a]");
    const pB = q<HTMLElement>("[data-p-b]");
    const pFill = q<HTMLElement>("[data-p-fill]");

    const sp = {} as Record<SpriteName, HTMLElement>;
    (Object.keys(SPRITES) as SpriteName[]).forEach((n) => {
      sp[n] = cat.querySelector<HTMLElement>(`[data-sp="${n}"]`)!;
      const im = new Image();
      im.src = `/kot/${n}.png`;
    });

    /* ---------------- measurement ---------------- */
    const M = {
      vw: 0, vh: 0, fs: 100,
      sx: 0, sy: 0, endX: 0, endY: 0, endS: 1,
      A: [] as Pt[], // 0: e の上 / 1,2: 各カード上端 / 3: フッター上端
      ground: 0, xJump: 0, catW: 84,
      a: [] as number[], dep: [] as number[],
    };

    function measure() {
      const scrollY = window.scrollY;
      M.vw = root.clientWidth;
      M.vh = window.innerHeight;
      const pad = parseFloat(getComputedStyle(hero).paddingLeft);

      // 幅に合わせてワードマークの大きさを実測で決める
      root.style.setProperty("--fs", "100px");
      const w100 = logo.offsetWidth || 360;
      M.fs = ((M.vw - pad * 2) / w100) * 100;
      root.style.setProperty("--fs", `${M.fs}px`);

      const r = spacer.getBoundingClientRect();
      M.sx = r.left;
      M.sy = r.top + scrollY;

      // フォントの実測値から ascender / x-height の高さを得る
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.font = `800 100px ${getComputedStyle(logo).fontFamily}`;
      const kAsc = ctx.measureText("k").actualBoundingBoxAscent / 100;
      const xH = ctx.measureText("x").actualBoundingBoxAscent / 100;
      const base = baseline.offsetTop;
      M.ground = M.sy + base - kAsc * M.fs;
      const e = letters[6];
      const rr = letters[5];
      M.xJump = M.sx + rr.offsetLeft + rr.offsetWidth * 0.1;

      M.catW = cat.offsetWidth;
      const A0 = { x: M.sx + e.offsetLeft + e.offsetWidth * 0.55, y: M.sy + base - xH * M.fs + 3 };

      // ヘッダー内の終点
      const sr = slot.getBoundingClientRect();
      const slotFs = parseFloat(getComputedStyle(slot).fontSize);
      M.endS = slotFs / M.fs;
      const logoH = logo.offsetHeight * M.endS;
      M.endX = sr.left;
      M.endY = sr.top + sr.height / 2 - logoH / 2 + 1;
      slot.style.width = `${logo.offsetWidth * M.endS}px`;

      const ax = M.vw < 900 ? 0.72 : 0.8;
      const perch = perchEls.map((el, i) => {
        const b = el.getBoundingClientRect();
        return { x: b.left + b.width * (i === 2 ? 0.7 : ax), y: b.top + scrollY + 1 };
      });
      M.A = [A0, ...perch];

      // スクロール位置ごとの到着・出発
      const maxScroll = Math.max(0, root.scrollHeight - M.vh);
      const landY = M.vh * 0.56;
      const a: number[] = new Array(F + 1).fill(0);
      for (let k = 1; k < F; k++) a[k] = Math.max(M.A[k].y - landY, k === 1 ? M.vh * 0.35 : a[k - 1] + M.vh * 0.4);
      a[F] = Math.max(Math.min(M.A[F].y - landY, maxScroll - 2), a[F - 1] + M.vh * 0.25);
      M.a = a;
      M.dep = a.slice(0, F).map((_, i) => (i === 0 ? 0 : a[i] + Math.min(M.vh * 0.3, 0.45 * (a[i + 1] - a[i]))));

      // 罫線(地面)
      const hb = hero.getBoundingClientRect().top + scrollY;
      ground.style.top = `${M.ground - hb}px`;
    }

    /* ---------------- logo scrub ---------------- */
    function updateLogo(s: number) {
      const p = smooth(clamp(s / (M.vh * 0.6)));
      const x = lerp(M.sx, M.endX, p);
      const y = lerp(M.sy, M.endY, p);
      const sc = lerp(1, M.endS, p);
      logo.style.transform = `translate3d(${x}px,${y}px,0) scale(${sc})`;
      logo.style.setProperty("--gh", String(1 - p));
      copy.style.opacity = String(clamp(1 - p * 1.8));
    }

    /* ---------------- cat ---------------- */
    let t0 = -1;
    let introDone = reduce;
    let lastActive = performance.now();
    let hop = -1;
    let poke = -1;
    let lastS = window.scrollY;
    let dir = 1;
    let prevK = -2;
    let arrivedAt = 0;
    const walk = { k: -1, off: 0, dx: 0, start: 0, active: false };
    let curSp: SpriteName | "" = "";
    let curFrame = -1;
    let raf = 0;

    function show(name: SpriteName, frame: number) {
      if (name !== curSp) {
        if (curSp) sp[curSp].style.visibility = "hidden";
        sp[name].style.visibility = "visible";
        curSp = name;
        curFrame = -1;
      }
      if (frame !== curFrame) {
        sp[name].style.backgroundPosition = `${(frame / (SPRITES[name].n - 1)) * 100}% 0`;
        curFrame = frame;
      }
    }

    const jumpFrame = (u: number) => (u < 0.12 ? 0 : u < 0.45 ? 1 : u < 0.85 ? 2 : 3);

    type Intro = { x: number; y: number; name: SpriteName; frame: number; vis: boolean };
    function introAt(now: number): Intro {
      const u = (now - t0) / 1000;
      const A0 = M.A[0];
      if (u < 0.15) return { x: -M.catW, y: M.ground, name: "run", frame: 0, vis: false };
      if (u < 0.85) {
        const k = (u - 0.15) / 0.7;
        const e = 1 - Math.pow(1 - k, 2.2);
        return { x: lerp(-M.catW * 0.4, M.xJump, e), y: M.ground, name: "run", frame: Math.floor(u * 12) % 8, vis: true };
      }
      if (u < 1.2) {
        const k = (u - 0.85) / 0.35;
        const e = easeInOut(k);
        return { x: lerp(M.xJump, A0.x, e), y: lerp(M.ground, A0.y, e) - Math.sin(Math.PI * k) * M.catW * 0.45, name: "jump", frame: jumpFrame(k), vis: true };
      }
      introDone = true;
      return { x: A0.x, y: A0.y, name: "idle", frame: 0, vis: true };
    }

    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      if (document.hidden || t0 < 0) return;
      const s = window.scrollY;
      if (s !== lastS) dir = s > lastS ? 1 : -1;
      lastS = s;
      const { a, dep, A } = M;

      let i = 0;
      while (i < F && s >= a[i + 1]) i++;
      let t = 0;
      let to = i;
      if (i < F && s > dep[i]) {
        t = clamp((s - dep[i]) / (a[i + 1] - dep[i]));
        to = i + 1;
      }
      const flying = t > 0 && t < 1;
      const intro = !introDone ? introAt(now) : null;

      // 到着の検知(歩き・フッターの合図)
      const perchedK = flying ? -1 : t >= 1 ? to : i;
      if (perchedK !== prevK) {
        if (perchedK >= 0) {
          arrivedAt = now;
          walk.k = perchedK;
          walk.off = 0;
          walk.active = perchedK >= 1 && perchedK < F;
          walk.start = now + 350;
          walk.dx = (A[perchedK].x > M.vw * 0.55 ? -1 : 1) * Math.min(44, M.catW * 0.55);
        } else {
          walk.active = false;
        }
        prevK = perchedK;
      }

      const catAnchor = (k: number): Pt =>
        k === 0 && intro ? { x: intro.x, y: intro.y } : { x: A[k].x + (walk.k === k ? walk.off : 0), y: A[k].y };

      let fx: number, fy: number;
      let name: SpriteName = "idle";
      let frame = 0;
      let face = 1;
      let vis = true;

      if (flying) {
        const p0 = catAnchor(i);
        const p1 = A[to];
        const e = easeInOut(t);
        const arc = Math.min(110, 60 + Math.abs(p1.y - p0.y) * 0.08);
        const swing = (i % 2 ? -1 : 1) * Math.min(30, M.vw * 0.07) * Math.sin(Math.PI * t);
        fx = lerp(p0.x, p1.x, e) + swing;
        fy = lerp(p0.y, p1.y, e) - Math.sin(Math.PI * t) * arc;
        const mv = (p1.x - p0.x + swing * 0.2) * dir;
        face = Math.abs(p1.x - p0.x) < 6 ? (i % 2 ? -1 : 1) : mv < 0 ? -1 : 1;
        name = "jump";
        frame = jumpFrame(t);
        if (intro && i === 0) vis = intro.vis;
      } else {
        const k = perchedK;
        const p = catAnchor(k);
        fx = p.x;
        fy = p.y;
        if (k === 0 && intro) {
          name = intro.name;
          frame = intro.frame;
          vis = intro.vis;
        } else if (hop >= 0 && k !== F && now - hop < 650) {
          const u = (now - hop) / 650;
          fy -= Math.sin(Math.PI * u) * M.catW * 0.7;
          name = "jump";
          frame = jumpFrame(u);
        } else if (walk.active && k === walk.k && now >= walk.start) {
          const u = (now - walk.start) / 900;
          if (u < 1) {
            walk.off = walk.dx * easeInOut(u);
            fx = A[k].x + walk.off;
            name = "walk";
            frame = Math.floor((now - walk.start) / 125) % 8;
            face = walk.dx < 0 ? -1 : 1;
          } else {
            walk.off = walk.dx;
            walk.active = false;
            fx = A[k].x + walk.off;
          }
        } else if (k === F) {
          if (now - arrivedAt < 450) {
            name = "jump";
            frame = 3;
          } else if (now - lastActive > SLEEP_AFTER) {
            name = "peek";
            frame = 0;
          } else if (poke >= 0 && now - poke < 800) {
            name = "peek";
            frame = [3, 2, 3, 2, 3, 2][Math.floor((now - poke) / 130) % 6];
          } else {
            name = "peek";
            frame = PEEK_SEQ[Math.floor(now / 380) % PEEK_SEQ.length];
          }
        } else if (now - lastActive > SLEEP_AFTER) {
          name = "sleep";
          frame = Math.floor(now / 900) % 4;
        } else {
          name = "idle";
          frame = IDLE_SEQ[Math.floor(now / 330) % IDLE_SEQ.length];
        }
      }

      const vy = fy - s;
      if (!vis || vy < -M.catW * 2 || vy > M.vh + M.catW) {
        cat.style.visibility = "hidden";
        return;
      }
      cat.style.visibility = "visible";
      show(name, frame);
      const left = fx - M.catW / 2;
      const top = fy - SPRITES[name].foot * M.catW;
      cat.style.transform = `translate3d(${left}px,${top}px,0) scaleX(${face})`;
    }

    function onScroll() {
      const s = window.scrollY;
      lastActive = performance.now();
      updateLogo(s);
      const span = Math.max(1, M.a[F - 1] - M.a[1]);
      const pr = clamp((s - M.a[1] + M.vh * 0.1) / span);
      pFill.style.transform = `scaleX(${pr})`;
      pA.classList.toggle("on", pr < 0.5);
      pB.classList.toggle("on", pr >= 0.5);
    }

    const wake = () => (lastActive = performance.now());
    const tap = (e: Event) => {
      e.preventDefault();
      const now = performance.now();
      lastActive = now;
      if (reduce) return;
      if (prevK === F) poke = now;
      else hop = now;
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") tap(e);
    };

    /* ---------------- init ---------------- */
    let ctx: gsap.Context | undefined;
    let ro: ResizeObserver | undefined;
    let timer = 0;
    let disposed = false;
    let lastW = 0;

    const init = async () => {
      gsap.registerPlugin(ScrollTrigger);
      await document.fonts.ready;
      if (disposed) return;
      measure();
      lastW = M.vw;
      updateLogo(window.scrollY);
      onScroll();

      ctx = gsap.context(() => {
        if (reduce) {
          gsap.set([".lt", "[data-fade]"], { opacity: 1 });
          cat.style.visibility = "visible";
          show("idle", 0);
          const A0 = M.A[0];
          cat.style.transform = `translate3d(${A0.x - M.catW / 2}px,${A0.y - SPRITES.idle.foot * M.catW}px,0)`;
          return;
        }

        // 0〜1.2秒: 文字が55msずつ立ち上がり、輪郭線が追いつく
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(".vl", { scaleY: 0 }, { scaleY: 1, duration: 1, stagger: 0.08, ease: "power3.out" }, 0)
          .fromTo(ground, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.out" }, 0.1)
          .fromTo(letters, { opacity: 0, y: M.fs * 0.5, skewX: -10 }, { opacity: 1, y: 0, skewX: 0, duration: 0.75, stagger: 0.055 }, 0)
          .from(".lt .g1", { x: -M.fs * 0.5, duration: 0.8, stagger: 0.055 }, 0.1)
          .from(".lt .g2", { x: -M.fs * 0.9, duration: 0.9, stagger: 0.055 }, 0.16)
          .fromTo("[data-fade]", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.7);
        t0 = performance.now();

        // プレビュー: マスクを開きながら奥行きのあるレイヤーを揃える
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          const mask = card.querySelector("[data-mask]");
          const back = card.querySelector('[data-layer="back"]');
          const main = card.querySelector('[data-layer="main"]');
          const chip = card.querySelector('[data-layer="chip"]');
          const st = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 90%", end: "top 25%", scrub: 0.5 }, defaults: { ease: "none" } });
          st.fromTo(mask, { clipPath: "inset(26% 18% 0% 18% round 30px 30px 0px 0px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px 22px 0px 0px)" }, 0)
            .fromTo(back, { y: 90, x: -36, rotation: -15, scale: 0.88 }, { y: 0, x: 0, rotation: -6, scale: 1 }, 0)
            .fromTo(main, { y: 150, scale: 0.9 }, { y: 0, scale: 1 }, 0)
            .fromTo(chip, { y: -50, x: 34, rotation: 16, opacity: 0 }, { y: 0, x: 0, rotation: 4, opacity: 1 }, 0.1);
        });
      });

      cat.style.visibility = reduce ? "visible" : "hidden";
      if (!reduce) raf = requestAnimationFrame(tick);

      ro = new ResizeObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          const w = root.clientWidth;
          measure();
          updateLogo(window.scrollY);
          onScroll();
          if (w !== lastW) ScrollTrigger.refresh();
          lastW = w;
        }, 120);
      });
      ro.observe(document.body);
    };

    init();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", wake, { passive: true });
    window.addEventListener("pointermove", wake, { passive: true });
    window.addEventListener("keydown", wake);
    cat.addEventListener("pointerdown", tap);
    cat.addEventListener("keydown", key);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      ro?.disconnect();
      ctx?.revert();
      ScrollTrigger.getAll().forEach((s) => s.kill());
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("keydown", wake);
      cat.removeEventListener("pointerdown", tap);
      cat.removeEventListener("keydown", key);
    };
  }, []);

  return null;
}
