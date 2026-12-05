---
hide:
  - toc
---

# 具身智能 { .section-page-title }

> [专业方向](../../majors-and-directions.md)

<nav class="article-toc" aria-label="目录"></nav>

<div class="article-box" markdown="1">

具身智能是这几年最火的方向之一。身在机械，大家也或多或少会从机器人方向瞥见这个领域的一二。

阅读此篇前推荐先阅读 [AI 与 Vibe Coding](../research/vibe-coding.md) 篇，建立对人工智能的基础认知。

网上关于具身智能学习路线的教程已经有很多，均由高水平从业者开发。本文仅仅用于帮助大家建立粗略认知，如果阅读本文后觉得感兴趣，可查阅后文结语链接。

</div>

## 一、什么是具身智能？

<div class="article-box" markdown="1">

上一篇里我们介绍到了，可以通过 Agent 让 AI 通过代码操作电脑。那它的这双手是否能伸到现实世界中呢？试想一台机器人，我让它干什么它就能干什么，比如让它帮我把桌上的杯子拿过来？

可以先回想自己拿杯子的过程：看见杯子，伸手靠近，握住，再拿起来。杯子有点滑，你会握紧一些；杯子被别人挪走了，你会跟着调整手的位置。

这个过程中，你的眼睛在获取信息，大脑在决定怎么做，身体在执行动作。动作又改变了你看到、摸到的东西，接着影响下一步怎么做。

**由此，我们可以先把具身智能理解为：智能体借助身体与现实世界环境进行交互，在感知和行动的循环中完成任务。**

机械臂、轮式机器人、人形机器人...太多的载体都可以承载这套过程，我们也可以在仿真环境中研究这些能力。这是一个百花齐放的领域。

</div>

<div class="article-box" markdown="1">

继续深入，**上一篇里“把模型理解为函数”的说法在这里同样适用**

设想一个末端装有摄像头的夹爪机械臂，我们先看看下面这个式子：

$$
a_t=\pi_\theta(o_t,g)
$$

整个过程按角标 $t$ （一个一个时间节点）去组织：

- $o_t$ 和 $g$ 是输入
    - $o_t$ 是机器人在时刻 $t$ 获得的观测，即相机画面
    - $g$ 是人告诉它的目标，比如“拿起杯子”；
- $a_t$ 是输出，也就是这一步要执行的动作。
- $\pi_\theta$ 叫作**策略（Policy）**，可以理解为“根据当前情况决定下一步怎么做”的规则或模型。

机器人执行动作之后，会获得新的观测，再决定下一个动作：

$$
o_t\xrightarrow[\text{目标 }g]{\text{策略}}a_t
\xrightarrow{\text{机器人执行}}o_{t+1}
\xrightarrow{\text{再次决策}}a_{t+1}
$$

**感知、行动、再感知，不断循环**


</div>



## 二、实例

>我们挑一个动作模型，具体看看它和 LLM 的区别。

### 1. 大语言模型（LLM）

<div class="article-box" markdown="1">

假设在对话中问一个 LLM：“怎样把杯子拿起来？”

它会先把输入拆成 token（模型处理信息的最小单元）。模型根据输入和已经生成的内容，逐个预测后续 token，最后还原成文字：

$$
\text{问题}
\xrightarrow{\text{分词}}x_{1:n}
\xrightarrow{\mathrm{LLM}}y_{1:m}
\xrightarrow{\text{解码}}\text{文字回答}
$$

它会回答：“先把手移到杯子旁边，握住杯子，再向上抬起。” 可以看到，模型输出的是一段拿杯子的描述，但显然它没有能力真正做到这个动作。

那如果给它接机械臂, 它能操作机械臂吗?

原则上是不行的, 这涉及到具身模型和 LLM 原理上的区别 (后文会对 Agentic Robotic 进行讨论)
</div>

### 2. 具身智能基础模型（OpenVLA）

<div class="article-box" markdown="1">

