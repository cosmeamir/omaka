"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const glowFilter = `
  <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="6" result="coloredBlur" />
    <feMerge>
      <feMergeNode in="coloredBlur" />
      <feMergeNode in="coloredBlur" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
`;

type NeonCanvasProps = {
  text: string;
  fontFamily: string;
  color: string;
  multicolor: boolean;
  size: { widthCm: string; heightCm: string };
  letterSpacing: number;
  lineHeight: number;
  logoSvg?: string;
  powerOn: boolean;
  background?: string;
  onMeasure?: (payload: { width: number; height: number; ledLengthM: number }) => void;
};

export function NeonCanvas({
  text,
  fontFamily,
  color,
  multicolor,
  size,
  letterSpacing,
  lineHeight,
  logoSvg,
  powerOn,
  background,
  onMeasure,
}: NeonCanvasProps) {
  const svgRef = React.useRef<SVGSVGElement>(null);

  React.useEffect(() => {
    if (!svgRef.current) return;

    const svg = svgRef.current;
    let width = 400;
    let height = 200;
    try {
      const bbox = svg.getBBox();
      width = bbox.width || width;
      height = bbox.height || height;
    } catch (error) {
      console.warn("BBox indisponível", error);
    }
    let totalLength = 0;

    svg.querySelectorAll("text").forEach((node) => {
      const length = (node as SVGTextElement).getComputedTextLength();
      totalLength += length;
    });

    svg.querySelectorAll("path").forEach((node) => {
      try {
        const length = (node as SVGPathElement).getTotalLength();
        totalLength += length;
      } catch (error) {
        console.warn("Não foi possível calcular comprimento do path", error);
      }
    });

    const ledLengthM = totalLength / 100;
    onMeasure?.({ width, height, ledLengthM });
  }, [text, logoSvg, letterSpacing, lineHeight, fontFamily, onMeasure]);

  const lines = text.split("\n");

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/60 shadow-[0_30px_120px_rgba(255,93,162,0.2)]"
      aria-live="polite"
    >
      {background ? (
        background.startsWith("data:") ? (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${background})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ) : (
          <Image
            src={background}
            alt="Fundo selecionado"
            fill
            className="object-cover"
            priority
          />
        )
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black" />
      )}
      <div className="absolute inset-0 bg-radial-mask" />
      <AnimatePresence>
        <motion.div
          key={powerOn ? "on" : "off"}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: powerOn ? 1 : 0.2 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 flex items-center justify-center p-8"
        >
          <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            viewBox="0 0 800 600"
          >
            <defs>
              <style>{`
                @import url('https://fonts.googleapis.com/css2?family=${fontFamily.replaceAll(" ", "+")}&display=swap');
              `}</style>
              <g dangerouslySetInnerHTML={{ __html: glowFilter }} />
              {multicolor && (
                <linearGradient id="neon-gradient" gradientTransform="rotate(45)">
                  <stop offset="0%" stopColor="#ff4d8d">
                    <animate attributeName="offset" values="0;1" dur="6s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="50%" stopColor="#4ad5ff">
                    <animate attributeName="offset" values="0.25;0.75" dur="6s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="100%" stopColor="#ffe066">
                    <animate attributeName="offset" values="0.5;1.5" dur="6s" repeatCount="indefinite" />
                  </stop>
                </linearGradient>
              )}
            </defs>
            <g filter="url(#neon-glow)">
              {lines.map((line, index) => (
                <text
                  key={index}
                  x="50%"
                  y={200 + index * 120}
                  fill={powerOn ? (multicolor ? "url(#neon-gradient)" : color) : "#1f2937"}
                  textAnchor="middle"
                  fontFamily={`'${fontFamily.replaceAll("+", " ")}', cursive`}
                  fontSize="120"
                  letterSpacing={`${letterSpacing}px`}
                  style={{
                    dominantBaseline: "middle",
                    lineHeight,
                    textShadow: powerOn
                      ? `0 0 20px ${color}, 0 0 50px ${color}`
                      : "none",
                    transition: "fill 0.4s ease, opacity 0.4s ease",
                  }}
                >
                  {line}
                </text>
              ))}
              {logoSvg && (
                logoSvg.trim().startsWith("<") ? (
                  <g
                    dangerouslySetInnerHTML={{
                      __html: logoSvg.replaceAll(
                        "currentColor",
                        powerOn ? (multicolor ? "url(#neon-gradient)" : color) : "#1f2937",
                      ),
                    }}
                  />
                ) : (
                  <image
                    href={logoSvg}
                    x="200"
                    y="180"
                    width="400"
                    height="220"
                    style={{ filter: powerOn ? `drop-shadow(0 0 25px ${color})` : "none" }}
                  />
                )
              )}
            </g>
          </svg>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
