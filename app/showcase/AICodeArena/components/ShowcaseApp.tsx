"use client"

import React, { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, BookOpen, Layers, ArrowUpRight, Workflow } from "lucide-react"
import { ProjectOverview } from "./ProjectOverview"
import { TechStack } from "./TechStack"
import { Features } from "./Features"
import { GitHubRepo } from "./GitHubRepo"

export function ShowcaseApp() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="editorial-case-shell">
      <header className="editorial-case-hero">
        <div>
          <p className="editorial-case-eyebrow">ORIGINAL BUILD · INTERACTIVE ML LEARNING PRODUCT</p>
          <h1 className="editorial-case-heading">
            AI Code Arena <em>Quest.</em>
          </h1>
          <p className="editorial-case-lede">
            An interactive machine-learning and AI practice platform built to bridge theory and real implementation—pairing code-first Python challenges with curated datasets and immediate metric feedback.
          </p>
          <div className="editorial-case-actions">
            <a
              href="https://practai-8qr1e.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-primary-btn"
            >
              Launch Live Product <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="editorial-case-tags">
            <span>React &amp; TypeScript</span>
            <span>Interactive Code Sandbox</span>
            <span>Automated ML Evaluation</span>
            <span>Real Datasets</span>
          </div>
        </div>
        <aside className="editorial-case-aside" aria-label="Product summary">
          <p className="editorial-aside-title">PRODUCT ARCHITECTURE</p>
          <dl className="editorial-spec-list">
            <div>
              <dt>Paradigms</dt>
              <dd>Supervised, unsupervised, NLP &amp; RL</dd>
            </div>
            <div>
              <dt>Datasets</dt>
              <dd>California Housing, MNIST, 20 Newsgroups</dd>
            </div>
            <div>
              <dt>Scoring</dt>
              <dd>RMSE, R², accuracy, F1 &amp; silhouette</dd>
            </div>
            <div>
              <dt>Deployment</dt>
              <dd>Live interactive web sandbox</dd>
            </div>
          </dl>
        </aside>
      </header>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" /> Overview
          </TabsTrigger>
          <TabsTrigger value="tech-stack" className="flex items-center gap-2">
            <Layers className="h-4 w-4" /> Tech Stack
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center gap-2">
            <Code className="h-4 w-4" /> Features
          </TabsTrigger>
          <TabsTrigger value="architecture" className="flex items-center gap-2">
            <Workflow className="h-4 w-4" /> Architecture
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <ProjectOverview />
        </TabsContent>

        <TabsContent value="tech-stack" className="space-y-6">
          <TechStack />
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <Features />
        </TabsContent>

        <TabsContent value="architecture" className="space-y-6">
          <GitHubRepo />
        </TabsContent>
      </Tabs>
    </div>
  )
}
