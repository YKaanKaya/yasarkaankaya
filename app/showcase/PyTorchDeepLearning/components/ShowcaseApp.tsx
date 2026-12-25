"use client"

import React, { useState } from "react"
import Script from "next/script"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileCode,
  Github,
  GraduationCap,
  Play,
  RotateCcw,
} from "lucide-react"

const REPO_URL = "https://github.com/YKaanKaya/deeplearning-ai-pytorch"
const GITHUB_BASE = "https://github.com/YKaanKaya/deeplearning-ai-pytorch/tree/main"
const CERT_URL = "https://learn.deeplearning.ai/certificates/2a9c2778-7424-4379-b34a-384272c9303c"

type Concept = {
  title: string
  category: string
  description: string
  insight: string
  code: string
  expectedOutput: string
}

const concepts: Concept[] = [
  {
    title: "Tensor Autograd & Graph Tracking",
    category: "01 · Foundation",
    description:
      "GPU-accelerated n-dimensional tensors with dynamic computational graph tracking for reverse-mode automatic differentiation.",
    insight:
      "Operations record a live DAG on the fly, letting backward() propagate exact gradients through arbitrary control flow.",
    code: `x = torch.tensor([1.0, 2.0], requires_grad=True)
y = x.pow(2).sum()   # y = x1^2 + x2^2
y.backward()         # d(y)/d(x) = [2*x1, 2*x2]
print(x.grad)`,
    expectedOutput: "tensor([2., 4.])",
  },
  {
    title: "Composable nn.Module Blocks",
    category: "02 · Architecture",
    description:
      "Encapsulating stateful layers, BatchNorm stabilization, and custom forward() routing into reusable neural building blocks.",
    insight:
      "Pairing Conv2d with BatchNorm2d stabilizes activation distributions across deep stacks and permits higher learning rates.",
    code: `class ConvBlock(nn.Module):
    def __init__(self, c_in: int, c_out: int):
        super().__init__()
        self.net = nn.Sequential(
            nn.Conv2d(c_in, c_out, 3, padding=1, bias=False),
            nn.BatchNorm2d(c_out),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(2),
        )
    def forward(self, x):
        return self.net(x)`,
    expectedOutput: "torch.Size([1, 64, 112, 112])",
  },
  {
    title: "Explicit Training & Validation Loops",
    category: "03 · Core Pattern",
    description:
      "Full control over gradient clearing, mixed-precision forward passes, loss backpropagation, gradient clipping, and scheduler steps.",
    insight:
      "PyTorch accumulates gradients by default—essential for large effective batch sizes, fatal when optimizer.zero_grad() is omitted.",
    code: `for batch_x, batch_y in train_loader:
    optimizer.zero_grad(set_to_none=True)
    logits = model(batch_x)
    loss = criterion(logits, batch_y)
    loss.backward()
    optimizer.step()`,
    expectedOutput: "Epoch 01 | train_loss=0.234 | val_acc=0.942",
  },
  {
    title: "Frozen-Backbone Transfer Learning",
    category: "04 · Sample Efficiency",
    description:
      "Adapting pretrained ResNet/DenseNet representations to domain tasks with small labeled cohorts by isolating trainable classification heads.",
    insight:
      "Freezing early spatial filters prevents catastrophic forgetting and lifted 21-class land-use accuracy from 76.53% to 90.91%.",
    code: `backbone = models.densenet121(weights="DEFAULT")
for param in backbone.parameters():
    param.requires_grad = False
backbone.classifier = nn.Linear(1024, num_classes)
optimizer = optim.AdamW(backbone.classifier.parameters(), lr=1e-3)`,
    expectedOutput: "Trainable params: 21,525 / 7,978,856 (0.27%)",
  },
  {
    title: "Optuna Bayesian Tuning & Pruning",
    category: "05 · Optimization",
    description:
      "Tree-structured Parzen Estimator (TPE) hyperparameter search combined with median trial pruning to halt underperforming runs early.",
    insight:
      "Automated early pruning cut search wall-time roughly 10x versus exhaustive grid search while discovering better learning-rate schedules.",
    code: `def objective(trial):
    lr = trial.suggest_float("lr", 1e-5, 1e-2, log=True)
    wd = trial.suggest_float("weight_decay", 1e-6, 1e-2, log=True)
    acc = train_one_fold(lr=lr, weight_decay=wd, trial=trial)
    return acc

study = optuna.create_study(direction="maximize")
study.optimize(objective, n_trials=60)`,
    expectedOutput: "Best trial #42: val_acc=0.938 {'lr': 0.00084, 'weight_decay': 0.00031}",
  },
  {
    title: "Residual & Production ONNX Export",
    category: "06 · Deployment",
    description:
      "Identity skip connections for deep gradient flow, followed by graph tracing, dynamic quantization, and runtime-agnostic ONNX export.",
    insight:
      "Exporting trained checkpoints to ONNX decouples inference latency and deployment packaging from the Python training environment.",
    code: `dummy = torch.randn(1, 3, 224, 224)
torch.onnx.export(
    model.eval(),
    dummy,
    "model.onnx",
    input_names=["image"],
    output_names=["logits"],
    opset_version=17,
)`,
    expectedOutput: "Exported model.onnx (opset 17) | ONNXRuntime check: PASS",
  },
]

