import React, { useEffect } from "react";
import { useMousePosition } from "../../hooks/useMousePosition";

interface GlowCursorProps {
  primaryColor?: string;
  secondaryColor?: string;
  glowSize?: number;
  dotSize?: number;
  showTrail?: boolean;
}

const GlowCursor: React.FC<GlowCursorProps> = ({
  primaryColor = "#8b5cf6",
  secondaryColor = "#7c3aed",
  glowSize = 300,
  dotSize = 12,
  showTrail = true,
}) => {
  const mousePosition = useMousePosition();

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = "none";
    document.documentElement.style.cursor = "none";

    // Add cursor: none to all interactive elements
    const style = document.createElement("style");
    style.innerHTML = `
      * {
        cursor: none !important;
      }
      a, button, input, textarea, select, [role="button"] {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      // Cleanup: restore default cursor
      document.body.style.cursor = "auto";
      document.documentElement.style.cursor = "auto";
      document.head.removeChild(style);
    };
  }, []);

  return (
    <>
      {/* Main Glow - Largest Layer */}
      <div
        className="fixed pointer-events-none z-[9999] transition-all duration-500 ease-out"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          width: `${glowSize}px`,
          height: `${glowSize}px`,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${primaryColor}30 0%, ${secondaryColor}20 30%, transparent 70%)`,
          filter: "blur(40px)",
          opacity: 0.8,
        }}
      />

      {/* Secondary Glow - Medium Layer */}
      <div
        className="fixed pointer-events-none z-[9999] transition-all duration-300 ease-out"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          width: `${glowSize * 0.6}px`,
          height: `${glowSize * 0.6}px`,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${primaryColor}50 0%, ${secondaryColor}30 40%, transparent 70%)`,
          filter: "blur(25px)",
          opacity: 0.9,
        }}
      />

      {/* Inner Ring */}
      <div
        className="fixed pointer-events-none z-[9999] transition-all duration-150 ease-out"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          width: `${dotSize * 3}px`,
          height: `${dotSize * 3}px`,
          transform: "translate(-50%, -50%)",
          border: `2px solid ${primaryColor}`,
          borderRadius: "50%",
          opacity: 0.6,
        }}
      />

      {/* Core Dot with Gradient */}
      <div
        className="fixed pointer-events-none z-[10000] transition-all duration-100 ease-out"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          transform: "translate(-50%, -50%)",
          background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
          borderRadius: "50%",
          boxShadow: `0 0 20px ${primaryColor}, 0 0 40px ${secondaryColor}`,
        }}
      />

      {/* Trailing Effect (Optional) */}
      {showTrail && (
        <div
          className="fixed pointer-events-none z-[9998] transition-all duration-700 ease-out"
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
            width: `${glowSize * 0.8}px`,
            height: `${glowSize * 0.8}px`,
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, ${secondaryColor}15 0%, transparent 60%)`,
            filter: "blur(30px)",
            opacity: 0.5,
          }}
        />
      )}
    </>
  );
};

export default GlowCursor;
