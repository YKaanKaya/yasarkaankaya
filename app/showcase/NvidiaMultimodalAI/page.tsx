import type { Metadata } from "next"
import { ArrowDown, ArrowUpRight, Award, BookOpen, Brain, Code, GraduationCap, Layers } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { NotebookSection } from "./components/NotebookSection"
import AnalyticsScript from "./components/AnalyticsScript"

const certificateUrl = "https://learn.nvidia.com/certificates?id=kpMpsOlPTBKph9g3PLBXpw"

export const metadata: Metadata = {
  title: "NVIDIA Multimodal AI Agents Showcase | Kaan Kaya",
  description:
    'Technical showcase of eight interactive Jupyter notebooks from NVIDIA DLI\'s "Building AI Agents with Multimodal Models" covering vision-language fusion, contrastive pretraining, OCR pipelines, vector search, and GraphRAG.',
  keywords: [
    "NVIDIA DLI",
    "Multimodal AI",
    "AI Agents",
    "Contrastive Learning",
    "Vector Search Systems",
    "GraphRAG",
    "OCR Pipelines",
    "Multimodal Fusion",
  ],
  openGraph: {
    title: "NVIDIA Multimodal AI Agents Showcase | Kaan Kaya",
    description:
      "Eight interactive notebooks spanning early/late/intermediate multimodal fusion, contrastive alignment, OCR extraction, vector search, and Neo4j GraphRAG.",
    type: "website",
    url: "https://yasarkaankaya.com/showcase/NvidiaMultimodalAI/",
  },
  alternates: {
    canonical: "https://yasarkaankaya.com/showcase/NvidiaMultimodalAI/",
  },
}

