"use client"

import { useEffect, useRef } from "react"
import Lottie, { type LottieRefCurrentProps } from "lottie-react"
import { useReducedMotion } from "framer-motion"
import platformFlow from "@/public/animations/platform-flow.json"
import predictiveForecast from "@/public/animations/predictive-forecast.json"
import shapAttribution from "@/public/animations/shap-attribution.json"
import causalGraph from "@/public/animations/causal-graph.json"

const animations = {
  platform: platformFlow,
  predictive: predictiveForecast,
  shap: shapAttribution,
  causal: causalGraph,
} as const

export type CapabilityKind = "self-healing" | keyof typeof animations

function SelfHealingLoopVisual({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="retro-capability-visual retro-selfheal-visual" aria-hidden="true">
      <svg viewBox="0 0 380 212" preserveAspectRatio="xMidYMid meet" role="presentation" focusable="false">
        {/* Input multimodal telemetry block */}
        <rect className="retro-art-soft" x="16" y="34" width="84" height="106" rx="4" />
        <text x="26" y="53" className="retro-svg-tag">SIGNALS</text>
        <circle className="retro-art-fill" cx="30" cy="72" r="4" />
        <path className="retro-art-line" d="M40 72h48" />
        <circle className="retro-art-fill" cx="30" cy="94" r="4" />
        <path className="retro-art-line" d="M40 94h38" />
        <circle className="retro-art-soft" cx="30" cy="116" r="4" />
        <path className="retro-art-line" d="M40 116h44" />

        {/* Forward feed into AgentCore runtime */}
        <path
          className={`retro-art-line ${reduceMotion ? "" : "retro-loop-dash"}`}
          d="M100 87h36m-7-6 7 6-7 6"
        />

        {/* Central Strands / AgentCore execution hub */}
        <rect className="retro-art-soft" x="138" y="28" width="110" height="118" rx="6" />
        <text x="150" y="48" className="retro-svg-tag">AGENTCORE</text>
        <circle
          className={`retro-art-fill ${reduceMotion ? "" : "retro-loop-pulse"}`}
          cx="193"
          cy="90"
          r="24"
        />
        <circle className="retro-art-soft" cx="193" cy="90" r="10" />
        <path className="retro-art-line" d="M193 60v10M193 110v10M163 90h10M213 90h10" />
        <text x="153" y="135" className="retro-svg-sub">STRANDS LOOP</text>

        {/* Forward feed to Verifier / Gate */}
        <path
          className={`retro-art-line ${reduceMotion ? "" : "retro-loop-dash"}`}
          d="M248 87h34m-7-6 7 6-7 6"
        />

        {/* Verifier & Output Gate */}
        <rect className="retro-art-soft" x="284" y="34" width="80" height="106" rx="4" />
        <text x="295" y="53" className="retro-svg-tag">VERIFY</text>
        <rect className="retro-art-fill" x="296" y="65" width="14" height="14" rx="2" />
        <path className="retro-art-line" d="m299 72 3 3 6-6M316 72h36" />
        <rect className="retro-art-fill" x="296" y="89" width="14" height="14" rx="2" />
        <path className="retro-art-line" d="m299 96 3 3 6-6M316 96h30" />
        <rect className="retro-art-soft" x="296" y="113" width="14" height="14" rx="2" />
        <path className="retro-art-line" d="M316 120h34" />

        {/* Self-healing feedback return rail underneath */}
        <path
          className={`retro-art-line ${reduceMotion ? "" : "retro-loop-return"}`}
          d="M324 140v48H193v-42"
        />
        <path className="retro-art-line" d="m187 153 6-7 6 7" />
        <rect className="retro-art-fill" x="201" y="174" width="114" height="24" rx="3" />
        <text x="258" y="189" textAnchor="middle" className="retro-svg-pill">SELF-HEAL &amp; RETRY</text>
      </svg>
    </div>
  )
}

export function CapabilityAnimation({ kind }: { kind: CapabilityKind }) {
  const lottieRef = useRef<LottieRefCurrentProps>(null)
  const shouldReduceMotion = Boolean(useReducedMotion())

  const lottieKind = kind === "self-healing" ? null : kind
  const animationData = lottieKind ? animations[lottieKind] : null

  useEffect(() => {
    const player = lottieRef.current
    if (!player || !animationData) return

    if (shouldReduceMotion) {
      player.goToAndStop(animationData.op - 1, true)
      return
    }

    player.goToAndPlay(animationData.ip, true)
  }, [animationData, shouldReduceMotion])

  if (kind === "self-healing" || !animationData) {
    return <SelfHealingLoopVisual reduceMotion={shouldReduceMotion} />
  }

  const handleDOMLoaded = () => {
    const player = lottieRef.current
    if (!player) return

    if (shouldReduceMotion) {
      player.goToAndStop(animationData.op - 1, true)
      return
    }

    player.goToAndPlay(animationData.ip, true)
  }

  return (
    <div className="retro-capability-visual" aria-hidden="true">
      <Lottie
        key={kind}
        lottieRef={lottieRef}
        animationData={animationData}
        autoplay={!shouldReduceMotion}
        loop={false}
        onDOMLoaded={handleDOMLoaded}
        rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  )
}
