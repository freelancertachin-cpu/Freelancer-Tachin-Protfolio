import { useEffect, useState, useRef } from "react";

export default function ThreeDCharacter() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [imgSrc, setImgSrc] = useState<string>(
    "https://private-user-images.githubusercontent.com/22714469/403486014-3c4557e7-6392-4928-b8a9-7b2476ef4edd.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3ODAwODI3MTIsIm5iZiI6MTc4MDA4MjQxMiwicGF0aCI6Ii8yMjcxNDQ2OS80MDM0ODYwMTQtM2M0NTU3ZTctNjM5Mi00OTI4LWI4YTktN2IyNDc2ZWY0ZWRkLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjA1MjklMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYwNTI5VDE5MjAxMlomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWE3YzcwNDY4NWRhOTQ4NTUzMWUzYzIwMzBkYzE4OGRkODhiYWYxNTM5MzlhYWNmNTNlNGJmMjkzNDQ2YTIzYzgmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.u5h5mTqH-Dxbdn73UCM5PWOkMqzkXpDLLnTx27wKV88"
  );
  
  // Custom fallback image standard
  const fallbackImg = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgNDrm3ssMuBj_2jdvVrDjsDD_qtJrDgGqh32oU378OMSXSJASm9QiOxJUEvUHM19lGNKnntKv1eEoWC4oAB_qBvU-p82gWzOlebAHnfdTqMZrBcpVZvbRRCnfkqRgfTVgXH6EI2WdV-20Kz2fdpK_4v0TZ3QKNbn3aum-XkmJ6aHIQbqR49oLJuvx7g_g/s320/613737063_122116763583060271_1932556993178885357_n%20(1).jpg";

  const containerRef = useRef<HTMLDivElement>(null);
  
  // smooth animated coordinates using interpolation (lerp)
  const targetCoords = useRef({ x: 0, y: 0 });
  const currentCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate normalized offset from center (-1 to 1)
      const dx = (e.clientX - centerX) / (window.innerWidth / 2);
      const dy = (e.clientY - centerY) / (window.innerHeight / 2);

      // max rotation of 22 degrees
      targetCoords.current = {
        x: Math.min(Math.max(dx * 22, -22), 22),
        y: Math.min(Math.max(dy * 22, -22), 22)
      };
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animId: number;
    const updateLoop = () => {
      // Lerp logic for incredible smoothness
      currentCoords.current.x += (targetCoords.current.x - currentCoords.current.x) * 0.1;
      currentCoords.current.y += (targetCoords.current.y - currentCoords.current.y) * 0.1;

      setCoords({
        x: currentCoords.current.x,
        y: currentCoords.current.y
      });

      animId = requestAnimationFrame(updateLoop);
    };

    updateLoop();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] perspective-[1200px]"
      id="robot-avatar-container"
    >
      {/* Dynamic Glowing Halo */}
      <div 
        className="absolute w-[240px] h-[240px] sm:w-[350px] sm:h-[350px] bg-purple-600/35 rounded-full blur-[80px] pointer-events-none transition-transform duration-500"
        style={{
          transform: `translate3d(${coords.x * 0.3}px, ${coords.y * 0.3}px, -50px)`,
        }}
      />
      <div 
        className="absolute w-[200px] h-[200px] sm:w-[285px] sm:h-[285px] bg-purple-500/20 rounded-full blur-[40px] border border-purple-500/30 inset-auto pointer-events-none"
        style={{
          transform: `translate3d(${coords.x * 0.4}px, ${coords.y * 0.4}px, -20px)`,
        }}
      />

      {/* Main 3D Moving Content */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-75 ease-out select-none preserve-3d cursor-pointer"
        style={{
          transform: `rotateY(${coords.x}deg) rotateX(${-coords.y}deg)`,
        }}
      >
        {/* Shadow Overlay mapping coordinate shift */}
        <div 
          className="absolute inset-0 bg-radial from-purple-500/5 to-transparent pointer-events-none mix-blend-color-dodge transition-opacity"
          style={{
            transform: `translate3d(${-coords.x * 0.6}px, ${-coords.y * 0.6}px, 10px)`
          }}
        />

        {/* Core Image of Character */}
        <img
          src={imgSrc}
          alt="3D Creative Robot Head"
          className="max-w-[85%] max-h-[85%] object-contain select-none pointer-events-none drop-shadow-[0_20px_50px_rgba(155,63,255,0.45)] transition-all duration-300 transform preserve-3d animate-pulse-slow"
          referrerPolicy="no-referrer"
          onError={(e) => {
            console.log("3D primary image error, switching to Blogger portrait fallback");
            if (imgSrc !== fallbackImg) {
              setImgSrc(fallbackImg);
            }
          }}
          style={{
            transform: "translateZ(50px) scale(1.05)",
          }}
        />

        {/* Ambient Overlay border tracking */}
        <div 
          className="absolute inset-[15%] border border-white/5 rounded-[40px] pointer-events-none mix-blend-overlay"
          style={{
            transform: "translateZ(80px)",
          }}
        />
      </div>
    </div>
  );
}
