"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const onMouseEnterLink = () => {
      cursor.style.transform += " scale(0)";
      follower.style.width = "64px";
      follower.style.height = "64px";
      follower.style.borderColor = "#0d0d0d";
    };

    const onMouseLeaveLink = () => {
      follower.style.width = "32px";
      follower.style.height = "32px";
      follower.style.borderColor = "#0d0d0d";
    };

    let rafId: number;
    const animate = () => {
      followerX += (mouseX - followerX) * 0.1;
      followerY += (mouseY - followerY) * 0.1;
      follower.style.transform = `translate(${followerX - 16}px, ${followerY - 16}px)`;
      rafId = requestAnimationFrame(animate);
    };

    const links = document.querySelectorAll("a, button");
    links.forEach(el => {
      el.addEventListener("mouseenter", onMouseEnterLink);
      el.addEventListener("mouseleave", onMouseLeaveLink);
    });

    window.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[#0d0d0d] rounded-full pointer-events-none z-[9999] transition-transform duration-75"
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 border border-[#0d0d0d] rounded-full pointer-events-none z-[9998] transition-[width,height] duration-300"
        style={{ transition: "width 0.3s, height 0.3s" }}
      />
    </>
  );
}
