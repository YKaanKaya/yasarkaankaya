import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

export default function NotFound() {
  return (
    <div className="retro-profile retro-minimal-profile" style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>
      <header className="retro-nav-shell">
        <div className="retro-container retro-nav">
          <Link href="/" className="retro-brand" aria-label="Kaan Kaya, back to home">
            <span className="retro-brand-disc">KK</span>
            <span>
              <strong>Kaan Kaya</strong>
              <small>DATA SCIENTIST · APPLIED AI</small>
            </span>
          </Link>
          <Link href="/#projects" className="retro-nav-contact">
            Browse case files <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main
        style={{
          flex: 1,
          display: "grid",
          alignItems: "center",
          paddingBlock: "clamp(4rem, 10vw, 8rem)",
        }}
      >
        <div className="retro-container">
          <div
            style={{
              maxWidth: "760px",
              padding: "clamp(2rem, 5vw, 3.6rem)",
              border: "3px solid var(--retro-navy)",
              background: "var(--retro-paper)",
              boxShadow: "10px 10px 0 var(--retro-orange)",
            }}
          >
            <p className="retro-instrument-label" style={{ color: "var(--retro-burnt)" }}>
              SIGNAL LOST · ERROR 404
            </p>
            <h1
              style={{
                marginTop: "0.9rem",
                font: '590 clamp(2.6rem, 5.5vw, 4.8rem)/0.95 "Fraunces Variable", Georgia, serif',
                letterSpacing: "-0.045em",
              }}
            >
              That frequency isn&apos;t <em style={{ color: "var(--retro-burnt)", fontWeight: 380 }}>on the dial.</em>
            </h1>
            <p
              style={{
                marginTop: "1.25rem",
                color: "var(--retro-muted)",
                fontSize: "1.02rem",
                lineHeight: 1.65,
              }}
            >
              The page or case file you requested may have moved. Tune back to the main portfolio or jump straight into the public technical case studies.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem 1.6rem", marginTop: "2rem", alignItems: "center" }}>
              <Link href="/" className="retro-button retro-button-primary" style={{ borderColor: "var(--retro-navy)" }}>
                <ArrowLeft aria-hidden="true" /> Return to homepage
              </Link>
              <Link href="/#projects" className="retro-text-link">
                Explore public work <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
