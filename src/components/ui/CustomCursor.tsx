import React, { useState, useEffect } from "react";
import { useMousePosition } from "../../hooks/useMousePosition";

interface CustomCursorProps {
  color?: string;
  size?: number;
  trailingSpeed?: number;
}

const CustomCursor: React.FC<CustomCursorProps> = ({
  color = "139, 92, 246",
  size = 20,
  trailingSpeed = 8,
}) => {
  const mousePosition = useMousePosition();
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const animate = () => {
      setCursorPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) / trailingSpeed,
        y: prev.y + (mousePosition.y - prev.y) / trailingSpeed,
      }));
    };

    const rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [mousePosition, trailingSpeed]);

  useEffect(() => {
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.classList.contains("cursor-hover")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Inner Dot */}
      <div
        className="fixed pointer-events-none z-[9999] mix-blend-difference transition-transform duration-100"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          width: `${size / 2}px`,
          height: `${size / 2}px`,
          backgroundColor: `rgb(${color})`,
          borderRadius: "50%",
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.5 : 1})`,
        }}
      />

      {/* Outer Circle */}
      <div
        className="fixed pointer-events-none z-[9998] border-2 rounded-full transition-all duration-300"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
          width: `${isHovering ? size * 2 : size}px`,
          height: `${isHovering ? size * 2 : size}px`,
          borderColor: `rgba(${color}, 0.5)`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 1.5 : 1})`,
        }}
      />
    </>
  );
};

export default CustomCursor;
