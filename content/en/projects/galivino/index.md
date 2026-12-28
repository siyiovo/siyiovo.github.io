---
title: "GaliVINO"
description: "Lightweight continuous-time visual-inertial odometry for edge platforms such as Sophgo SG2002, unifying asynchronous sensing on SGal(3) with Gaussian process priors."
translationKey: galivino
weight: 1
group: "slam"
category: "Continuous-Time VIO"
period: "2026.10–Present"
role: "Project Lead"
status: "In Progress"
metrics:
  - "SGal(3) Manifold"
  - "WNOJ / WNOA GP Priors"
  - "O(1) Continuous Query"
  - "CVI_VPSS + VB Zero-Copy"
tags:
  - "C++"
  - "SGal(3)"
  - "Gaussian Process"
  - "Schur ESKF"
  - "SG2002"
---

## Problem & Edge Constraints

Deploying visual-inertial odometry on constrained edge hardware such as Sophgo SG2002 (single-core ARM Cortex-A53) exposes two coupled bottlenecks: handling asynchronous multi-sensor timestamps and time offsets without discretizing away motion continuity, and keeping CPU load bounded while image capture, encoding, and state estimation run concurrently. GaliVINO addresses both through continuous-time Lie group modeling and zero-copy hardware pipelining.

## Continuous-Time Manifold & GP Formulation

- **Space-Time `SGal(3)` Filtering**: Unifies orientation, velocity, position, and time variable `t` on the Special Galilean group `SGal(3)` for consistent space-time uncertainty propagation.
- **Local Gaussian Process Priors**: Combines a WNOJ prior for translation with a WNOA prior for rotation, deriving closed-form right-Jacobian inverses on the manifold for continuous interpolation.
- **Native Asynchronous Fusion**: Supports asynchronous observations directly with `O(1)` continuous trajectory querying at arbitrary timestamps.

## Decoupled Initialization & Lightweight Backend

- **NEC Decoupled Calibration**: Uses the Normal Epipolar Constraint (NEC) to decouple rotation from translation during initialization, enabling online calibration of gyroscope bias, camera-IMU extrinsics, and time offset `t_d`.
- **Schur-Complement Filtering**: Decouples landmark observations from pose covariance via Schur complement elimination to keep per-frame computation compact on single-core CPUs.

## SG2002 Zero-Copy Hardware Pipeline

- **Zero-Copy Image Path**: Uses Sophgo `CVI_VPSS` and `VB` (Video Buffer) pools to pass frames without redundant memory copies.
- **TPU Offloading**: Binds visual input encoding to the on-chip TPU, preserving Cortex-A53 compute budget for state estimation.

## Current Status

Core `SGal(3)` manifold derivations, Gaussian process priors, and prototype modules are complete. EuRoC accuracy benchmarks and SG2002 single-core runtime profiling are currently under validation.
