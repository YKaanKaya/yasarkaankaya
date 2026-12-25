"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, FolderTree, Layers, Play } from "lucide-react"

export function GitHubRepo() {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-3xl font-bold mb-4">Application Architecture &amp; Sandbox Design</h2>
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <h3 className="text-xl font-semibold">PractAI Interactive Sandbox</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Modular client-side challenge runner, editor state manager, and automated metric evaluator.
                </p>
              </div>
              <a
                href="https://practai-8qr1e.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-primary-btn"
              >
                <Play className="h-4 w-4" aria-hidden="true" /> Try Live App <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <FolderTree className="h-4 w-4" aria-hidden="true" /> Module Layout
              </h4>
              <pre className="p-4 rounded-sm bg-[#0c2029] text-[#f3e7c5] overflow-x-auto text-xs font-mono leading-relaxed">
{`src/
├── components/
│   ├── CodeEditor/        # Monaco-backed interactive Python challenge editor
│   ├── ChallengeCard/     # Problem specs, target metrics & dataset previews
│   ├── Playground/        # Free-form experimentation sandbox
│   └── MetricsPanel/      # Real-time RMSE, F1, R² & silhouette feedback
├── challenges/            # Structured curriculum from linear models to NLP & RL
├── services/              # Sandboxed code execution & metric validation pipeline
└── pages/                 # Challenge browser, active arena & progress tracker`}
              </pre>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-border bg-background">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Layers className="h-4 w-4" aria-hidden="true" /> Challenge &amp; Dataset Contract
                </h4>
                <p className="text-sm text-muted-foreground">
                  Every challenge defines deterministic train/validation splits, starter scaffolding, and explicit metric thresholds so learners practice realistic model validation rather than fill-in-the-blank quizzes.
                </p>
              </div>
              <div className="p-4 border border-border bg-background">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Play className="h-4 w-4" aria-hidden="true" /> Immediate Feedback Loop
                </h4>
                <p className="text-sm text-muted-foreground">
                  Submissions evaluate predictions against held-out targets and return structured diagnostics so users can iterate on feature engineering, hyperparameters, and model choice.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
