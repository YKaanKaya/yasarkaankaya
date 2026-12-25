import { ShowcaseApp } from "./components/ShowcaseApp"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "PyTorch for Deep Learning Professional Certificate | Kaan Kaya",
  description:
    "44 documented PyTorch notebooks covering custom training loops, CNN/ResNet/Siamese architectures, Optuna hyperparameter tuning, Stable Diffusion, Transformers, MLflow, and ONNX deployment.",
  keywords: [
    "PyTorch",
    "deep learning",
    "neural networks",
    "computer vision",
    "NLP",
    "transformers",
    "Optuna",
    "ONNX",
    "MLflow",
    "DeepLearning.AI",
  ],
  openGraph: {
    title: "PyTorch for Deep Learning Professional Certificate | Kaan Kaya",
    description:
      "44 documented PyTorch implementations spanning neural network fundamentals, Optuna optimization, advanced architectures, and ONNX export.",
    type: "website",
    url: "https://yasarkaankaya.com/showcase/PyTorchDeepLearning/",
  },
  alternates: {
    canonical: "https://yasarkaankaya.com/showcase/PyTorchDeepLearning/",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PyTorchDeepLearningPage() {
  return (
    <article itemScope itemType="https://schema.org/TechArticle">
      <meta itemProp="name" content="PyTorch for Deep Learning Professional Certificate Showcase" />
      <meta
        itemProp="description"
        content="44 documented PyTorch notebooks and implementations across neural networks, Optuna optimization, transformers, and ONNX deployment."
      />
      <meta itemProp="author" content="Kaan Kaya" />
      <ShowcaseApp />
    </article>
  )
}
