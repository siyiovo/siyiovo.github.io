---
title: "agx-retargeting"
description: "Real-time manifold nonlinear optimization hand retargeting from WebXR and UDEGlove to Revo2 and Wuji Hand: 1.153 ms median solve (8.1x faster than wuji-retargeting)."
translationKey: agx-retargeting
weight: 2
group: "retargeting"
category: "Dexterous Retargeting"
period: "2026.10–2026.11"
role: "Algorithm Developer"
status: "Closed-Source"
metrics:
  - "1.153 ms Median (8.1x)"
  - "1.539 ms P95"
  - "4.898 mm Tip Error (-24%)"
  - "4.501 mm Pinch Error (-52%)"
tags:
  - "Python"
  - "SO(3) / SE(3)"
  - "Pinocchio"
  - "ProxQP"
  - "Numba"
---

## Background

Built for real-time teleoperation and data collection from WebXR hand tracking and UDEGlove to heterogeneous dexterous hands (6-DoF Revo2 and 20-DoF Wuji Hand), this manifold nonlinear optimization framework resolves fingertip jitter, pinch distortion, and high-dimensional solve latency found in conventional geometric IK pipelines. Source code is proprietary; this page documents the mathematical formulation, system architecture, and benchmark validation.

## Manifold Formulation & Global Initialization

- **Unified Input & Palm Basis**: Adapts 21 human hand keypoints to metric coordinates and source timestamps, estimating the palm normal and local frame `F_t` via SVD on wrist and MCP landmarks to align with the robot palm frame `B`.
- **`SO(3)` Cold-Start Alignment**: On first detection or tracking recovery, aligns 21 keypoints against URDF landmark positions via Davenport's `q-method` on `SO(3)`, followed by bounded joint-space fitting.
- **Five Whitened Residual Blocks & Analytical Jacobians**: Uses Pinocchio to handle URDF mimic couplings with full analytical derivatives across five residual categories:
  - **Shape & Pinch (27D)**: Sigmoid distance gating transitions smoothly between wrist-to-tip shape matching and thumb-to-finger pinch preservation, robustified per 3D vector via block Huber kernels.
  - **Distal Orientation (15D)**: Compares fingertip segment directions in fixed `S²` tangent charts using spherical logarithmic maps.
  - **Wrist `SE(3)` Prior (12D)**: Regularizes local wrist correction magnitude and inter-frame variation.
  - **Joint OU Prior & Motion Consistency (`2n+15`D)**: Models continuous-time Ornstein-Uhlenbeck (OU) velocity decay per joint and penalizes frame-to-frame fingertip error drift in input coordinates.

## Analytical Velocity Elimination & Real-Time Solver

- **Reduced State Optimization**: Because non-prior residuals do not depend directly on joint velocity `v`, the bounded conditionally optimal velocity `v*(q)` is substituted analytically, reducing decision variables from `2n+6` to `n+6` (`18 → 12` for Revo2, `46 → 26` for Wuji Hand).
- **Bounded Nonlinear Optimization**: Solves column-scaled damped Gauss-Newton steps through warm-started ProxQP (with a SciPy Dogbox backend option), accelerated with Numba kernels and output soft deadzones.

## Benchmark: ProxQP Backend vs `wuji-retargeting`

Evaluated on identical recorded motion sequences against the open-source `wuji-retargeting` baseline:

| Metric | agx-retargeting (ProxQP) | wuji-retargeting | Improvement |
| --- | ---: | ---: | ---: |
| Median Solve Time | **1.153 ms** | 9.306 ms | **8.1× faster** |
| P95 Solve Time | **1.539 ms** | 22.023 ms | **14.3× faster** |
| Mean Fingertip Position Error | **4.898 mm** | 6.455 mm | **-24%** |
| Mean Pinch Vector Error | **4.501 mm** | 9.396 mm | **-52%** |

## KaRMA Kinematic Reachability Evaluation

Using the [KaRMA](https://arxiv.org/abs/2605.15548) protocol (10,000-state search budget, friction coefficient `0.6`, 228 orientation bins), the left Revo2 URDF (3 independent joints across thumb and index finger with mimic couplings) was benchmarked alongside published Wuji and LEAP baselines:

| Hand Model | KaRMA-T | KaRMA-R | KaRMA-S | Source |
| --- | ---: | ---: | ---: | --- |
| Wuji Hand | 0.033917 | 0.233333 | 0.3516 | Official benchmark |
| LEAP Hand | 0.096917 | 0.303801 | 0.4482 | Official benchmark |
| Revo2 Left | **0.000417** | **0.004386** | — | Local URDF evaluation |

This quantifies the physical reachability envelope of an underactuated 6-DoF mechanism during two-finger in-hand ball rolling, grounding task scoping and hardware selection.
