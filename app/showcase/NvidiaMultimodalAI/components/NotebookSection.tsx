"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, Sparkles } from "lucide-react"

interface NotebookSectionProps {
  title: string
  description: string
  objectives: string[]
  viewLink?: string
  insightsLink?: string
}

export function NotebookSection({
  title,
  description,
  objectives,
  viewLink,
  insightsLink,
}: NotebookSectionProps) {
  return (
    <article className="p-6 border-2 border-[#132a35] bg-[#fff4d8]">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-4 border-b border-[#132a35]/25">
        <div>
          <h3 className="text-2xl font-semibold text-[#132a35]">{title}</h3>
          <p className="text-[#45585c] mt-2 max-w-3xl text-sm md:text-base leading-relaxed">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          {viewLink && (
            <Link href={viewLink} className="editorial-primary-btn">
              <BookOpen className="w-4 h-4" aria-hidden="true" /> Open Notebook{" "}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
          {insightsLink && (
            <Link href={insightsLink} className="editorial-secondary-btn">
              <Sparkles className="w-4 h-4" aria-hidden="true" /> Insights
            </Link>
          )}
        </div>
      </div>

      {objectives?.length > 0 && (
        <div className="mt-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a84528] mb-2">
            Key Objectives
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-[#132a35]">
            {objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#a84528] font-bold">▪</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}
