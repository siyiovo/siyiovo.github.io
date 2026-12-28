---
title: "RoboMaster 醒狮战队"
description: "佛山大学醒狮战队（AwakeLion）基于 ROS2 的激光-惯性自动导航与极端外点率 3D 点云全局重定位系统，获 RoboMaster 2025 全国二等奖与广东省一等奖。"
translationKey: rm-awakelion
weight: 3
group: "slam"
category: "RoboMaster · 导航定位"
period: "2023.09–2025.06"
role: "导航算法负责人"
status: "2025 赛季国二 / 省一"
image: "images/rm-awakelion-2025-sentry.jpg"
imageAlt: "RoboMaster 2025 赛场中佛山大学醒狮战队 7 号哨兵机器人携带顶部 3D 激光雷达占领中心增益区"
imageCaption: "RoboMaster 2025 福建站第 55 场实况：佛山大学醒狮战队 2025 赛季 7 号哨兵机器人（蓝色）携带顶部激光雷达占领中心增益区。影像源自 Bilibili 官方赛事录像 BV1cfX8Y8Eiz。"
metrics:
  - "RMUC 2025 全国二等奖"
  - "34 ms 配准 (3.8% 内点)"
  - "RMUC 2025 广东省一等奖"
  - "0.5° 旋转 / 0.3 m 平移"
tags:
  - "C++"
  - "ROS2"
  - "Point-LIO"
  - "PROSAC"
  - "SE(3) Schur LM"
---

## 赛场背景与挑战

在 RoboMaster 机甲大师赛的高动态对抗中，全自动哨兵机器人需要高速穿梭复杂地形并自主执行巡逻、占点与回防决策。针对赛场动态遮挡、剧烈加减速以及过洞隧道等几何退化环境，我在佛山大学醒狮战队（AwakeLion）主导上位机 ROS2 自动导航与极端外点率 Coarse-to-Fine 3D 点云全局重定位系统，支撑回环检测与决策触发全局重定位。

## 核心算法与系统实现

- **紧耦合里程计与导航集成**：采用 Point-LIO 激光雷达-惯性紧耦合里程计输出高动态去畸变点云与高频位姿，完整接入 ROS2 Navigation 实现高速运动下的实时建图与全局/局部路径规划。
- **高外点率粗配准**：针对 TCF 一阶段尺度一致性（SAC）筛选结果引入最大团思想快速提取近似内点集；将传统 RANSAC 替换为 PROSAC，优先从高置信度内点子集求解位姿，在保证高召回率的同时大幅压缩迭代次数。
- **退化鲁棒精配准**：在精配准阶段通过舒尔补分解消除 `SE(3)` 旋转与平移块耦合，分离旋转与平移子空间并对齐至真实物理运动方向分别进行 LM 最小二乘求解，在过洞隧道等长廊退化场景中显著抑制漂移。

## 实测指标与赛季成果

- **极端外点率重定位验证**：在 `KITTI_09`（内点比仅 `3.8%`）数据集上连续测试 100 次，平均配准耗时 **`34 ms`**，旋转误差 **`0.5°`**，平移误差 **`0.3 m`**；实车过洞退化场景定位精度稳定无明显漂移。
- **RoboMaster 竞赛获奖**：
  - 全国大学生机器人大赛 RoboMaster 2025 机甲大师超级对抗赛 **全国二等奖**
  - 全国大学生机器人大赛 RoboMaster 2025 区域赛（南部赛区）**广东省一等奖**
  - 全国大学生机器人大赛 RoboMaster 2024 机甲大师超级对抗赛 **全国三等奖**

<figure class="detail-gallery">
  <img src="/images/rm-awakelion-2025-finals.jpg" alt="RoboMaster 2025 超级对抗赛全国赛佛山大学醒狮战队研发代表阵容" width="1553" height="873" loading="lazy">
  <figcaption>RoboMaster 2025 超级对抗赛全国赛第 39 场：佛山大学醒狮战队（左）研发代表阵容官方画面（源自 Bilibili 官方录像 BV1ojhEzGEH6）。</figcaption>
</figure>

## 配套开源工具与模块

备赛与算法验证期间整理的配套开源工程与点云工具均托管于 GitHub：

- [pcl_registration_visualizer](https://github.com/siyiovo/pcl_registration_visualizer)：基于 PCL 的点云配准迭代过程交互式可视化调试工具。
- [linefit_ground_segmentation_with_details](https://github.com/siyiovo/linefit_ground_segmentation_with_details)：激光雷达地面分割逐行注释与几何参数解析。
- [pcd2octomap](https://github.com/siyiovo/pcd2octomap)：面向导航建图的 PCD 点云到 OctoMap（`.bt / .ot`）体素转换工具。
- [gradient_cost_plugin](https://github.com/siyiovo/gradient_cost_plugin)：面向坡度与起伏地形的 ROS `costmap_2d` 梯度代价地图插件。
