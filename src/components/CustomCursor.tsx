import { useState, useEffect } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Gracefully disable on touch screens to follow best accessibility guidelines
    if (typeof window !== "undefined") {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (isTouch) return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setHidden(false);
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Soft elastic trailing transition effect using requestAnimationFrame
  useEffect(() => {
    let animationFrameId: number;
    
    const updateTrail = () => {
      setTrail((prevTrail) => {
        // Damping factor for fluid slide/inertia effect
        const dx = position.x - prevTrail.x;
        const dy = position.y - prevTrail.y;
        return {
          x: prevTrail.x + dx * 0.15,
          y: prevTrail.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position]);

  // Hook hover states on all interactive elements
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInteractive = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.tagName === "SELECT" || 
        target.tagName === "TEXTAREA" || 
        target.tagName === "INPUT" || 
        target.closest("button") || 
        target.closest("a") || 
        target.closest("[role='button']") || 
        target.closest(".cursor-pointer") ||
        target.classList.contains("clickable-element");

      if (isInteractive) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    return () => document.removeEventListener("mouseover", handleMouseOver);
  }, []);

  if (hidden) return null;

  return (
    <>
      {/* Tiny solid dot pointer */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 mix-blend-screen"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate3d(-50%, -50%, 0) scale(${isClicking ? 0.75 : 1})`,
        }}
      />

      {/* Larger soft glowing trailing outline ring */}
      <div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 mix-blend-screen ${
          isHovered 
            ? "w-12 h-12 bg-purple-500/15 border border-purple-400/50 shadow-[0_0_20px_rgba(168,85,247,0.3)] scale-110" 
            : "w-8 h-8 border border-purple-500/30 scale-100"
        }`}
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          transform: `translate3d(-50%, -50%, 0) scale(${isClicking ? 0.85 : 1})`,
        }}
      />
    </>
  );
}
