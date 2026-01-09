"use client";

import { useEffect, useRef, useState } from "react";
import rough from "roughjs";

export default function RoughDivider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 200, height: 800 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    if (!svgRef.current || dimensions.height === 0) return;

    const svg = svgRef.current;
    const rc = rough.svg(svg);

    // Clear previous drawings
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    const { width, height } = dimensions;
    const centerX = width / 2;
    const amplitude = width * 0.35;
    const frequency = 2.5;

    // Generate wave points
    const wavePoints: [number, number][] = [];
    for (let i = 0; i <= 100; i++) {
      const y = (i / 100) * height;
      const x =
        centerX + Math.sin((i / 100) * Math.PI * frequency * 2) * amplitude;
      wavePoints.push([x, y]);
    }

    // 1. BROWN fill: brown comes from LEFT panel, fills from wave to LEFT edge
    let brownPath = `M 0 0 `; // Start top-left
    for (const [x, y] of wavePoints) {
      brownPath += `L ${x} ${y} `;
    }
    brownPath += `L 0 ${height} Z`; // Close along left edge

    const brownShape = rc.path(brownPath, {
      fill: "#2d2318",
      fillStyle: "solid",
      stroke: "none",
      roughness: 0,
    });
    svg.appendChild(brownShape);

    // 2. CREAM fill: cream comes from RIGHT panel, fills from wave to RIGHT edge
    let creamPath = `M ${width} 0 `; // Start top-right
    for (const [x, y] of wavePoints) {
      creamPath += `L ${x} ${y} `;
    }
    creamPath += `L ${width} ${height} Z`; // Close along right edge

    const creamShape = rc.path(creamPath, {
      fill: "#f8f7f4",
      fillStyle: "solid",
      stroke: "none",
      roughness: 0,
    });
    svg.appendChild(creamShape);

    // 3. BLACK hand-drawn wave LINE on top
    const waveLine = rc.curve(wavePoints, {
      stroke: "#000000",
      strokeWidth: 2.5,
      roughness: 1.5,
      bowing: 1,
    });
    svg.appendChild(waveLine);
  }, [dimensions]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute left-1/2 top-0 z-20 hidden h-full w-48 -translate-x-1/2 lg:block"
    >
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="h-full w-full"
      />
    </div>
  );
}
