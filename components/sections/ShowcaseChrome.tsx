"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Github, Globe } from "lucide-react"

type CaseFile = {
  match: string
  href: string
  code: string
  title: string
  category: string
  kind: string
  tone: "orange" | "teal" | "coral" | "mustard"
  actionHref?: string
  actionLabel?: string
  actionIcon?: "github" | "live" | "credential"
}

const caseFiles: CaseFile[] = [
  {
    match: "/showcase/agentic-evaluation",
    href: "/showcase/agentic-evaluation/",
    code: "CF.01",
    title: "Evaluating & Improving Agentic Applications",
    category: "Agent evaluation pipeline",
    kind: "Technical case study",
    tone: "orange",
    actionHref: "https://github.com/YKaanKaya/deeplearning-ai-agentic-evaluation",
    actionLabel: "Python repository",
    actionIcon: "github",
  },
  {
    match: "/showcase/LectureNotesRAG",
    href: "/showcase/LectureNotesRAG/",
    code: "CF.02",
    title: "LectureNotes Local RAG System",
    category: "Retrieval & local inference",
    kind: "Original build · architecture case file",
    tone: "teal",
  },
  {
    match: "/showcase/deftunes",
    href: "/showcase/deftunes/",
    code: "CF.03",
    title: "DeFtunes Lakehouse Data Pipeline",
    category: "AWS data platform",
    kind: "Original build",
    tone: "coral",
    actionHref: "https://github.com/YKaanKaya/deftunes-data-pipeline",
    actionLabel: "Project source",
    actionIcon: "github",
  },
  {
    match: "/showcase/AICodeArena",
    href: "/showcase/AICodeArena/",
    code: "CF.04",
    title: "AI Code Arena Quest",
    category: "Interactive ML product",
    kind: "Original build",
    tone: "mustard",
    actionHref: "https://practai-8qr1e.netlify.app/",
    actionLabel: "Try live product",
    actionIcon: "live",
  },
  {
    match: "/showcase/NvidiaMultimodalAI",
    href: "/showcase/NvidiaMultimodalAI/",
    code: "CF.05",
    title: "NVIDIA Multimodal AI Agents",
    category: "Multimodal AI & GraphRAG",
    kind: "Course work · clearly credited",
    tone: "teal",
    actionHref: "https://learn.nvidia.com/certificates?id=kpMpsOlPTBKph9g3PLBXpw",
    actionLabel: "Verified credential",
    actionIcon: "credential",
  },
  {
    match: "/showcase/PyTorchDeepLearning",
    href: "/showcase/PyTorchDeepLearning/",
    code: "CF.06",
    title: "PyTorch for Deep Learning",
    category: "Deep learning & ONNX",
    kind: "Course work · clearly credited",
    tone: "orange",
    actionHref: "https://github.com/YKaanKaya/deeplearning-ai-pytorch",
    actionLabel: "44 notebooks repo",
    actionIcon: "github",
  },
  {
    match: "/showcase/MachineLearning",
    href: "/showcase/MachineLearning/",
    code: "CF.07",
    title: "Machine Learning Specialization",
    category: "ML foundations & RL",
    kind: "Course work · clearly credited",
    tone: "mustard",
    actionHref: "https://github.com/YKaanKaya/Machine-learning",
    actionLabel: "Notebooks repo",
    actionIcon: "github",
  },
]

function ActionIcon({ kind }: { kind?: CaseFile["actionIcon"] }) {
  if (kind === "live") return <Globe className="h-3.5 w-3.5" aria-hidden="true" />
  if (kind === "credential") return <Award className="h-3.5 w-3.5" aria-hidden="true" />
  return <Github className="h-3.5 w-3.5" aria-hidden="true" />
}

export function ShowcaseChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || ""
  const activeIndex = Math.max(
    0,
    caseFiles.findIndex((item) => pathname.toLowerCase().startsWith(item.match.toLowerCase())),
  )
  const activeCase = caseFiles[activeIndex] ?? caseFiles[0]
  const prevCase = caseFiles[(activeIndex - 1 + caseFiles.length) % caseFiles.length]
  const nextCase = caseFiles[(activeIndex + 1) % caseFiles.length]
  const isNotebook = pathname.includes("/notebook/")

  return (
    <div className="showcase-system" data-tone={activeCase.tone}>
      <header className="showcase-chrome-nav">
        <div className="showcase-chrome-container flex h-[68px] items-center justify-between gap-6">
          <Link href={isNotebook ? "/showcase/NvidiaMultimodalAI/" : "/#projects"} className="showcase-back-link">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />{" "}
            {isNotebook ? "All multimodal notebooks" : "Back to portfolio"}
          </Link>
          <div className="showcase-chrome-wordmark">
            KAAN KAYA <span>/ CASE FILE {activeCase.code}</span>
          </div>
          {activeCase.actionHref ? (
            <a href={activeCase.actionHref} target="_blank" rel="noreferrer" className="showcase-github-link">
              <ActionIcon kind={activeCase.actionIcon} /> {activeCase.actionLabel}{" "}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="showcase-status-pill">Architecture case file</span>
          )}
        </div>
      </header>

      <div className="showcase-case-band">
        <div className="showcase-chrome-container showcase-case-strip">
          <span>{isNotebook ? "Interactive Jupyter notebook" : activeCase.kind}</span>
          <span>{activeCase.category}</span>
          <strong>{activeCase.code}</strong>
        </div>
      </div>

      <main className="showcase-main">{children}</main>

      <nav className="showcase-pager" aria-label="Case study navigation">
        <div className="showcase-chrome-container showcase-pager-grid">
          <Link href={prevCase.href} className="showcase-pager-card">
            <span>
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous · {prevCase.code}
            </span>
            <strong>{prevCase.title}</strong>
            <small>{prevCase.category}</small>
          </Link>
          <Link href={nextCase.href} className="showcase-pager-card is-next">
            <span>
              Next · {nextCase.code} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <strong>{nextCase.title}</strong>
            <small>{nextCase.category}</small>
          </Link>
        </div>
      </nav>

      <footer className="showcase-chrome-footer">
        <div className="showcase-chrome-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p>Kaan Kaya · Data Scientist · Applied AI &amp; Agentic Systems · Luxembourg</p>
          <Link href="/#projects">
            Browse all projects <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  )
}
