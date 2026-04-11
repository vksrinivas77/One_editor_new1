"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import { useState } from "react"

interface PricingPlan {
  id: string
  name: string
  price: string
  featured?: boolean
  description?: string
  features: string[]
  icon?: string
}

export function FlipCard({ data }: { data: PricingPlan }) {
  const [isFlipped, setIsFlipped] = useState(false)

  const sharedCard: CSSProperties = {
    position: "absolute",
    width: "100%",
    height: "100%",
    backfaceVisibility: "hidden",
    borderRadius: "20px",
    color: "white",
    overflow: "hidden",
    background: data.featured
      ? "linear-gradient(180deg, rgba(240,165,0,0.14), rgba(22,24,36,0.96))"
      : "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(18,20,32,0.96))",
    border: `1px solid ${data.featured ? "rgba(240,165,0,0.55)" : "var(--border)"}`,
    boxShadow: data.featured
      ? "0 18px 44px rgba(240,165,0,0.16)"
      : "0 14px 36px rgba(0,0,0,0.18)",
  }

  const contentStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    padding: "32px 28px 92px",
  }

  return (
    <div
      style={{
        perspective: "1200px",
        width: "100%",
        height: "440px",
      }}
    >
      <div
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
        onClick={() => setIsFlipped((value) => !value)}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.65s ease",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          cursor: "pointer",
        }}
      >
        <div style={sharedCard}>
          <div style={contentStyle}>
            {data.featured && (
              <div
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  background: "rgba(255, 209, 102, 0.14)",
                  color: "var(--gold-light)",
                  padding: "8px 14px",
                  borderRadius: "999px",
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  border: "1px solid rgba(255, 209, 102, 0.22)",
                }}
              >
                Most popular
              </div>
            )}

            <div style={{ textAlign: "center", marginTop: 8 }}>
              {data.icon && (
                <div style={{ fontSize: "1.9rem", marginBottom: 12 }}>{data.icon}</div>
              )}
              <h3
                style={{
                  fontSize: "1.35rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: data.featured ? "var(--gold-light)" : "var(--white)",
                }}
              >
                {data.name}
              </h3>
            </div>

            <div style={{ textAlign: "center", marginTop: 18 }}>
              <div
                style={{
                  fontSize: "3rem",
                  fontWeight: 300,
                  color: data.featured ? "var(--gold-light)" : "var(--white)",
                }}
              >
                Rs. {data.price}
              </div>

              <p
                style={{
                  fontSize: "0.88rem",
                  color: "var(--muted)",
                  marginTop: 6,
                }}
              >
                per month
              </p>
            </div>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "22px 0 0",
                display: "flex",
                flexDirection: "column",
                gap: 11,
              }}
            >
              {data.features.slice(0, 4).map((feature, index) => (
                <li
                  key={index}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                    fontSize: "0.93rem",
                    color: "var(--white)",
                  }}
                >
                  <span style={{ color: "var(--gold-light)" }}>+</span>
                  {feature}
                </li>
              ))}
            </ul>

            <div
              style={{
                position: "absolute",
                left: 20,
                right: 20,
                bottom: 18,
              }}
            >
              <Link
                href="/#contact"
                className="btn btn-primary"
                onClick={(event) => event.stopPropagation()}
                style={{ width: "100%" }}
              >
                Get started
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{
            ...sharedCard,
            transform: "rotateY(180deg)",
          }}
        >
          <div style={contentStyle}>
            <h3
              style={{
                fontSize: "1.1rem",
                marginBottom: 18,
                textTransform: "uppercase",
                color: "var(--gold-light)",
                letterSpacing: "0.12em",
              }}
            >
              Everything included
            </h3>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                overflow: "auto",
                paddingRight: 4,
              }}
            >
              {data.features.map((feature, index) => (
                <li
                  key={index}
                  style={{
                    display: "flex",
                    gap: 10,
                    fontSize: "0.92rem",
                    color: "var(--white)",
                  }}
                >
                  <span style={{ color: "var(--gold-light)" }}>+</span>
                  {feature}
                </li>
              ))}
            </ul>

            <div
              style={{
                position: "absolute",
                left: 20,
                right: 20,
                bottom: 18,
              }}
            >
              <Link
                href="/#contact"
                className="btn btn-primary"
                onClick={(event) => event.stopPropagation()}
                style={{ width: "100%" }}
              >
                Book audit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
