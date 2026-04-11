"use client"

import { useState } from "react"

interface TabItem {
  id: string
  label: string
  icon?: string
  title: string
  desc: string
  features: string[]
}

export function AnimatedTabs({ tabs }: { tabs: TabItem[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0].id)

  return (
    <div style={{ width: "100%" }}>
      {/* Tabs List */}
      <div
        style={{
          display: "flex",
          gap: 12,
          borderBottom: "1px solid var(--border)",
          marginBottom: 48,
          overflowX: "auto",
          paddingBottom: 16,
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              position: "relative",
              padding: "12px 24px",
              background: "transparent",
              border: "none",
              color: activeTab === tab.id ? "var(--gold)" : "var(--muted)",
              fontSize: "0.95rem",
              fontFamily: "var(--font-display)",
              letterSpacing: "0.05em",
              cursor: "pointer",
              transition: "all 0.3s ease",
              whiteSpace: "nowrap",
            }}
          >
            {tab.icon && <span style={{ marginRight: 8 }}>{tab.icon}</span>}
            {tab.label}

            {/* Animated underline */}
            {activeTab === tab.id && (
              <div
                style={{
                  position: "absolute",
                  bottom: -16,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: "linear-gradient(90deg, var(--gold), transparent)",
                  animation: "slideIn 0.4s ease-out",
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tabs.map((tab) => (
        activeTab === tab.id && (
          <div
            key={tab.id}
            style={{
              animation: "fadeInUp 0.5s ease-out",
              display: "grid",
              gap: 32,
            }}
          >
            <div>
              <h2 style={{ fontSize: "2rem", marginBottom: 16 }}>
                {tab.icon && <span style={{ marginRight: 12 }}>{tab.icon}</span>}
                {tab.title}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: 600, marginBottom: 32 }}>{tab.desc}</p>

              {/* Features Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
                {tab.features.map((feature, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "16px",
                      background: "rgba(240,165,0,0.05)",
                      border: "1px solid rgba(240,165,0,0.2)",
                      borderRadius: "8px",
                      animation: `fadeInUp 0.5s ease-out ${i * 0.1}s backwards`,
                    }}
                  >
                    <span style={{ fontSize: "1.5rem", color: "var(--gold)", flexShrink: 0 }}>✓</span>
                    <span style={{ fontSize: "0.95rem" }}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      ))}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            width: 0;
            opacity: 0;
          }
          to {
            width: 100%;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