[**OpenVLA**](https://openvla.github.io/)  是一个 2024 年发布的开源**视觉—语言—动作模型（Vision-Language-Action Model，VLA）**，遵循我们前面说的原理：输入当前相机画面和文字指令，预测一步机器人动作。

我们仍用“拿起杯子”作为情景。指令记为 $\ell$，相机拍到的 RGB 图片记为 $I_t\in\mathbb{R}^{H\times W\times3}$。$H$、$W$ 表示图片的高和宽，$3$ 表示三个颜色通道。

数据先分成两路(这一步是为了让图像和文字变成模型能够理解的token)：

- 图片经过视觉编码器和投影层，变成模型能处理的视觉特征
- 文字指令编码变成文字 token 

两路信息一起交给模型：

$$
\begin{aligned}
I_t&\xrightarrow{\text{视觉编码、投影}}v_{1:N},\\
\ell&\xrightarrow{\text{分词、嵌入}}e_{1:M},\\
(v_{1:N},e_{1:M})
&\xrightarrow{\text{模型预测}}z_{t,1:7}
\xrightarrow{\text{动作解码}}\mathbf a_t.
\end{aligned}
$$

原版 OpenVLA 沿用类似语言模型逐个预测 token 的方式，用机器人演示训练模型预测动作 token （这些 token 可能对应不同的含义，动作、语言、像素等，但在模型内部本质是一样的）。式子里的 $z_{t,1:7}$ 是表示动作的七个 token，解码后得到七维动作向量：

$$
\mathbf a_t=
\begin{bmatrix}
\Delta x&\Delta y&\Delta z&
\Delta\phi&\Delta\theta&\Delta\psi&g_t
\end{bmatrix}^{\mathsf T}.
$$

前三项表示机械臂末端的位置变化，中间三项表示姿态变化，最后一项 $g_t$ 表示夹爪动作。


假设这个动作是 $x$ 方向移动约 1cm，机器人控制程序接收这组动作，结合当前关节状态，把末端运动要求转换成机器人能够执行的控制指令。

机器人动过之后，相机会拍到新画面，模型进入下一个循环。

这就是动作策略大致的原理

</div>





## 三、具身智能领域的一些概念

<div class="article-box" markdown="1">

这个领域可以大致细分如下（看不懂就快速跳过）：

```text
Embodied Intelligence（具身智能）
├── Perception & Spatial Representation（感知与空间表征）
│   ├── Visual & 3D Perception（视觉与三维感知）
│   ├── Tactile & Proprioceptive Sensing（触觉与本体感知）
│   ├── Multimodal Fusion（多模态融合）
│   └── Localization, Mapping & Scene Understanding（定位、建图与场景理解）
│
├── Embodied Reasoning & Planning（具身推理与任务规划）
│   ├── VLMs & Affordance Reasoning（视觉语言模型与可供性推理）
│   ├── Long-Horizon Planning & Memory（长程任务规划与记忆）
│   └── Human-Robot & Multi-Robot Collaboration（人机与多机器人协作）
│
├── Action Models & Policies（动作模型与策略）
│   ├── Vision-Language-Action Models, VLA（视觉—语言—动作模型）
│   ├── Diffusion & Flow-Matching Policies（扩散与流匹配策略）
│   ├── Action Chunking & Hierarchical Policies（动作分块与分层策略）
│   ├── Cross-Embodiment Generalization（跨本体泛化）
│   └── World Models & Action-Conditioned Prediction（世界模型与动作条件预测）
│
├── Motion & Contact Control（运动与接触控制）
│   ├── Motion Planning & Inverse Kinematics（运动规划与逆运动学）
│   ├── Locomotion & Whole-Body Control（移动与全身控制）
│   ├── Mobile Manipulation（移动操作）
│   ├── Dexterous & Bimanual Manipulation（灵巧操作与双臂协作）
│   └── Force & Compliance Control（力控制与柔顺控制）
│
├── Data & Robot Learning（数据与机器人学习）
│   ├── Teleoperation & Human Demonstrations（遥操作与人类演示）
│   ├── Motion Retargeting（动作重定向）
│   ├── Imitation Learning & Large-Scale Pretraining（模仿学习与大规模预训练）
│   ├── Learning from Human Videos（从人类视频中学习）
│   ├── Self-Supervised Representation Learning（自监督表征学习）
│   ├── RL Post-Training & Online RL（强化学习后训练与在线强化学习）
│   └── Data Curation & Task Adaptation（数据筛选与任务适配）
│
├── Simulation（仿真）
│   ├── Robot & Environment Modeling（机器人与环境建模）
│   ├── Physics, Dynamics & Contact Simulation（物理、动力学与接触仿真）
│   ├── Rendering & Sensor Simulation（渲染与传感器仿真）
│   ├── Synthetic Data & Parallel Training（合成数据与并行训练）
│   ├── Domain Randomization（域随机化）
│   └── Sim-to-Real Transfer（仿真到现实迁移）
│
├── Hardware, Deployment & Evaluation（硬件、部署与评测）
│   ├── Robot Bodies, Sensors & Actuators（机器人结构、传感器与执行器）
│   ├── Real-Time Systems & On-Device Inference（实时系统与端侧推理）
│   ├── Human Intervention & Safety（人工接管与安全约束）
│   └── Benchmarks & Real-World Evaluation（基准测试与真实场景评测）
│
└── Agentic Robotics（智能体机器人）
    ├── Task Decomposition & Planning（任务分解与规划）
    ├── Skill & Tool Use（技能与工具调用）
    ├── Memory & State Tracking（记忆与状态跟踪）
    └── Feedback, Recovery & Replanning（反馈、失败恢复与重新规划）
```



</div>

<div class="article-box" markdown="1">

这么多内容，任何人来看都是一头雾水，我们作为初学者，可以重点关注以下方向：

</div>


### **具身智能基础模型**

<div class="article-box" markdown="1">

具身智能终究要走到现实中，为人类服务。这中间最关键的一环就是具身智能基础模型（VLA / WAM /...）。

如果你告诉机器人“抓杯子”，这涵盖了很多具体步骤：物体在哪、怎么规划动作、等等等等。

在上面的例子中， VLA 模型（Vision-Language-Action）利用视觉和语言输出动作： $a_t=\pi_\theta(o_t,s_t,g)$：$o_t$ 是相机画面，$s_t$ 是关节位置等本体状态，$g$ 是“拿起杯子”这样的语言指令，$a_t$ 则是接下来要执行的动作。$\pi_\theta$ 是 VLA 模型本身，$\theta$ 是模型的参数。

这个场景也可以蕴含很多问题：比如，我要抓起来杯子，抓杯子这个动作本身意味着什么？

世界模型（World Model，WM）希望让机器人对动作的后果有一个预测：比如看到桌上的杯子后，想象如果往左推一下杯子，它可能移到哪里？如果推得太多，杯子会不会倒？

一种简单的世界模型可以写成：

$$
\hat{o}_{t+1}=f_\phi(o_t,a_t)
$$

其中 $o_t$ 是当前观测，比如相机画面；$a_t$ 是假设机器人接下来执行的动作；$\hat{o}_{t+1}$ 是模型预测的下一时刻观测，也是模型的预测结果；$f_\phi$ 是世界模型本身，$\phi$ 是模型的参数。

输入当前画面和“向左推”这个动作，模型就可以尝试预测杯子被推后的画面。

有了这样的预测，机器人可以尝试比较不同动作可能带来的结果，再选择更接近目标的动作。

**世界动作模型（World Action Model，WAM）**则把对未来的预测和动作生成联系起来，让机器人在预测环境变化的同时决定如何行动。

</div>

### **机器人学、动力学与控制**

<div class="article-box" markdown="1">



如前文所述，具身智能基础模型根据观测和任务生成动作。在这个环节中，机器人学等领域则为机器人怎么运动、怎么执行这些动作提供工具。

还是用机械臂抓杯子来举例。我们看到的是机械臂带动夹爪在空间中移动，但真正被驱动的是一个个关节，原理可以展开为：
- **机器人运动学**：讨论关节运动和夹爪位置之间的关系。知道各个关节转了多少，可以算出夹爪在哪里，这叫正运动学；反过来，知道希望夹爪到达的位置，可以求一组关节角度，这叫逆运动学。
- **动力学**：考虑力和运动的关系。机械臂的连杆有重量，运动时会受到重力、惯性和接触力等影响，这些都会影响驱动关节所需要的力或力矩。
- **控制**：机械臂如何按照上述目标运动。控制器接收目标关节位置，再结合编码器反馈的实际位置调节电机，让误差逐渐减小，这就是反馈控制。

这些知识和我们在课程里学到的机器人学、机电控制中的控制章节等内容都有联系，这两个课程可以重点学习下。

</div>


### **感知**

<div class="article-box" markdown="1">

感知是机器人获取自身与环境信息的过程。比如：

- 相机提供视觉信息，帮助机器人识别、定位杯子
- 指尖的触觉传感器感知接触力的大小、方向，帮助判断是否接触、是否打滑
- 机械臂上电机关节的编码器会提供关节位置等本体信息，机器人就知道自己现在处于什么姿态。

这些信息来自不同的传感器，形式也不同，因此称为不同的**模态**。

具身策略可以同时接收视觉和本体状态等输入，把它们结合起来判断下一步动作，这个过程就涉及**多模态感知和传感器融合**。

</div>

### **具身与硬件** 

<div class="article-box" markdown="1">

还是拿杯子这个任务，我们用来夹住杯子的东西叫做夹爪，当然也可以换成灵巧手、吸盘等，统称“末端执行器”（End Effector, EF）。

除了末端执行器外，我们进而讨论一条机械臂的硬件系统：

- 机械臂的骨架由**连杆和关节**构成：连杆相当于手臂中的各段，关节让它们之间能够转动；一条机械臂有多少个可以独立运动的方向，通常就说它有多少个**自由度**（Degree of Freedom, DoF）。  

- 每个关节由**电机**驱动，并通过减速器等传动机构把运动和力传到关节上。

- **编码器**可以测量电机或关节的位置；一些机器人还会在关节装有力矩、触觉等传感器，获取关节受力信息。  

- **控制器**接收目标和传感器反馈，再向电机发送控制指令
- **电源**则为电机、控制器和传感器供能。

</div>



### **数据采集**

<div class="article-box" markdown="1">

LLM 有互联网信息作为它的训练数据来源，因此它知道“吃”的下一个字大概率是“饭”，看到一张猫猫的图片知道这是一只“猫”。

那动作模型的数据来源是什么，它怎么知道什么情况下应该做什么动作呢？  

我们可以由人来演示动作。试想如下场景：

A / B 机械臂完全相同，有 6 个自由度，6 个电机单位一一映射，也就是如果我拖动 A 的机械臂，A 怎么动 B 就怎么动。

此时我们让一个人拖动 A 机械臂，并且目视 B 机械臂，让 B 去抓起杯子（B 就像 A 的提线木偶，会对 A 的动作影子跟随）

同时，我们记录 B 所看到的相机画面、本体状态（关节位置）和操作动作，然后再把同一时刻的观测与动作对应起来，我们就有了一条训练数据：机械臂如果想要抓起杯子，什么时刻看到什么图像应该怎么动。

大家感兴趣可以去关注数据采集领域的遥操作、UMI、Ego 等概念，这个领域软硬结合，蛮适合机械人的。

</div>

### **训练、标注和部署**

<div class="article-box" markdown="1">

有了数据，经过标注就可以训练模型。  

**标注**就是为数据补上任务说明、动作等信息，明确输入与学习目标的对应关系，比如给一个猫标注“cat”，我们将这个“cat”称之为真值。  

对于动作模型的**训练**过程，以模仿学习为例：模型读入一条样本的观测和指令，预测动作，再根据它与示范动作的差距更新参数（参数就是我们前文说的，把模型想成一个函数，函数需要有参数，能够根据输入拟合我们想要的输出），更新参数的时候只有一个目标：让模型根据输入预测出来的动作和示范动作误差最小。

训练完成后，要看看模型训出来的效果，就需要**部署**：

把训练好的抓杯子模型放到连接机械臂的电脑上：电脑端运行的模型实时读取相机画面和关节状态，计算下一步动作，控制器再驱动机械臂。机械臂动起来后，又会产生新的画面和状态，模型继续根据这些信息输出动作。
</div>


### **泛化能力**

<div class="article-box" markdown="1">

泛化能力关注模型在训练中没见过的条件下能否继续完成任务：  

考虑抓苹果的场景，我的训练数据里面涵盖了这个情景：用 A 牌机械臂 + 夹爪把桌子左下角的小苹果抓了起来，任务的语言标注叫做“抓起苹果”。

然后我们同样传入“抓起苹果”的指令，用这个策略在测试过程中进行如下条件改动：
- 把红苹果换成绿苹果（视觉泛化）
- 把苹果从左下角放到右上角（运动泛化）
- 把小苹果换成大苹果（物理泛化）
如果把苹果换成桃子，传入“抓起桃子”的指令，这个就叫语义泛化。

可以看到，上述情形测试了不同外界场景下，模型还能完成同样的任务吗？这是跨场景泛化。

如果换一台机械臂，比如把 A 机械臂 + 夹爪换成同样自由度的 B 牌机械臂 + 夹爪，那我们原来学到的经验还能用多少？这就是跨本体泛化（“本体”指机器人的身体形态与动作接口，研究者希望从不同机器人身上积累共同经验，再通过适配帮助新机器人完成任务）

</div>


### **全身控制**

<div class="article-box" markdown="1">

全身控制（Whole-Body Control）主要研究怎样协调机器人的多个关节，让它完成任务并保持身体稳定。

大家所熟知的人形机器人行走等各种动作都属于该领域，与前面的运动学、动力学和控制关系很紧密。

让机器人伸手拿远处的杯子：如果只让手臂向前伸，身体重心可能也会跟着往前移动，严重时机器人会失去平衡。为了拿到杯子，它可以一边伸手，一边调整躯干的姿态，必要时还可以移动脚步，让身体保持稳定。



</div>

### **仿真与合成数据**

<div class="article-box" markdown="1">

仿真在电脑里建立机器人及环境的模型，用物理引擎计算运动与接触，让策略在虚拟环境中训练和测试。

我们可以通过改变物理参数，让策略接触更多条件进行训练，比如：通过改变物体的摩擦系数，让机器人学会抓取不同光滑程度的物体，这一个个涵盖不同物体的场景就可以构成我们之前说的一条数据，用于训练，我们称之为合成数据。

又因为在仿真中这个真值是程序规定的，只有模型不知道（不然就是作弊抄答案了），所以经过筛选后就可以直接用于训练（不用标注，自带标签）。

把仿真中学到的能力迁移到真实机器人上，就是 Sim-to-Real。而因为仿真无法做到 100% 精确，和现实世界会有差距，这就叫 Sim-to-Real Gap 。

</div>

### **Agentic Robotics**

<div class="article-box" markdown="1">

在 VLA 和 WAM 当道、但并没有带给大家想要的泛化性的今天，有天才把 LLM 接到了机器人上，通过生成代码来操作机械臂，无需微调便超过了具身智能基础模型的表现，震撼了所有人。

AI 与 Vibe Coding 篇的介绍里，Agent 可以理解我们的需求，拆解任务，然后调用工具、检查结果、遇到问题再调整。

Agentic Robotics 把这套工作方式带到机器人身上：机器人接收到目标后，结合眼前的环境和自己能做的动作，一步一步完成任务。

比如我们让机器人“把桌子收拾好”，它需要理解指令、规划步骤：先观察桌面，判断哪些东西要放到哪里，再把任务拆成“拿起杯子、放到指定位置、整理书本”等步骤。具体控制机械臂则交给动作模型或控制器

听起来和 VLA / WAM 差不多，但由于 Agent 底层的 LLM 的参数量很庞大，拥有远胜于具身基础模型所用小参数 VLM 的知识量，其对视觉信息的理解、对任务的规划能力是具身基础模型无法比拟的。

于是，一如大模型让大部分数学生失业一样，又一个自认为不会被大模型借过的领域有点倒下了。

当然， Agentic 还存在实时推理延迟高、高自由度情形下效果一般等问题，不过相信这些问题解决后，我们离物理 AGI 会更进一步。
</div>


## 结语

<div class="article-box" markdown="1">

具身智能的内涵远不是上面这一个例子所能概括。

现在的具身路线尚未成熟，能力和预期也总有错位，整个产业除了泡沫也基本看不见其他东西。

但这并不影响从业者加入这个行业里，随便运用一点常识去想象：在 Agent 已经能够接管所有电脑端工作的今天，具身是人类通向生产力自由的最后一环。这个产业能，并且一定会落地。

开头所说的具身领域技能学习可参考：

- [具身智能技术指南 Embodied-AI-Guide](https://github.com/TianxingChen/Embodied-AI-Guide)
- [面向小白的具身智能入门指南](https://github.com/jiangranlv/embodied-ai-start)
- [EsCommune 文档](https://escommune.readthedocs.io/en/latest/)
- ...

入门前请先把 linux 基本概念、基本用法，机器人学基本概念，还有 git 等代码管理技能搞清楚，加上 Vibe Coding，相信你能做成你想做的任何事。
</div>

> by [WILL Z](../../../baoyan/WILL%20Z-shangjiao-phd-zigan.md)