export default function NvidiaMultimodalAIShowcase() {
  return (
    <div className="editorial-case-shell">
      <AnalyticsScript type="showcase" />

      <header className="editorial-case-hero">
        <div>
          <p className="editorial-case-eyebrow">COURSE WORK · CLEARLY CREDITED · NVIDIA DLI</p>
          <h1 className="editorial-case-heading">
            Building AI Agents with <em>Multimodal Models.</em>
          </h1>
          <p className="editorial-case-lede">
            Eight documented Jupyter notebooks exploring how multimodal agents fuse RGB, LiDAR, document layout, and text representations—progressing from early, late, and intermediate sensor fusion to contrastive embedding alignment, OCR pipelines, dense vector search, and Neo4j GraphRAG.
          </p>
          <div className="editorial-case-actions">
            <a href="#notebooks" className="editorial-primary-btn">
              Browse 8 Interactive Notebooks <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={certificateUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary-btn">
              <Award className="h-4 w-4" aria-hidden="true" /> Verified NVIDIA Credential{" "}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="editorial-case-tags">
            <span>PyTorch</span>
            <span>Multimodal Fusion</span>
            <span>Contrastive Alignment</span>
            <span>OCR Pipelines</span>
            <span>Vector Search</span>
            <span>Neo4j GraphRAG</span>
          </div>
        </div>

        <aside className="editorial-case-aside" aria-label="Curriculum specifications">
          <p className="editorial-aside-title">
            <GraduationCap className="h-4 w-4" aria-hidden="true" /> CURRICULUM LEDGER
          </p>
          <dl className="editorial-spec-list">
            <div>
              <dt>Interactive labs</dt>
              <dd>8 executable notebook walkthroughs</dd>
            </div>
            <div>
              <dt>Modalities</dt>
              <dd>RGB vision, 3D LiDAR, PDF/OCR &amp; text</dd>
            </div>
            <div>
              <dt>Agent retrieval</dt>
              <dd>ANN vector indexes + Neo4j GraphRAG</dd>
            </div>
            <div>
              <dt>Issuer &amp; credential</dt>
              <dd>NVIDIA Deep Learning Institute (2025)</dd>
            </div>
          </dl>
        </aside>
      </header>

      <div className="editorial-kpi-strip" aria-label="Four curriculum pillars">
        <div>
          <strong>01 · Fusion</strong>
          <span>Sensor &amp; representation architectures</span>
          <small>Early, late, and intermediate cross-modal fusion over RGB and LiDAR streams.</small>
        </div>
        <div>
          <strong>02 · Alignment</strong>
          <span>Contrastive embedding spaces</span>
          <small>CLIP-style contrastive pretraining and projection layers across modalities.</small>
        </div>
        <div>
          <strong>03 · Extraction</strong>
          <span>Document OCR &amp; layout pipelines</span>
          <small>Structured table, diagram, and text extraction from complex visual documents.</small>
        </div>
        <div>
          <strong>04 · GraphRAG</strong>
          <span>Vector + knowledge-graph agents</span>
          <small>Combining dense vector retrieval with multi-hop Neo4j graph traversal.</small>
        </div>
      </div>

      <section id="notebooks" className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 mb-6 border-b-2 border-[#132a35]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#a84528]">
              INTERACTIVE NOTEBOOK ARCHIVE
            </p>
            <h2 className="text-3xl font-semibold mt-1">Explore the Eight Labs</h2>
          </div>
          <p className="text-sm text-[#45585c]">Select any module tab to inspect full notebook outputs and insights.</p>
        </div>

        <Tabs defaultValue="foundations" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6">
            <TabsTrigger value="foundations">01 · Foundations</TabsTrigger>
            <TabsTrigger value="intermediate">02 · Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">03 · Projection &amp; OCR</TabsTrigger>
            <TabsTrigger value="applications">04 · VSS &amp; GraphRAG</TabsTrigger>
          </TabsList>

          <TabsContent value="foundations" className="space-y-6">
            <NotebookSection
              title="1a. Early and Late Fusion"
              description="Compares single-modal RGB and 3D LiDAR baselines against early-fusion and late-fusion multimodal architectures on a spatial perception task."
              objectives={[
                "Inspect geometric and statistical properties of LiDAR point-cloud tensors",
                "Train and benchmark single-modal RGB and LiDAR encoders",
                "Implement late-fusion decision aggregation vs. early-fusion feature concatenation",
                "Compare parameter efficiency, latency, and cross-modal accuracy",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/01a-early-and-late-fusion"
              insightsLink="/showcase/NvidiaMultimodalAI/notebook/01a-early-and-late-fusion/insights"
            />
            <NotebookSection
              title="1b. Exploring Modalities"
              description="Investigates RGB, depth, and text representations and aligns modality-specific encoders into a shared representation space."
              objectives={[
                "Pre-process heterogeneous RGB, depth, and natural-language streams",
                "Build modality-specific projection heads",
                "Align representations under a symmetric contrastive objective",
                "Evaluate cross-modal nearest-neighbor retrieval",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/01b-exploring-modalities"
              insightsLink="/showcase/NvidiaMultimodalAI/notebook/01b-exploring-modalities/insights"
            />
          </TabsContent>

          <TabsContent value="intermediate" className="space-y-6">
            <NotebookSection
              title="2a. Intermediate Fusion"
              description="Implements intermediate cross-attention and feature-interaction layers that fuse representations mid-network rather than only at input or output."
              objectives={[
                "Design intermediate cross-modal fusion blocks in PyTorch",
                "Benchmark intermediate fusion against early and late baselines",
                "Inspect cross-modal feature attribution and activation maps",
                "Tune fusion depth for accuracy vs. compute trade-offs",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/02a-intermediate-fusion"
            />
            <NotebookSection
              title="2b. Contrastive Pretraining"
              description="Builds contrastive pretraining pipelines that align paired visual and textual representations for zero-shot transfer and retrieval."
              objectives={[
                "Formulate InfoNCE / temperature-scaled contrastive losses",
                "Construct paired multimodal batches and negative sampling schedules",
                "Apply modality-appropriate augmentations without breaking semantic alignment",
                "Evaluate zero-shot classification and retrieval recall",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/02b-contrastive-pretraining"
            />
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <NotebookSection
              title="3a. Cross-Modal Projection"
              description="Bridges frozen vision encoders into large language model token spaces through lightweight learned projection adapters."
              objectives={[
                "Train linear and MLP projection bridges into LLM embedding spaces",
                "Measure embedding geometry and cosine alignment across modalities",
                "Visualize latent clusters via dimensionality reduction",
                "Evaluate grounded captioning and visual question answering",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/03a-projection"
            />
            <NotebookSection
              title="3b. Document OCR Pipelines"
              description="Constructs end-to-end Optical Character Recognition and layout-extraction pipelines feeding downstream multimodal retrieval agents."
              objectives={[
                "Chain text-detection, bounding-box layout ordering, and recognition stages",
                "Pre-process degraded scans and multi-column technical pages",
                "Extract structured tables and figure captions for indexing",
                "Handle heterogeneous enterprise PDF and image layouts",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/03b-ocr-pipelines"
            />
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <NotebookSection
              title="4a. Vector Search Systems (VSS)"
              description="Indexes high-dimensional multimodal embeddings for low-latency approximate nearest-neighbor retrieval across images and documents."
              objectives={[
                "Build flat and approximate ANN vector indexes over multimodal embeddings",
                "Tune recall-vs-latency trade-offs across index configurations",
                "Execute cross-modal text-to-image and image-to-document queries",
                "Integrate retrieval outputs into grounded agent tool calls",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/04a-vss"
            />
            <NotebookSection
              title="4b. Vector Search with Neo4j GraphRAG"
              description="Combines dense multimodal vector search with Neo4j knowledge-graph traversal for multi-hop agentic reasoning over structured entities and visual documents."
              objectives={[
                "Extract entity-relation graphs from multimodal technical corpora into Neo4j",
                "Fuse dense vector similarity candidates with Cypher graph traversal",
                "Orchestrate multi-hop grounded answers across linked documents and diagrams",
                "Compare GraphRAG context precision against vector-only baselines",
              ]}
              viewLink="/showcase/NvidiaMultimodalAI/notebook/04b-vss-graphrag"
            />
          </TabsContent>
        </Tabs>
      </section>

      <section aria-labelledby="skills-heading" className="mb-10">
        <div className="pb-3 mb-6 border-b-2 border-[#132a35]">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#a84528]">TECHNICAL TAKEAWAYS</p>
          <h2 id="skills-heading" className="text-2xl md:text-3xl font-semibold mt-1">
            Capabilities Applied in Agentic Workflows
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: Layers,
              title: "Multimodal Sensor & Document Fusion",
              desc: "Selecting early, intermediate, or late fusion based on modality coupling and latency budgets.",
            },
            {
              icon: Brain,
              title: "Contrastive Representation Alignment",
              desc: "Mapping heterogeneous visual and textual artefacts into shared retrieval spaces.",
            },
            {
              icon: Code,
              title: "Layout-Aware OCR Ingestion",
              desc: "Turning charts, tables, and scanned pages into structured chunks for agent consumption.",
            },
            {
              icon: BookOpen,
              title: "Vision-to-LLM Projection",
              desc: "Connecting domain encoders to language models via lightweight adapter layers.",
            },
            {
              icon: Layers,
              title: "High-Recall Vector Indexing",
              desc: "Tuning ANN vector stores for fast multimodal candidate generation.",
            },
            {
              icon: GraduationCap,
              title: "Hybrid Neo4j GraphRAG",
              desc: "Pairing semantic vector retrieval with explicit entity-graph traversal for multi-hop queries.",
            },
          ].map((item) => (
            <Card key={item.title} className="border-2 border-[#132a35] bg-[#fff4d8]">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-[#236b66]" aria-hidden="true" />
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-[#45585c] text-sm leading-relaxed">{item.desc}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
