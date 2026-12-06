---
hide:
  - toc
---

# 附录 B ：作者夹杂的私货——一些学习路线 { .section-page-title }

> [返回 AI 与 Vibe Coding](vibe-coding.md#b)

>这里推荐一些比较经典的官方文档和学习资料，大家可以根据自己的兴趣选择阅读。你完全不需要盯着文字看，更多是让AI给你概括，对于你个人情况需要的内容，文档是教参，AI是老师。

>看不懂，没耐心看也不要紧，先做起来再说，在开发过程中，哪里遇到问题了再去查阅哪里。

## **1. STM32：嵌入式开发与硬件配置**

<div class="article-box" markdown="1">

- [STM32 官方入门教程（ST Wiki）](https://wiki.st.com/stm32mcu/wiki/STM32StepByStep:STM32_step_by_step_overview)

    从开发工具安装、GPIO 配置、LED 控制到 UART 通信，适合第一次接触 STM32 的同学。

- [STM32CubeMX 官方介绍](https://wiki.st.com/stm32mcu/wiki/STM32CubeMX_introduction)

    了解 GPIO、定时器、时钟树和外设初始化。重点理解 Agent 是怎样配置芯片资源、生成底层初始化代码的。

- [STM32CubeF1 官方 GitHub 仓库](https://github.com/STMicroelectronics/STM32CubeF1)

    包含 STM32F1 系列的 HAL 驱动、CMSIS 和官方示例。可以对照 Agent 生成的程序，看看 HAL 库函数究竟来自哪里。

</div>

## **2. YOLOv8：Python 环境与计算机视觉**

<div class="article-box" markdown="1">

- [Ultralytics YOLOv8 官方文档（中文）](https://docs.ultralytics.com/zh/models/yolov8/)

    了解 YOLOv8 的基本功能、模型类型、训练和推理方式。建议优先阅读目标检测部分。

- [Ultralytics 安装与快速入门](https://docs.ultralytics.com/zh/quickstart/)

    学习如何安装依赖、使用 Python API，以及从终端调用模型。注意使用 YOLOv8 实例时应明确指定相应权重，例如 `yolov8n.pt`。

- [PyTorch 官方安装文档](https://docs.pytorch.org/get-started/locally/)

    了解 PyTorch 与 CUDA、GPU、操作系统之间的关系。尤其推荐给曾经被 CUDA 版本和环境冲突折磨过的同学。

</div>

## **3. MuJoCo：物理仿真与机器人建模**

<div class="article-box" markdown="1">

- [MuJoCo 官方 GitHub 仓库](https://github.com/google-deepmind/mujoco)

    了解项目整体结构、安装方式，以及官方维护的相关资源。

- [MuJoCo Python API 官方文档](https://mujoco.readthedocs.io/en/stable/python.html)

    了解 Python 程序如何创建、加载和运行物理仿真，以及 Agent 是如何调用仿真器的。

- [MuJoCo Modeling 官方教程](https://mujoco.readthedocs.io/en/stable/modeling.html)

    学习如何建立机器人模型，理解连杆、关节、质量、惯量和运动自由度等概念在仿真中的表达方式。

- [MJCF XML Reference](https://mujoco.readthedocs.io/en/stable/XMLreference.html)

    这是 MuJoCo 模型格式的参考手册。当 Agent 生成或修改 XML 文件时，可以用它检查各项参数的含义。

</div>

## **4. 硬核 AI 知识**

<div class="article-box" markdown="1">

不建议大家用做题区思维学AI，即没有必要看完教程再实践，边做边学，做到哪学到哪，学到赚到。

- 具身智能入门指南：
    - <https://github.com/tianxingchen/Embodied-AI-Guide>
- Stanford CS231N（计算机视觉）：
    - <https://cs231n.stanford.edu/>
- 强化学习的数学原理：
    - [bilibili.com/video/BV1sd4y167NS/](https://www.bilibili.com/video/BV1sd4y167NS/)
- LocoMotion：
    - <https://github.com/LocoWiki/LocoWiki>
- AI Agent：
    - <https://github.com/datawhalechina/Agent-Learning-Hub>
    - <https://github.com/shareAI-lab/learn-claude-code>
- 深度学习与机器学习：
    - <https://www.bilibili.com/video/BV16jyuBBEom> 
    - <https://www.bilibili.com/video/BV1if4y147hS/>   
- cs336——大模型是怎样炼成的：  
  - 官方英文版：https://cs336.stanford.edu/spring2025/  
  - 更推荐中文版：https://datawhalechina.github.io/diy-llm/  

</div>
