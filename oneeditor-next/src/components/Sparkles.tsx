"use client"

import type { CSSProperties } from "react"
import { useEffect, useId, useMemo, useState } from "react"
import Particles, { initParticlesEngine } from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"

type SparklesProps = {
  className?: string
  size?: number
  minSize?: number | null
  density?: number
  speed?: number
  minSpeed?: number | null
  opacity?: number
  opacitySpeed?: number
  minOpacity?: number | null
  color?: string
  background?: string
  style?: CSSProperties
}

export function Sparkles({
  className,
  size = 1,
  minSize = null,
  density = 800,
  speed = 1,
  minSpeed = null,
  opacity = 1,
  opacitySpeed = 3,
  minOpacity = null,
  color = "#FFFFFF",
  background = "transparent",
  style,
}: SparklesProps) {
  const [isReady, setIsReady] = useState(false)
  const id = useId()

  useEffect(() => {
    let mounted = true

    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => {
      if (mounted) {
        setIsReady(true)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: background,
        },
      },
      fullScreen: {
        enable: false,
        zIndex: 1,
      },
      fpsLimit: 60,
      particles: {
        color: {
          value: [color, "#F0A500"],
        },
        move: {
          enable: true,
          direction: "none" as const,
          speed: {
            min: minSpeed ?? speed / 10,
            max: speed * 0.6,
          },
          straight: false,
          outModes: {
            default: "bounce" as const,
          },
        },
        number: {
          value: Math.max(Math.round(density * 1.2), 1),
        },
        opacity: {
          value: {
            min: minOpacity ?? opacity / 10,
            max: opacity,
          },
          animation: {
            enable: true,
            sync: false,
            speed: opacitySpeed,
          },
        },
        size: {
          value: {
            min: minSize ?? size / 2.5,
            max: size,
          },
        },
      },
      interactivity: {
        detectsOn: "window" as const,
        events: {},
        modes: {},
      },
      detectRetina: false,
    }),
    [background, color, density, minOpacity, minSize, minSpeed, opacity, opacitySpeed, size, speed]
  )

  if (!isReady) {
    return null
  }

  return (
    <Particles
      id={id}
      options={options}
      className={className}
      style={style}
    />
  )
}
