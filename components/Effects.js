"use client";
import { useEffect } from "react";

// scroll progress, reveal-on-scroll, custom cursor (all DOM-light, no extra deps)
export default function Effects() {
  useEffect(() => {
    const prog = document.getElementById("prog");
    const onScroll = () => {
      const m = document.body.scrollHeight - innerHeight;
      if (prog && m > 0) prog.style.width = (scrollY / m) * 100 + "%";
    };
    addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rev").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(el); });

    const cur = document.getElementById("cur");
    const shot = document.getElementById("shot");
    const onMove = (e) => {
      if (cur) { cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px"; }
      if (shot) { shot.style.left = e.clientX + "px"; shot.style.top = e.clientY + "px"; }
    };
    addEventListener("mousemove", onMove);
    const grow = document.querySelectorAll("a,.btn,.card");
    const on = () => cur && cur.classList.add("big");
    const off = () => cur && cur.classList.remove("big");
    grow.forEach((el) => { el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off); });

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("mousemove", onMove);
      io.disconnect();
    };
  }, []);
  return (
    <>
      <div id="prog" className="fixed top-0 left-0 h-[3px] w-0 bg-lime z-[100]" />
      <div id="cur" className="fixed w-4 h-4 rounded-full bg-lime pointer-events-none z-[200] mix-blend-difference -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-200" />
    </>
  );
}
