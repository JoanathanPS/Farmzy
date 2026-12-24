"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";
import { Bill } from "@/components/Bill";
import { EXAMPLE_KG, EXAMPLE_SPLIT } from "@/lib/example";
import { Scene, TALL, WIDE } from "./Scene";
import "./hero.css";

gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin);

const BEATS = [
  {
    title: "A\u00a0hostel needs 40\u00a0kg. A\u00a0hotel,\u00a0120. A\u00a0shop,\u00a025.",
    body: "Each one is too small for a farmer to go looking for.",
  },
  {
    title: "Farmzy adds them up.",
    body: `One order for ${EXAMPLE_KG} kg arrives at the farm gate.`,
  },
  {
    title: "The farmer says yes, or not now.",
    body: "Three farms fill this one together. Then they meet the buyers and agree.",
  },
  {
    title: "Everyone sees where the money goes.",
    body: "Middlemen can stay. Their share is written on the bill.",
  },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const play = (id: "wide" | "tall") => {
        const section = root.current!;
        const scene = section.querySelector<SVGSVGElement>(`[data-scene="${id}"]`)!;
        const all = <T extends Element>(q: string) => gsap.utils.toArray<T>(scene.querySelectorAll(q));
        const beats = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-beat]"));
        const slips = all<SVGGElement>("[data-slip]");
        const loads = all<SVGGElement>("[data-load]");
        const van = scene.querySelector<SVGGElement>("[data-van]")!;
        const count = scene.querySelector("[data-count]")!;
        const board = scene.querySelector("[data-board]")!;
        const fill = scene.querySelector("[data-fill]")!;
        const total = { kg: 0 };
        const showTotal = () => {
          count.textContent = String(Math.round(total.kg));
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: section, start: () => `top ${getComputedStyle(section.querySelector(".hero-stage")!).top}`, end: "bottom bottom", scrub: 0.6 },
        });

        const swap = (from: Element, to: Element, time: number) => {
          tl.to(from, { autoAlpha: 0, y: -10, duration: 0.3 }, time);
          tl.fromTo(to, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, time + 0.3);
        };

        // Dawn turns to day over the whole story.
        tl.to(scene.querySelector("[data-dawn]"), { opacity: 0, duration: 5 }, 0);
        tl.to(scene.querySelector("[data-sun]"), { y: id === "wide" ? -90 : -50, duration: 9 }, 0);

        // 1. Small orders light up in the city.
        swap(section.querySelector("[data-intro]")!, beats[0], 0.8);
        slips.forEach((slip, i) => {
          tl.to(slip, { opacity: 1, duration: 0.15 }, 1.2 + i * 0.4);
          tl.from(slip, { scale: 0, duration: 0.35, ease: "back.out(2)" }, 1.2 + i * 0.4);
        });

        // 2. They travel down the road and join into one order.
        swap(beats[0], beats[1], 2.9);
        let running = 0;
        slips.forEach((slip, i) => {
          const start = 3.1 + i * 0.4;
          tl.to(slip, { motionPath: { path: slip.dataset.path! }, duration: 1.1, ease: "power1.inOut" }, start);
          tl.to(slip, { opacity: 0, scale: 0.4, duration: 0.15 }, start + 1.05);
          running += Number(slip.dataset.kg);
          tl.to(total, { kg: running, duration: 0.3, onUpdate: showTotal }, start + 1.1);
        });
        tl.fromTo(
          board,
          { opacity: 0, scale: 0.6, transformOrigin: "50% 100%" },
          { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" },
          4.05,
        );

        // 3. Three farms fill it, and the buyers' van comes to the farm.
        swap(beats[1], beats[2], 5.4);
        let filled = 0;
        tl.set(fill, { scaleX: 0, transformOrigin: "0% 50%" }, 0);
        loads.forEach((load, i) => {
          const start = 5.8 + i * 0.35;
          tl.fromTo(load, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, start);
          filled += Number(load.dataset.kg);
          tl.to(fill, { scaleX: filled / EXAMPLE_KG, duration: 0.3 }, start + 0.2);
        });
        tl.fromTo(
          all("[data-neighbour]"),
          { opacity: 0, x: 60 },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.25 },
          5.9,
        );
        const size = Number(van.dataset.scale);
        tl.to(van, { opacity: 1, duration: 0.1 }, 5.7);
        tl.fromTo(
          van,
          { scale: size * 0.22 },
          { scale: size, motionPath: { path: van.dataset.path! }, duration: 1.6, ease: "power1.inOut" },
          5.7,
        );

        // 4. The bill unrolls.
        swap(beats[2], beats[3], 7.6);
        tl.fromTo(
          section.querySelector("[data-hero-bill]"),
          { clipPath: "inset(0% 0% 100% 0%)", opacity: 1 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.1, ease: "power1.out" },
          7.9,
        );
        tl.to({}, { duration: 1 });

        return () => {
          count.textContent = String(EXAMPLE_KG);
        };
      };

      const motion = "(prefers-reduced-motion: no-preference)";
      mm.add(`${motion} and (min-aspect-ratio: 4/5)`, () => play("wide"));
      mm.add(`${motion} and (max-aspect-ratio: 7999/10000)`, () => play("tall"));
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-words">
        <div className="hero-step" data-intro>
          <h1 id="hero-title">The buyers come to the farm.</h1>
          <p lang="ta" className="hero-tamil">
            வாங்குபவர்கள் வயலுக்கு வருகிறார்கள்.
          </p>
          <p className="hero-lede">
            Small orders from the city join into one bulk order. The farmer decides whether to sell.
          </p>
          <p className="hero-actions">
            <Link className="btn btn-solid" href="/demand">
              I want to buy
            </Link>
            <Link className="btn btn-plain" href="/farmer">
              I’m a farmer
            </Link>
          </p>
        </div>

        <ol className="hero-beats">
          {BEATS.map((beat) => (
            <li key={beat.title} className="hero-step" data-beat>
              <h2>{beat.title}</h2>
              <p>{beat.body}</p>
            </li>
          ))}
        </ol>
        </div>

        <div className="hero-art">
          <Scene layout={WIDE} />
          <Scene layout={TALL} />
          <div className="hero-bill" data-hero-bill>
            <Bill split={EXAMPLE_SPLIT} kg={EXAMPLE_KG} />
          </div>
        </div>
      </div>
    </section>
  );
}
