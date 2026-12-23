import { type StudentTerm } from "../types";

export const studentTerms: StudentTerm[] = [
  {
    term: "Fall 2026",
    theme: "Remembering and forgetting in micro-LLMs",
    students: [
      {
        name: "Pranav Azad",
        graduationYear: "'27",
        projectTitle:
          "Mimicking Human Solving Techniques for the Rubik's Cube",
        documents: {
          paper: "https://arxiv.org/abs/2612.06477",
        },
        advisors: ["Eren Bilen"],
      },
      {
        name: "Jane Dalessio",
        graduationYear: "'27",
        projectTitle: "Removing Learned Bias from a Micro-LLM: Data Editing, Fine Tuning, and Activation Steering Compared",
        documents: {
          report: "/student-reports/fall2026/dalessio.pdf",
          poster: "/student-reports/fall2026/dalessio-poster.pptx",
        },
      },
      {
        name: "Adacus Greene",
        graduationYear: "'27",
        projectTitle: "Storage Capacity of Micro-LLMs: How much can it learn?",
        documents: {
          repo: "https://github.com/AdacusG/Storage-Capacity-of-Micro-LLMs",
          poster: "/student-reports/fall2026/greene-poster.pptx",
        },
      },
      {
        name: "Khang Ho",
        graduationYear: "'28",
        projectTitle: "Prompt Layout and Token Position Sensitivity in a Small Transformer",
        documents: {
          report: "/student-reports/fall2026/ho.pdf",
        },
      },
      {
        name: "Hemanth Kapa",
        graduationYear: "'27",
        projectTitle: "Unsupervised Identification of Membrane Subcompartments in Cryo-Electron Tomography",
        documents: {
          report: "/student-reports/fall2026/kapa.pdf",
        },
        secondaryProjectTitle: "Muggulu",
        secondaryDocuments: {
          "blog post": "https://hemanthkapa.github.io/writings/muggulu.html",
        },
      },
      {
        name: "John Lee",
        graduationYear: "'27",
        projectTitle: "Generalization of Algorithmic Tasks in Micro-LLMs. (Preliminary report for departmental honors.)",
        documents: {
          report: "/student-reports/fall2026/lee.pdf",
        },
      },
      {
        name: "Mason Macek",
        graduationYear: "'27",
        projectTitle: "Predicting NBA Game Outcomes: Neural networks, dynamic Elo ratings and ensemble learning",
        documents: {
          poster: "/student-reports/fall2026/macek-poster.png",
        },
      },
      {
        name: "Rayyan Madraswala",
        graduationYear: "'29",
        projectTitle: "Can a Tool Lock Protect a Minecraft Agent from a Sign-Based Prompt Injection?",
        documents: {
          report: "/student-reports/fall2026/madraswala.pdf",
        },
      },
      {
        name: "Harrison Nguyen",
        graduationYear: "'27",
        projectTitle: "Capacity of Tiny Transformers for Random Phone Numbers: Width, Training Length and Weight Decay",
        documents: {
          report: "/student-reports/fall2026/harrison-nguyen.pdf",
        },
      },
      {
        name: "Phu Nguyen",
        graduationYear: "'27",
        projectTitle: "Conditional Instruction Following in Small Decoder-Only Transformers: Mechanistic Reuse and Compositional Generalization. (Preliminary report for departmental honors.)",
        documents: {
          report: "/student-reports/fall2026/phu-nguyen.pdf",
        },
      },
      {
        name: "Nhat (Kevin) Nguyen",
        graduationYear: "'30",
        projectTitle: "A Hippocampus Inside the Model: Keeping Old Memories with Sleep",
        documents: {
          report: "/student-reports/fall2026/kevin-nguyen.pdf",
          poster: "/student-reports/fall2026/kevin-nguyen-poster.pptx",
        },
      },
      {
        name: "Son Nguyen",
        graduationYear: "'27",
        projectTitle: "Expert Concepts or Generated Concepts?: Reproducing Post-hoc and Label-free Concept Bottleneck Models on CUB and Comparing Their Concept Sets on a Shared Backbone. (Preliminary report for departmental honors.)",
        documents: {
          report: "/student-reports/fall2026/son-nguyen.pdf",
        },
      },
      {
        name: "Aaron Shin",
        graduationYear: "'27",
        projectTitle: "How One AdamW Second Moment Shapes Attention Scaling Across Input Lengths",
        documents: {
          report: "/student-reports/fall2026/shin.pdf",
        },
      },
      {
        name: "Sofia Taroncher",
        graduationYear: "'28",
        projectTitle: "Remembering and Forgetting Real-Valued Chemical Data: A Study of Molecular Weight Recall in Neural Networks",
        documents: {
          report: "/student-reports/fall2026/taroncher.pdf",
        },
      },
      {
        name: "Latherine Vo",
        graduationYear: "'28",
        projectTitle: "How a Small Local Language Model Uses Retrieved Passages: A Case Study in Wastewater Aeration",
        documents: {
          report: "/student-reports/fall2026/vo.pdf",
        },
      },
    ],
  },
  {
    term: "Summer 2026",
    theme: "Generalization in micro-LLMs",
    students: [
      {
        name: "Pranav Azad",
        graduationYear: "'27",
        projectTitle:
          "Analysis of human Rubik's cube solves by deep neural networks",
        advisors: ["Eren Bilen"],
      },
      {
        name: "Ty Chermsirivatana",
        graduationYear: "'27",
        projectTitle: "Investigating wide beam search for grammar-constrained decoding in small language models",
        documents: {
          paper: "https://arxiv.org/abs/2608.25761",
        },
      },
      {
        name: "Zachary Deitch",
        graduationYear: "'27",
        projectTitle: "Discovering latent factors in financial models via LLMs",
      },
      {
        name: "Adacus Greene",
        graduationYear: "'27",
        projectTitle:
          "Shorter Sequences or Larger Vocabularies? Comparing Token Packing Strategies in Tiny Transformers",
        advisors: ["John MacCormick"],
        documents: {
          report: "/student-reports/summer2026/greene.pdf",
        },
      },
      {
        name: "Biruk Kebede",
        graduationYear: "'29",
        projectTitle: "Transformer Error Correction",
        advisors: ["John MacCormick"],
      },
      {
        name: "John Lee",
        graduationYear: "'27",
        projectTitle: "LLM generalization for fixed-length inputs",
        advisors: ["John MacCormick"],
        documents: {
          report: "/student-reports/summer2026/lee.pdf",
          poster: "/student-reports/summer2026/lee-poster.pdf",
        },
      },
      // {
      //   name: "Sian Phillips",
      //   graduationYear: "'27",
      //   projectTitle: "Memorization in small transformers",
      //   advisors: ["John MacCormick"],
      // },
      {
        name: "Aaron Shin",
        graduationYear: "'27",
        projectTitle: "Infinite-length generalization in micro-LLMs",
        advisors: ["John MacCormick"],
        documents: {
          report: "/student-reports/summer2026/shin.pdf",
          poster: "/student-reports/summer2026/shin-poster.pdf",
        },
      },
      {
        name: "Andrew Stein",
        graduationYear: "'28",
        projectTitle:
          "Incorporating frozen components in neural network architectures",
        advisors: ["John MacCormick"],
      },
    ],
  },
  {
    term: "Spring 2026",
    theme: "Liberating chain-of-thought reasoning in large language models",
    advisors: ["Matt Ferland", "William Goble", "John MacCormick"],
    students: [
      {
        name: "Pranav Azad",
        graduationYear: "'27",
        projectTitle:
          "Evaluating Data Representation and Chain-of-Thought Reasoning for Arithmetic Tasks in Character-Level Language Models",
        documents: {
          report: "/student-reports/spring2026/azad.pdf",
        },
      },
      {
        name: "Youssif Goda",
        graduationYear: "'26",
        projectTitle:
          "Hardware Comparison on Tiny Shakespeare (Character-Level nanoGPT)",
        documents: {
          report: "/student-reports/spring2026/lee-sanchez-goda.pdf",
          poster: "/student-reports/spring2026/goda-lee-sanchez-poster.pdf",
        },
      },
      {
        name: "Mubashshir Alam Ifrad",
        graduationYear: "'26",
        projectTitle: "Transformer Reasoning Research",
        documents: {
          report: "https://github.com/Ifrad/transformer-reasoning-research",
        },
      },
      {
        name: "Tayyaba Jadoon",
        graduationYear: "'26",
        projectTitle:
          "Reasoning Without Generalization: A Comparison of Direct, Chain-of-Thought, and Scratchpad Training Paradigms on Out-of-Distribution Arithmetic",
        documents: {
          report: "/student-reports/spring2026/tayyaba.pdf",
        },
      },
      {
        name: "Hemanth Surya Ganesh Kapa",
        graduationYear: "'27",
        projectTitle: "Latent Chain-of-Thought via Looped Transformers",
        documents: {
          report:
            "https://github.com/hemanthkapa/comp560-hkapa/blob/main/latent-cot-nanogpt/FINAL_REPORT.md",
        },
      },
      {
        name: "John Lee",
        graduationYear: "'27",
        projectTitle:
          "Hardware Comparison on Tiny Shakespeare (Character-Level nanoGPT)",
        documents: {
          report: "/student-reports/spring2026/lee-sanchez-goda.pdf",
          poster: "/student-reports/spring2026/goda-lee-sanchez-poster.pdf",
        },
      },
      {
        name: "Rayyan Faiz Madraswala",
        graduationYear: "'29",
        projectTitle:
          "Routing Between Generation and Retrieval in a Fine-Tuned DistilGPT-2 Calculator Agent",
        documents: {
          report: "/student-reports/spring2026/madraswala.pdf",
        },
      },
      {
        name: "Coby McClellan",
        graduationYear: "'28",
        projectTitle:
          "DataFrame QA: Privacy-Preserving Data Analysis via Schema Metadata",
        documents: {
          poster: "/student-reports/spring2026/mcclellan-poster.pdf",
        },
      },
      {
        name: "Aziz Muminov",
        graduationYear: "'26",
        projectTitle:
          "Cross-Step Activation Mixing Has a Depth-Dependent Design Tradeoff: Preliminary Results on Multi-Digit Addition",
        documents: {
          report: "/student-reports/spring2026/muminov.pdf",
        },
      },
      {
        name: "Phu Nguyen",
        graduationYear: "'27",
        projectTitle:
          "Teaching Arithmetic to a Small Language Model: A Chain-of-Thought Training Study with NanoGPT",
        documents: {
          report: "/student-reports/spring2026/phu-nguyen.pdf",
        },
      },
      {
        name: "Son Nguyen",
        graduationYear: "'27",
        projectTitle: "Transformer Algebra for Reverse-Then-Add Composition",
        documents: {
          report:
            "https://github.com/sonnguyen123526/comp560-sonnguyen/blob/main/transformer-algebra/Final_Report.MD",
        },
      },
      {
        name: "Radiath Kamal Patwary",
        graduationYear: "'26",
        projectTitle:
          "From Readings About LLM Reasoning and Some Research Experiments",
        documents: {
          report: "/student-reports/spring2026/patwary.pdf",
        },
      },
      {
        name: "Lam Pham",
        graduationYear: "'28",
        projectTitle:
          "Optimizing nanoGPT for Multi-Digit Addition through Hardware, Algorithm, and MLOps Restructuring",
        documents: {
          report: "/student-reports/spring2026/pham.pdf",
        },
      },
      {
        name: "Rohan Piya",
        graduationYear: "'28",
        projectTitle:
          "Can Chain-of-Thought Improve Algorithmic Reasoning in Small Language Models?",
        documents: {
          report: "/student-reports/spring2026/piya.pdf",
        },
      },
      {
        name: "Niloy Saha",
        graduationYear: "'27",
        projectTitle:
          "What Tiny GPTs Can Represent and What They Actually Learn",
        documents: {
          report: "/student-reports/spring2026/niloy.pdf",
        },
      },
      {
        name: "Maximo Sanchez",
        graduationYear: "'26",
        projectTitle:
          "Hardware Comparison on Tiny Shakespeare (Character-Level nanoGPT)",
        documents: {
          report: "/student-reports/spring2026/lee-sanchez-goda.pdf",
          poster: "/student-reports/spring2026/goda-lee-sanchez-poster.pdf",
        },
      },
      {
        name: "Aaron Shin",
        graduationYear: "'27",
        projectTitle:
          "Target Masking in a Tiny Transformer: Higher Ceiling, Not Faster Convergence",
        documents: {
          report:
            "https://github.com/aaronshin43/comp560-aaronshin43/blob/main/FINAL_REPORT.md",
        },
      },
    ],
  },
];
