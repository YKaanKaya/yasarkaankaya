"use client"

import React, { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Check, ChevronDown, Copy, Database, Github } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { PipelineTabs } from "./PipelineTabs"
import { TechStack } from "./TechStack"
import { ETLExamples } from "./ETLExamples"
import { InfrastructureCode } from "./InfrastructureCode"
import { OrchestratorComponent } from "./OrchestratorComponent"
import { DocumentationSection } from "./DocumentationSection"

export function ShowcaseApp() {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const [copied, setCopied] = useState(false)

  const copyRepoLink = () => {
    navigator.clipboard.writeText("https://github.com/YKaanKaya/deftunes-data-pipeline")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const toggleSection = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const Section = ({
    number,
    title,
    subtitle,
    id,
    children,
  }: {
    number: string
    title: string
    subtitle: string
    id: string
    children: React.ReactNode
  }) => {
    const isClosed = Boolean(collapsed[id])
    return (
      <section className="mb-8 border-2 border-[#132a35] bg-[#fff4d8]">
        <button
          type="button"
          onClick={() => toggleSection(id)}
          aria-expanded={!isClosed}
          className="w-full flex items-center justify-between gap-4 p-5 text-left border-b-2 border-[#132a35] bg-[#f8ebd0] hover:bg-[#f3e1bc] transition-colors cursor-pointer"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs font-bold tracking-widest text-[#a84528]">{number}</span>
            <div>
              <h2 className="text-xl md:text-2xl font-semibold text-[#132a35]">{title}</h2>
              <p className="text-xs font-mono uppercase tracking-wider text-[#566467] mt-1">{subtitle}</p>
            </div>
          </div>
          <ChevronDown
            className={`h-5 w-5 text-[#132a35] flex-shrink-0 transition-transform duration-200 ${
              isClosed ? "-rotate-90" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {!isClosed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <div className="p-6">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    )
  }

  return (
    <div className="editorial-case-shell">
      <header className="editorial-case-hero">
        <div>
          <p className="editorial-case-eyebrow">ORIGINAL BUILD · AWS LAKEHOUSE ARCHITECTURE</p>
          <h1 className="editorial-case-heading">
            DeFtunes <em>Data Pipeline.</em>
          </h1>
          <p className="editorial-case-lede">
            An end-to-end medallion lakehouse platform built on AWS—combining incremental API and operational RDS ingestion, AWS Glue/PySpark transformations, Apache Airflow DAG orchestration, dbt dimensional modelling, automated data-quality checks, and Terraform infrastructure-as-code.
          </p>
          <div className="editorial-case-actions">
            <a
              href="https://github.com/YKaanKaya/deftunes-data-pipeline"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-primary-btn"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> View Repository{" "}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={copyRepoLink} className="editorial-secondary-btn">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Repository URL copied" : "Copy repo URL"}
            </button>
          </div>
          <div className="editorial-case-tags">
            <span>AWS Glue &amp; PySpark</span>
            <span>Apache Iceberg &amp; S3</span>
            <span>Redshift</span>
            <span>Apache Airflow</span>
            <span>dbt</span>
            <span>Terraform</span>
          </div>
        </div>

        <aside className="editorial-case-aside" aria-label="Architecture diagram">
          <p className="editorial-aside-title">
            <Database className="h-4 w-4" aria-hidden="true" /> MEDALLION TOPOLOGY
          </p>
          <div className="relative mt-3 h-[185px] w-full overflow-hidden border border-[#132a35] bg-white">
            <Image
              src="/images/Capstone-diagram2.png"
              alt="DeFtunes AWS Lakehouse Medallion Architecture"
              fill
              className="object-contain p-2"
            />
          </div>
          <dl className="editorial-spec-list mt-2">
            <div>
              <dt>Storage &amp; warehouse</dt>
              <dd>S3 + Iceberg → Redshift Spectrum</dd>
            </div>
            <div>
              <dt>Orchestration &amp; IaC</dt>
              <dd>Airflow DAGs + Terraform modules</dd>
            </div>
          </dl>
        </aside>
      </header>

      <Section number="01" title="Technology Stack" subtitle="Cloud compute, storage, modelling & orchestration" id="tech-stack">
        <TechStack />
      </Section>

      <Section number="02" title="Medallion Pipeline Architecture" subtitle="Landing, silver quality gates & gold star schema" id="pipeline">
        <PipelineTabs />
      </Section>

      <Section number="03" title="PySpark & dbt ETL Implementations" subtitle="Incremental extraction, Glue transforms & dimensional SQL" id="etl-code">
        <ETLExamples />
      </Section>

      <Section number="04" title="Terraform Infrastructure as Code" subtitle="Declarative IAM, S3, Glue & Redshift provisioning" id="infrastructure">
        <InfrastructureCode />
      </Section>

      <Section number="05" title="Airflow DAG Orchestration" subtitle="Task dependencies, quality assertions & scheduling" id="orchestration">
        <OrchestratorComponent />
      </Section>

      <Section number="06" title="System Documentation & Runbooks" subtitle="Operational guides, testing & design notes" id="documentation">
        <DocumentationSection />
      </Section>
    </div>
  )
}
