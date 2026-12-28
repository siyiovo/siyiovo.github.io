---
title: "RoboMaster AwakeLion"
description: "ROS2 LiDAR-inertial autonomous navigation and extreme-outlier 3D point-cloud global relocalization for Foshan University's AwakeLion team—RoboMaster 2025 National 2nd Prize."
translationKey: rm-awakelion
weight: 3
group: "slam"
category: "RoboMaster · SLAM & Nav"
period: "2023.09–2025.06"
role: "Navigation Algorithm Lead"
status: "RMUC 2025 Nat. 2nd"
image: "images/rm-awakelion-2025-sentry.jpg"
imageAlt: "Foshan University AwakeLion No. 7 autonomous sentry robot with top-mounted 3D LiDAR occupying the center gain zone during RoboMaster 2025"
imageCaption: "RoboMaster 2025 Fujian Match 55: Foshan University AwakeLion's 2025 No. 7 sentry robot (blue) with top-mounted 3D LiDAR holding the center gain zone. Source: official RoboMaster Bilibili broadcast BV1cfX8Y8Eiz."
metrics:
  - "RMUC 2025 Nat. 2nd"
  - "34 ms @ 3.8% Inliers"
  - "Guangdong 1st (2025)"
  - "0.5° Rot / 0.3 m Trans"
tags:
  - "C++"
  - "ROS2"
  - "Point-LIO"
  - "PROSAC"
  - "SE(3) Schur LM"
---

## Arena Background & Challenges

In RoboMaster high-speed combat, autonomous sentry robots navigate dynamic obstacles, aggressive accelerations, and geometrically degenerate tunnel passages. As Navigation Algorithm Lead for Foshan University's AwakeLion team, I led the onboard ROS2 autonomous navigation system and an extreme-outlier Coarse-to-Fine 3D point-cloud global relocalization pipeline supporting loop closure and decision-triggered relocalization.

## Technical Implementation

- **Tightly-Coupled Odometry & Navigation**: Deployed Point-LIO for high-dynamic de-skewed point clouds and odometry, integrated into ROS2 Navigation for real-time mapping and trajectory planning under rapid arena maneuvers.
- **High-Outlier Coarse Registration**: Extended TCF stage-1 Scale Consistency (SAC) filtering with a maximum-clique heuristic to extract approximate inlier sets, replacing standard RANSAC with PROSAC to prioritize high-probability hypotheses for higher recall and faster convergence.
- **Degeneracy-Robust Fine Registration**: Applied Schur-complement decomposition to decouple `SE(3)` rotation and translation blocks, aligning the separated subspaces to physical motion directions before separate Levenberg-Marquardt solves to suppress drift in tunnel degeneracy.

## Validation & 2025 Season Awards

- **Extreme-Outlier Relocalization**: On `KITTI_09` (`3.8%` inlier ratio), 100-run average registration latency reached **`34 ms`** with **`0.5°`** rotation error and **`0.3 m`** translation error, maintaining stability through tunnel sections without noticeable degradation.
- **Competition Awards**:
  - RoboMaster 2025 University Championship (RMUC) — **National Second Prize**
  - RoboMaster 2025 Southern Regional Competition — **Guangdong First Prize**
  - RoboMaster 2024 University Championship (RMUC) — **National Third Prize**

<figure class="detail-gallery">
  <img src="/images/rm-awakelion-2025-finals.jpg" alt="Foshan University AwakeLion R&D lineup at the RoboMaster 2025 National Finals" width="1553" height="873" loading="lazy">
  <figcaption>RoboMaster 2025 National Finals Match 39: Foshan University AwakeLion R&D representative lineup (left). Source: official RoboMaster Bilibili broadcast BV1ojhEzGEH6.</figcaption>
</figure>

## Supporting Open-Source Tools

Companion point-cloud and navigation utilities developed alongside competition work are published on GitHub:

- [pcl_registration_visualizer](https://github.com/siyiovo/pcl_registration_visualizer): Interactive PCL visualizer for inspecting step-by-step iterative registration convergence.
- [linefit_ground_segmentation_with_details](https://github.com/siyiovo/linefit_ground_segmentation_with_details): Annotated source walkthrough of LiDAR ground plane segmentation.
- [pcd2octomap](https://github.com/siyiovo/pcd2octomap): Point-cloud (`.pcd`) to OctoMap (`.bt / .ot`) voxel conversion utility for navigation mapping.
- [gradient_cost_plugin](https://github.com/siyiovo/gradient_cost_plugin): Terrain-slope aware ROS `costmap_2d` plugin layer.