const courses = [
  {
    number: "01",
    course: "COURSE 1 · 12 NOTEBOOKS",
    title: "PyTorch Exploration & Neural Foundations",
    summary:
      "Tensors, autograd computational graphs, custom Datasets/DataLoaders, CNN feature hierarchies, augmentation, and regularization.",
    learnings: [
      "GPU tensor broadcasting and reverse-mode autograd internals",
      "Modular nn.Module architectures with BatchNorm and Dropout",
      "99% accuracy on MNIST & extended letter-recognition benchmarks",
      "Data augmentation pipelines mitigating small-sample overfitting",
    ],
    projects: [
      { name: "MNIST Classifier", desc: "Fully connected & conv baselines reaching 99% accuracy", path: "Course-1-PyTorch-Exploration/Module%202" },
      { name: "Letter Detective", desc: "Multi-class character recognition under noise", path: "Course-1-PyTorch-Exploration/Module%202" },
      { name: "Nature CNN", desc: "Multi-class CIFAR-100 visual classification", path: "Course-1-PyTorch-Exploration/Module%204" },
      { name: "Robust CNN", desc: "Augmentation and weight-decay ablation experiments", path: "Course-1-PyTorch-Exploration/Module%204" },
    ],
  },
  {
    number: "02",
    course: "COURSE 2 · 19 NOTEBOOKS",
    title: "Optimization Techniques, NLP & Ecosystem",
    summary:
      "Bayesian hyperparameter optimization with Optuna, Cosine/OneCycle LR schedules, transfer learning, transformer fine-tuning, and PyTorch Profiler.",
    learnings: [
      "Optuna TPE search spaces with automated intermediate trial pruning",
      "CosineAnnealingLR and OneCycleLR convergence dynamics",
      "Pretrained ResNet/DenseNet vision fine-tuning & BERT text classification",
      "DataLoader worker pinning and GPU bottleneck profiling",
    ],
    projects: [
      { name: "Optuna HPO Suite", desc: "Bayesian search + early pruning benchmark", path: "Course-2-Techniques-and-Ecosystem/Module_1" },
      { name: "DenseNet Transfer", desc: "76.53% → 90.91% on 21-class land-use imagery", path: "Course-2-Techniques-and-Ecosystem/Module_2" },
      { name: "Embedding Classifier", desc: "Tokenization and dense sentiment representations", path: "Course-2-Techniques-and-Ecosystem/Module_3" },
      { name: "Fine-Tuned BERT", desc: "Transformer adaptation for domain text classification", path: "Course-2-Techniques-and-Ecosystem/Module_3" },
      { name: "Pipeline Profiler", desc: "Throughput diagnostics with torch.profiler", path: "Course-2-Techniques-and-Ecosystem/Module_4" },
    ],
  },
  {
    number: "03",
    course: "COURSE 3 · 13 NOTEBOOKS",
    title: "Advanced Architectures, Diffusion, Transformers & ONNX",
    summary:
      "Siamese metric learning, ResNet/DenseNet from scratch, saliency attribution maps, Stable Diffusion pipelines, Encoder/Decoder Transformers, MLflow, and ONNX quantization.",
    learnings: [
      "Contrastive & triplet-loss Siamese networks for similarity verification",
      "Residual and dense skip-connection blocks built from scratch",
      "Saliency maps, class-activation attribution, and Stable Diffusion conditioning",
      "Multi-head self-attention Transformers, MLflow tracking, pruning, quantization & ONNX export",
    ],
    projects: [
      { name: "Siamese Verification", desc: "Pairwise metric learning with contrastive loss", path: "Course-3-Advanced-Architectures/Module%201/C3_M1_Lab_1_siamese_network.ipynb" },
      { name: "ResNet & DenseNet", desc: "Residual and dense blocks implemented from scratch", path: "Course-3-Advanced-Architectures/Module%201/C3_M1_Lab_2_resnet.ipynb" },
      { name: "Saliency Attribution", desc: "Gradient-based visual explanation maps", path: "Course-3-Advanced-Architectures/Module%202/C3_M2_Lab_2_saliency_and_class_map.ipynb" },
      { name: "Stable Diffusion Lab", desc: "Latent diffusion generation & conditioning", path: "Course-3-Advanced-Architectures/Module%202/C3_M2_Lab_3_stable_diffusion.ipynb" },
      { name: "Transformer Encoder", desc: "Scaled dot-product multi-head attention from scratch", path: "Course-3-Advanced-Architectures/Module%203/C3M3_Lab_2_encoder.ipynb" },
      { name: "Transformer Decoder", desc: "Causal masked decoding & cross-attention", path: "Course-3-Advanced-Architectures/Module%203/C3M3_Lab_3_decoder.ipynb" },
      { name: "MLflow Lineage", desc: "Experiment metrics, parameters & artifact registry", path: "Course-3-Advanced-Architectures/Module%204/C3_M4_Lab_1_mlflow.ipynb" },
      { name: "ONNX & Quantization", desc: "Model pruning, INT8 quantization & ONNX export", path: "Course-3-Advanced-Architectures/Module%204/C3_M4_Lab_2_onnx.ipynb" },
    ],
  },
]

