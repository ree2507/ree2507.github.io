---
title: Automated Waste Sorting
date: 2026-03-01
period: Mar 2026 - May 2026
role: Computer vision project
stack:
  - Python
  - YOLOv8
  - Ultralytics
  - Jupyter Notebook
summary: YOLO detector that sorts waste into six recyclable categories, trained on a relabeled public dataset.
repo: https://github.com/ree2507/otomisasi-pemilahan-sampah
---

## Context

Sorting waste by hand is slow and inconsistent, and much of what ends up mixed could be recycled if it were separated at the source. A detector that labels waste from a camera frame is the first step toward automating that separation. The public dataset I started from had 44 classes, many of them near-duplicates or too rare to learn from.

## What I did

- Remapped 44 dataset classes into six usable categories (plastic, paper, metal, glass, organic, residue) and dropped the unknown class, rewriting labels across the train, validation and test splits.
- Trained YOLOv8n and YOLOv8s at 640 px for 50 epochs with mixed precision on an RTX 2050, then compared them on the validation split.
- Ran the best weights on held-out images and video clips to check detections outside the training set.
- Kept the label mapping notebooks and every training run in the repo so the class mapping and the per-epoch metrics can be reproduced.

## Result

YOLOv8s was the better of the two: mAP50 0.63, mAP50-95 0.43, precision 0.64 and recall 0.62 after 50 epochs. YOLOv8n trained in less than half the time but plateaued lower, at mAP50 0.39. Six classes is a coarse split and the dataset is small, so this is a prototype rather than a production sorter.
