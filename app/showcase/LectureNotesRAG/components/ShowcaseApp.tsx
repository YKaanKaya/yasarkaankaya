"use client"

import React, { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, BookOpen, Layers, Cpu, ShieldCheck } from "lucide-react"
import { ProjectOverview } from "./ProjectOverview"
import { TechStack } from "./TechStack"
import { Features } from "./Features"
import { Performance } from "./Performance"

export function ShowcaseApp() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="editorial-case-shell">
      <header className="editorial-case-hero">
        <div>
          <p className="editorial-case-eyebrow">ORIGINAL BUILD · LOCAL-FIRST RETRIEVAL SYSTEM</p>
          <h1 className="editorial-case-heading">
            LectureNotes <em>Local RAG System.</em>
          </h1>
          <p className="editorial-case-lede">
            A local-first retrieval-augmented generation pipeline for grounded Q&amp;A over academic and technical documents—combining multi-format ingestion, semantic chunking, GPU-accelerated FAISS search, and on-device LLM inference via LM Studio.
          </p>
          <div className="editorial-case-tags">
            <span>Python</span>
            <span>FAISS Vector Search</span>
            <span>BAAI/bge-large-en-v1.5</span>
            <span>PyTorch &amp; CUDA</span>
            <span>LM Studio</span>
          </div>
        </div>
        <aside className="editorial-case-aside" aria-label="System highlights">
          <p className="editorial-aside-title">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> SYSTEM PROFILE
          </p>
          <dl className="editorial-spec-list">
            <div>
              <dt>Throughput</dt>
              <dd>1,000+ chunks/s GPU indexing</dd>
            </div>
            <div>
              <dt>Vector latency</dt>
              <dd>&lt;10 ms FAISS similarity search</dd>
            </div>
            <div>
              <dt>Embedding space</dt>
              <dd>1,024-dim dense representations</dd>
            </div>
            <div>
              <dt>Inference mode</dt>
              <dd>100% local / air-gapped via LM Studio</dd>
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
            <Code className="h-4 w-4" /> Pipeline Features
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <Cpu className="h-4 w-4" /> Performance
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

        <TabsContent value="performance" className="space-y-6">
          <Performance />
        </TabsContent>
      </Tabs>
    </div>
  )
}
