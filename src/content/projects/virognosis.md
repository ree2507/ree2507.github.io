---
title: Virognosis
date: 2026-11-01
period: Nov 2026 - now
role: Thesis research
stack:
  - PyTorch
  - Hugging Face Transformers
  - DNABERT-2
  - Caduceus-Ph
  - Nucleotide Transformer v2
  - FastAPI
  - scikit-learn
summary: Comparing three genomic foundation models on dengue serotype classification from whole genomes, then serving the best one through a web app.
---

## Context

Dengue has four serotypes (DENV-1 to DENV-4). A second infection by a different serotype can trigger antibody-dependent enhancement, which raises the risk of severe disease, so identifying the serotype early matters for treatment and surveillance.

The common identification method aligns a sample against a reference database. That breaks down when the virus mutates away from the reference, and it is slow at scale. Genomic foundation models can classify a sequence without alignment, but published comparisons use different datasets, sequence lengths and evaluation protocols, and rarely report computational cost. The proposal's literature review found no web tool that takes a whole dengue genome and returns its serotype.

## What I did

- Collect complete DENV genomes (10,000 to 11,000 bp) from NCBI Virus, filter ambiguous bases and duplicates, balance the four classes, and split 70:15:15 once with a fixed seed so every model sees the same partitions.
- Fine-tune three models that tokenize DNA differently: DNABERT-2 (BPE with ALiBi), Caduceus-Ph (character-level BiMamba), and Nucleotide Transformer v2 (non-overlapping 6-mers with RoPE). The classification head, optimizer, learning rate, batch size and early stopping stay identical across all three.
- Train each model on five seeds on a Kaggle Tesla T4 and record accuracy, macro precision, recall and F1 next to parameter count, peak GPU memory, training time and inference latency.
- Serve the best model as a FastAPI REST endpoint with a browser page. The backend validates a single FASTA input (header, length range, ACGT only) before tokenizing, and returns the predicted serotype with its confidence and class probabilities.

## Result

In progress. The comparison and the web prototype are the deliverable of my thesis; no final numbers yet.
