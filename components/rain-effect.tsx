"use client"

import { useEffect, useState } from "react"

interface RainDrop {
  id: number
  left: number
  animationDuration: number
  height: number
  delay: number
  opacity: number
  type: "normal" | "heavy" | "mist"
}

export function RainEffect() {
  const [rainDrops, setRainDrops] = useState<RainDrop[]>([])

  useEffect(() => {
    const drops: RainDrop[] = []

    for (let i = 0; i < 300; i++) {
      let type: "normal" | "heavy" | "mist"

      if (i < 200) {
        type = "normal"
      } else if (i < 250) {
        type = "heavy"
      } else {
        type = "mist"
      }

      drops.push({
        id: i,
        left: Math.random() * 100,
        animationDuration:
          type === "heavy"
            ? Math.random() * 1.5 + 1 // 1-2.5s for heavy drops
            : type === "mist"
              ? Math.random() * 4 + 3 // 3-7s for mist
              : Math.random() * 2 + 1.5, // 1.5-3.5s for normal
        height:
          type === "heavy"
            ? Math.random() * 150 + 100 // 100-250px for heavy
            : type === "mist"
              ? Math.random() * 60 + 40 // 40-100px for mist
              : Math.random() * 120 + 80, // 80-200px for normal
        delay: Math.random() * 6,
        opacity:
          type === "heavy"
            ? Math.random() * 0.4 + 0.6 // 0.6-1.0 for heavy
            : type === "mist"
              ? Math.random() * 0.3 + 0.2 // 0.2-0.5 for mist
              : Math.random() * 0.5 + 0.4, // 0.4-0.9 for normal
        type,
      })
    }

    setRainDrops(drops)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {rainDrops.map((drop) => (
        <div
          key={drop.id}
          className={`rain-drop${drop.type === "heavy" ? "-heavy" : drop.type === "mist" ? "-mist" : ""}`}
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            animationDuration: `${drop.animationDuration}s`,
            animationDelay: `${drop.delay}s`,
            opacity: drop.opacity,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/5 via-transparent to-blue-800/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-700/5 to-transparent pointer-events-none" />

      <div
        className="absolute top-1/4 left-1/4 w-1 h-1 bg-blue-200 rounded-full sparkle"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-300 rounded-full sparkle"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-blue-200 rounded-full sparkle"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-blue-300 rounded-full sparkle"
        style={{ animationDelay: "3s" }}
      />
    </div>
  )
}