function ConceptPanel({ concept }: { concept: Concept }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(concept.code)

  return (
    <article className="border-2 border-[#132a35] bg-[#fff4d8] flex flex-col justify-between">
      <div className="p-5">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#a84528]">{concept.category}</p>
        <h3 className="text-xl font-semibold text-[#132a35] mt-1">{concept.title}</h3>
        <p className="text-sm text-[#45585c] mt-2 leading-relaxed">{concept.description}</p>

        <div className="mt-4 p-3 border-l-4 border-[#c66b27] bg-[#f6e8c8]">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a84528]">Engineering Note</p>
          <p className="text-xs text-[#132a35] mt-1 leading-relaxed">{concept.insight}</p>
        </div>
      </div>

      <div className="border-t-2 border-[#132a35] bg-[#0c2029] text-[#f3e7c5]">
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#29434e] font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#d7a92e]">
            <FileCode className="h-3.5 w-3.5" aria-hidden="true" /> PyTorch
          </span>
          <div className="flex items-center gap-2">
            {editing && (
              <button
                type="button"
                onClick={() => setDraft(concept.code)}
                className="inline-flex items-center gap-1 text-[#c9c2ae] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" /> Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="inline-flex items-center gap-1 text-[#f3e7c5] underline underline-offset-2 cursor-pointer"
            >
              <Play className="h-3 w-3" aria-hidden="true" /> {editing ? "Lock snippet" : "Inspect / edit"}
            </button>
          </div>
        </div>

        {editing ? (
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            spellCheck={false}
            aria-label={`Editable code for ${concept.title}`}
            className="w-full min-h-[135px] p-3.5 bg-[#0c2029] text-[#f3e7c5] font-mono text-xs leading-relaxed resize-y focus:outline-none"
          />
        ) : (
          <pre className="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto text-[#f3e7c5]">
            <code>{draft}</code>
          </pre>
        )}

        <div className="px-3.5 py-2 border-t border-[#29434e] bg-[#132a35] font-mono text-[11px] text-[#d6e4dc]">
          <span className="text-[#d7a92e] mr-2">→</span>
          {concept.expectedOutput}
        </div>
      </div>
    </article>
  )
}

export function ShowcaseApp() {
  const [openCourses, setOpenCourses] = useState<Record<string, boolean>>({ "01": true, "02": true, "03": true })

  const toggleCourse = (num: string) => {
    setOpenCourses((prev) => ({ ...prev, [num]: !prev[num] }))
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "PyTorch for Deep Learning Professional Certificate",
    description:
      "44 documented PyTorch notebooks covering neural network fundamentals, Optuna optimization, transformers, diffusion, and ONNX export.",
    provider: { "@type": "Organization", name: "DeepLearning.AI" },
    author: { "@type": "Person", name: "Kaan Kaya" },
  }

  return (
    <>
      <Script id="pytorch-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>

      <div className="editorial-case-shell">
        <header className="editorial-case-hero">
          <div>
            <p className="editorial-case-eyebrow">COURSE WORK · CLEARLY CREDITED · DEEPLEARNING.AI</p>
            <h1 className="editorial-case-heading">
              From Tensors to <em>Production ONNX.</em>
            </h1>
            <p className="editorial-case-lede">
              Forty-four documented PyTorch notebooks completing the three-course DeepLearning.AI Professional Certificate—spanning reverse-mode autograd, CNN/ResNet/DenseNet/Siamese architectures, Bayesian hyperparameter pruning with Optuna, Stable Diffusion, Transformers from scratch, MLflow tracking, and quantized ONNX export.
            </p>
            <div className="editorial-case-actions">
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="editorial-primary-btn">
                <Github className="h-4 w-4" aria-hidden="true" /> Browse 44 Notebooks{" "}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={CERT_URL} target="_blank" rel="noopener noreferrer" className="editorial-secondary-btn">
                <Award className="h-4 w-4" aria-hidden="true" /> Verified Certificate (Jan 2026){" "}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="editorial-case-tags">
              <span>PyTorch</span>
              <span>TorchVision</span>
              <span>Optuna HPO</span>
              <span>ResNet &amp; Siamese</span>
              <span>Transformers</span>
              <span>Stable Diffusion</span>
              <span>MLflow &amp; ONNX</span>
            </div>
          </div>

          <aside className="editorial-case-aside" aria-label="Certificate ledger">
            <p className="editorial-aside-title">
              <GraduationCap className="h-4 w-4" aria-hidden="true" /> CERTIFICATE LEDGER
            </p>
            <dl className="editorial-spec-list">
              <div>
                <dt>Scope</dt>
                <dd>3 courses · 44 notebooks · 17 lab builds</dd>
              </div>
              <div>
                <dt>Transfer benchmark</dt>
                <dd>76.53% → 90.91% (21-class DenseNet)</dd>
              </div>
              <div>
                <dt>Optimization</dt>
                <dd>Optuna TPE + trial pruning &amp; torch.profiler</dd>
              </div>
              <div>
                <dt>Deployment stack</dt>
                <dd>MLflow tracking, INT8 quantization &amp; ONNX</dd>
              </div>
            </dl>
          </aside>
        </header>

        <div className="editorial-kpi-strip" aria-label="Measured lab benchmarks">
          <div>
            <strong>90.91%</strong>
            <span>DenseNet Transfer (+14.38 pp)</span>
            <small>21-class land-use imagery with 100 samples per class vs. 76.53% from-scratch baseline.</small>
          </div>
          <div>
            <strong>99.0%</strong>
            <span>MNIST &amp; Character Nets</span>
            <small>Regularized convolutional and dense architectures with BatchNorm and augmentation.</small>
          </div>
          <div>
            <strong>~10×</strong>
            <span>Optuna Pruned HPO</span>
            <small>Bayesian TPE search with early trial pruning vs. exhaustive grid sweeps.</small>
          </div>
          <div>
            <strong>44 Labs</strong>
            <span>Autograd → ONNX Runtime</span>
            <small>Documented implementations through Transformers, Diffusion, MLflow, and ONNX export.</small>
          </div>
        </div>

        <section aria-labelledby="patterns-heading" className="mb-14">
          <div className="pb-3 mb-6 border-b-2 border-[#132a35]">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#a84528]">
              CORE IMPLEMENTATION PATTERNS
            </p>
            <h2 id="patterns-heading" className="text-2xl md:text-3xl font-semibold mt-1">
              Six Building Blocks Across the Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {concepts.map((concept) => (
              <ConceptPanel key={concept.title} concept={concept} />
            ))}
          </div>
        </section>

        <section aria-labelledby="curriculum-heading">
          <div className="pb-3 mb-6 border-b-2 border-[#132a35]">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#a84528]">
              COMPLETE 3-COURSE ARCHIVE
            </p>
            <h2 id="curriculum-heading" className="text-2xl md:text-3xl font-semibold mt-1">
              Notebook Modules &amp; Direct Source Links
            </h2>
          </div>

          <div className="space-y-6">
            {courses.map((item) => {
              const isOpen = Boolean(openCourses[item.number])
              return (
                <section key={item.number} className="border-2 border-[#132a35] bg-[#fff4d8]">
                  <button
                    type="button"
                    onClick={() => toggleCourse(item.number)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left bg-[#f8ebd0] hover:bg-[#f3e1bc] border-b-2 border-[#132a35] transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-sm font-bold text-[#a84528]">{item.number}</span>
                      <div>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#566467]">
                          {item.course}
                        </p>
                        <h3 className="text-xl md:text-2xl font-semibold text-[#132a35] mt-0.5">{item.title}</h3>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[#132a35] flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "" : "-rotate-90"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 space-y-6">
                          <p className="text-[#45585c] text-sm md:text-base leading-relaxed max-w-4xl">
                            {item.summary}
                          </p>

                          <div>
                            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#a84528] mb-3 flex items-center gap-2">
                              <BookOpen className="h-4 w-4" aria-hidden="true" /> Key Engineering Takeaways
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                              {item.learnings.map((learning) => (
                                <div
                                  key={learning}
                                  className="flex items-start gap-2.5 p-3 border border-[#132a35]/25 bg-[#fcf0d2] text-sm text-[#132a35]"
                                >
                                  <CheckCircle2 className="h-4 w-4 text-[#236b66] flex-shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{learning}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#a84528] mb-3 flex items-center gap-2">
                              <Code2 className="h-4 w-4" aria-hidden="true" /> Published Labs in Repository
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                              {item.projects.map((proj) => (
                                <a
                                  key={proj.name}
                                  href={`${GITHUB_BASE}/${proj.path}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-3.5 border border-[#132a35] bg-[#fff8e6] hover:bg-[#f3e1bc] transition-colors flex flex-col justify-between"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <strong className="text-sm font-semibold text-[#132a35]">{proj.name}</strong>
                                    <ArrowUpRight className="h-4 w-4 text-[#a84528] flex-shrink-0" aria-hidden="true" />
                                  </div>
                                  <span className="text-xs text-[#45585c] mt-2 leading-relaxed">{proj.desc}</span>
                                </a>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>
              )
            })}
          </div>
        </section>
      </div>
    </>
  )
}
