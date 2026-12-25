"use client"

import React, { useState } from "react"
import Script from "next/script"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUpRight, Award, BookOpen, Code, Github, GraduationCap, Sparkles } from "lucide-react"
import { CourseContent } from "./CourseContent"
import { ProjectDemo } from "./ProjectDemo"
import { CodeShowcase } from "./CodeShowcase"

const repoUrl = "https://github.com/YKaanKaya/Machine-learning"
const certUrl = "https://www.coursera.org/account/accomplishments/specialization/U89AFBFR4NMM"

export function ShowcaseApp() {
  const [activeTab, setActiveTab] = useState("overview")

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Machine Learning Specialization",
    description:
      "Implementations from Stanford and DeepLearning.AI's Machine Learning Specialization covering supervised learning, neural networks, clustering, recommenders, and reinforcement learning.",
    provider: {
      "@type": "Organization",
      name: "Stanford University & DeepLearning.AI",
    },
    author: {
      "@type": "Person",
      name: "Kaan Kaya",
    },
  }

  return (
    <>
      <Script id="structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>

      <div className="editorial-case-shell">
        <header className="editorial-case-hero">
          <div>
            <p className="editorial-case-eyebrow">COURSE WORK · CLEARLY CREDITED · STANFORD &amp; DEEPLEARNING.AI</p>
            <h1 className="editorial-case-heading">
              Machine Learning <em>Specialization.</em>
            </h1>
            <p className="editorial-case-lede">
              From-scratch Python, NumPy, scikit-learn, and TensorFlow implementations across all three courses of Andrew Ng&apos;s Stanford curriculum—covering regularized linear and logistic models, neural networks, decision-tree ensembles, anomaly detection, collaborative filtering, and deep Q-learning.
            </p>
            <div className="editorial-case-actions">
              <button
                type="button"
                onClick={() => setActiveTab("demos")}
                className="editorial-primary-btn"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Interactive Demos
              </button>
              <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary-btn">
                <Github className="h-4 w-4" aria-hidden="true" /> Notebooks Repo{" "}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={certUrl} target="_blank" rel="noopener noreferrer" className="editorial-secondary-btn">
                <Award className="h-4 w-4" aria-hidden="true" /> Verified Certificate{" "}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="editorial-case-tags">
              <span>Python &amp; NumPy</span>
              <span>scikit-learn</span>
              <span>TensorFlow</span>
              <span>Decision Ensembles</span>
              <span>Recommenders</span>
              <span>Reinforcement Learning</span>
            </div>
          </div>

          <aside className="editorial-case-aside" aria-label="Specialization summary">
            <p className="editorial-aside-title">
              <GraduationCap className="h-4 w-4" aria-hidden="true" /> SPECIALIZATION LEDGER
            </p>
            <dl className="editorial-spec-list">
              <div>
                <dt>Curriculum</dt>
                <dd>3 courses · Stanford &amp; DeepLearning.AI</dd>
              </div>
              <div>
                <dt>Supervised foundations</dt>
                <dd>Gradient descent, regression, neural nets &amp; trees</dd>
              </div>
              <div>
                <dt>Unsupervised &amp; recommenders</dt>
                <dd>K-means, PCA, Gaussian anomaly &amp; matrix factorization</dd>
              </div>
              <div>
                <dt>Sequential decisions</dt>
                <dd>Deep Q-Network (DQN) Lunar Lander agent</dd>
              </div>
            </dl>
          </aside>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 mb-8">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Overview
            </TabsTrigger>
            <TabsTrigger value="demos" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> Demos
            </TabsTrigger>
            <TabsTrigger value="code" className="flex items-center gap-2">
              <Code className="h-4 w-4" /> Code
            </TabsTrigger>
            <TabsTrigger value="course1">Course 1</TabsTrigger>
            <TabsTrigger value="course2">Course 2</TabsTrigger>
            <TabsTrigger value="course3">Course 3</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  tab: "course1",
                  code: "COURSE 01 · SUPERVISED ML",
                  title: "Regression & Classification",
                  desc: "Vectorized gradient descent, feature scaling, polynomial regression, logistic classification, and L1/L2 regularization implemented from first principles in NumPy.",
                },
                {
                  tab: "course2",
                  code: "COURSE 02 · ADVANCED ALGORITHMS",
                  title: "Neural Networks & Decision Trees",
                  desc: "Multi-layer perceptrons, ReLU/softmax activations, Adam optimization, bias/variance diagnostics, random forests, and boosted tree ensembles.",
                },
                {
                  tab: "course3",
                  code: "COURSE 03 · UNSUPERVISED & RL",
                  title: "Clustering, Recommenders & DQN",
                  desc: "K-means, anomaly detection on high-dimensional telemetry, collaborative & content-based recommenders, and continuous-state Deep Q-Learning.",
                },
              ].map((c) => (
                <article key={c.code} className="p-6 border-2 border-[#132a35] bg-[#fff4d8] flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#a84528]">{c.code}</p>
                    <h2 className="text-2xl font-semibold mt-2 text-[#132a35]">{c.title}</h2>
                    <p className="text-sm text-[#45585c] mt-3 leading-relaxed">{c.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab(c.tab)}
                    className="editorial-secondary-btn mt-6 w-full"
                  >
                    Inspect Course Notes
                  </button>
                </article>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="demos">
            <ProjectDemo />
          </TabsContent>

          <TabsContent value="code">
            <CodeShowcase />
          </TabsContent>

          <TabsContent value="course1">
            <CourseContent
              title="Supervised Machine Learning: Regression and Classification"
              description="Foundational supervised learning implemented directly in NumPy before moving to scikit-learn."
              weeks={[
                {
                  title: "Core Implementations: Cost Functions & Gradient Descent",
                  topics: ["Vectorized Linear & Logistic Regression", "Regularized Cost Functions", "Gradient Descent Convergence"],
                  labs: ["Model Representation", "Regularized Logistic Classification", "Feature Engineering & Scaling"],
                  codeSnippets: [
                    {
                      title: "Computing Linear Regression Cost",
                      language: "python",
                      code: `def compute_cost(x, y, w, b):
    """Computes mean squared error cost for 1D linear regression."""
    m = x.shape[0]
    predictions = w * x + b
    total_cost = ((predictions - y) ** 2).sum() / (2 * m)
    return float(total_cost)`,
                    },
                    {
                      title: "Batch Gradient Descent Loop",
                      language: "python",
                      code: `def gradient_descent(x, y, w_in, b_in, alpha, num_iters, cost_fn, grad_fn):
    w, b = float(w_in), float(b_in)
    history = []
    for i in range(num_iters):
        dj_dw, dj_db = grad_fn(x, y, w, b)
        w -= alpha * dj_dw
        b -= alpha * dj_db
        if i < 100000:
            history.append(cost_fn(x, y, w, b))
    return w, b, history`,
                    },
                  ],
                },
              ]}
            />
          </TabsContent>

          <TabsContent value="course2">
            <CourseContent
              title="Advanced Learning Algorithms"
              description="Multi-class neural networks, backpropagation diagnostics, and tree-based ensembles."
              weeks={[
                {
                  title: "Neural Networks, Model Diagnostics & Tree Ensembles",
                  topics: ["Forward & Backward Propagation", "Bias-Variance & Error Analysis", "Decision Trees, Random Forests & XGBoost"],
                  labs: ["Multi-Class Digit Recognition", "Model Selection & Cross-Validation", "Information Gain & Tree Splitting"],
                  codeSnippets: [],
                },
              ]}
            />
          </TabsContent>

          <TabsContent value="course3">
            <CourseContent
              title="Unsupervised Learning, Recommenders & Reinforcement Learning"
              description="Structure discovery, personalized ranking, and experience-replay reinforcement learning."
              weeks={[
                {
                  title: "Clustering, Collaborative Filtering & Deep Q-Networks",
                  topics: ["K-Means & PCA", "Gaussian Density Anomaly Detection", "Collaborative Filtering & DQN Experience Replay"],
                  labs: ["High-Dimensional Anomaly Thresholding", "Movie Recommender Matrix Factorization", "Lunar Lander Continuous Control"],
                  codeSnippets: [],
                },
              ]}
            />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}
