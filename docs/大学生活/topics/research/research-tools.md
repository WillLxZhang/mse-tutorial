---
hide:
  - toc
---

# 科研工具 { .section-page-title }

> [科研](../../research.md)

>写在前面：科研工具并不仅限于科研，凡是可以提高我们的学习工作效率、帮助我们完成任务的工具，都可以在这一节被找到。  
> 推荐大家先读 [AI 与 Vibe Coding](vibe-coding.md)，建立对 AI 的基本认知。


<nav class="article-toc" aria-label="目录"></nav>

## 魔法

<div class="article-box" markdown="1">
科研与学习开展的前提，必须要有。   
这里不便过多介绍，请私下联系法师前辈们了解如何使用魔法，以及什么魔法比较好用。
</div>

## Google 生态

<div class="article-box" markdown="1">

谷歌邮箱是一个能够打开国外所有平台账号的钥匙，注册的时候大都可以用到，一定要有。  
但是国内注册很麻烦（经典歧视大陆用户，+86 的电话号码无法验证），所以建议花 10 元左右，上国内购物平台找寻成品号。  
（笔者的理念是**在合理的范围内，能用钱解决的问题都不是问题，节省下来的时间自己用于学习或者娱乐都值得**）

</div>

## Git 与 GitHub

<div class="article-box" markdown="1">

大家写代码、做项目时会遇到 V1 / V2 等版本更迭，但总不能每改一版就复制一版吧？这时候就需要 Git 了

**Git** 是一个代码管理工具，可以记录项目文件的修改：在你的电脑上，对项目 A 每完成一阶段的工作，就可以暂存并创建一次提交（Commit），并且与远端 GitHub 的仓库同步，相当于给项目留下一个存档。以后想查看改了什么、比较不同版本区别都可以。

**GitHub** 是一个托管代码和协作的平台，基本所有的开源代码都在上面。你可以在这里找到别人的项目，下载代码。也可以把自己的项目放上去：当你把自己的本地仓库通过一定规则与远端仓库关联后，就可以通过 Git 命令行与它同步。相当于本地存放你最新的仓库，远端存放的所有历史版本仓库（比如这个网站的源码就放在 [GitHub 仓库](https://github.com/WillLxZhang/mse-tutorial)里）。你也与其他人协作或在不同电脑之间同步。

几个经常见到的词：

- **仓库（Repository，简称 Repo）**：存放项目文件和版本历史的地方。自己电脑上可以有本地仓库，GitHub 上也可以有对应的远程仓库。
- **提交（Commit）**：把选定的修改记录下来，并写一句说明，方便以后查看。
- **克隆（Clone）**：把 GitHub 上的仓库复制到自己的电脑上，之后就可以在本地阅读、运行和修改。
- **推送 / 拉取（Push / Pull）**：把本地提交上传到远程仓库，或者把远程的更新取回并合并到本地。
- **分支（Branch）**：从已有版本分出一条工作线，可以在上面尝试新功能，合适时再合并回去。

电脑安装 Git、注册 GitHub 后，可以让 Agent 帮你检查环境、建立仓库，并带着你完成第一次提交。也可以用 VS Code 的源代码管理界面查看修改和提交。

</div>

## AI 工具

### 编程工具：**IDE 与 CLI**

>当下没有 Agent的 IDE 与 CLI 已然失去它的意义，故把本部分放到“ AI 工具”里讲解。

<div class="article-box" markdown="1">

**CLI  命令行接口（Command Line Interface）**。在终端里输入命令，让电脑执行操作，比如切换文件夹、运行 Python 脚本、安装软件包，也可以启动 Codex 和 Claude Code 这样的 Agent。然后就直接在终端里与模型对话。Windows 的 PowerShell 和 VS Code 内置终端都可以用来输入命令。

例如：在终端输入 `codex` 并完成登录后，就可以在出现的输入框里发送任务，例如输入“你好”开始对话。

![Codex CLI 启动与对话示意图](../../../assets/images/research-tools/codex-cli.webp)


**IDE ：** 集成开发环境，写代码的可视化软件。平时可以在里面看文件、编辑代码、跑程序、打断点调试。一般会内置数不清的插件，这里面很实用的有：利用 Git 管理代码并与 GitHub 同步、Markdown预览功能、自带Agent等。下面挑一些常用的来介绍

1. **VS Code**：微软推出的免费代码编辑器，功能可以通过插件扩展。写 Python、看 Markdown、连接 GitHub 都很方便，也可以安装 Codex 等 AI 插件。刚入门推荐先用它，资料多，遇到问题也容易找到教程。

    ![alt text](../../../assets/images/research-tools/vscode-user.png)

2. **TRAE**：字节推出的 AI 编程工具，界面和 VS Code 比较相似，集成了 AI 对话、代码修改和 Agent 功能。可以在编辑代码时直接和自带 Agent 里面的 AI 协作，国内用户上手比较方便。

    ![TRAE 界面](../../../assets/images/research-tools/trae.webp)


3. **各家 AI 自己的 IDE**：比如 Google 的 Antigravity IDE，把 Agent 放进编辑器里，可以一边看代码，一边让 Agent 读项目、改文件和运行命令。具体可以参考后面的 Agent 介绍。

</div>

### **模型**
<div class="article-box" markdown="1">

这里主要介绍主流模型的介绍与使用方法：

</div>

#### **OpenAI 家的 GPT 系列**

<div class="article-box" markdown="1">

代表作有 “GPT-6 Astra/Sol/Terra” 等系列，不同模型性能有差别，可以主动调节思考深度、思考速度等内容。

**特色：**  

- 性能强大（保二争一），对国人风控相对宽松，是目前国内用户用得最多的海外模型；理科思维强大（力工模型），完成任务、写代码逻辑缜密；生态成熟。  
- 常常由于其过于强大的理性导致给自己疯狂叠甲，在回答里增加与当前问题无关的解释、免责和限定。代码任务也会过度设计，整个一屎山，可读性非常差，还会在工程中加入一大堆无效重复的哈希验证与回归测试。

**套餐形式**（在国内神秘购物平台上寻找代充，充到自己的 GPT 账号上 ；外币信用卡如 VISA / Master Card 应该也能用，但不知道能不能 work）：

1. 官方 plan：免费版基本不够用，几个问题就没了，该花钱还是得花，个人付费套餐如下：  

    - Plus：20 美元/月。比免费版有更高的模型使用额度，每五个小时重置，也能使用 Codex、深度研究等功能。日常学习和偶尔写代码推荐。
    - Pro 100：100 美元/月。比 Plus 有更高的使用额度，每周重置。适合经常整天跑 Agent 的人，应该足够用了。
    - Pro 200：200 美元/月，额度比 Pro 100 更高；Codex 中可以使用 GPT-6.2 Sol 的 Ultrafast 模式，可以几个人拼一个号。
    - Pro 500：500 美元/月，个人套餐中额度最高，所有权限基本都解锁了，大家大概率用不到。

2. 中转 API（此处先介绍中转 API 的概念，后文不再赘述）：   

    - 可以把 API 理解成一个连接口，软件通过这个接口，把问题发给 AI，再把回答显示出来。部分平台会批量采购了各大厂商的 API 额度，然后转卖给个人用户。价格一般略低于官方，使用的时候往往不需要魔法。对于没有外币信用卡、嫌官方定价太贵的人来说，这听起来是个不错的选择。但需要注意，可能会遇到中转商跑路、赚黑钱（挂羊头卖狗肉，说是 6Astra，实际上给你路由到terra）和服务不稳定（经常重连）等问题。
    - 如下站点上面汇总了常用 API 中转商，其售卖页面内往往也会有使用教程，大家可自行探索 https://www.hvoyai.com/。一般的购买形式都为按量购买。使用的时候可以让 AI 给自己解释各个模型的输入输出价格是什么意思，比较一下哪家更便宜。

</div>

#### **DeepSeek 家产品**

<div class="article-box" markdown="1">

国模里面声量最大的一款。代表作有 V4 pro / R1 等类型，曾经靠着发布了多个开放权重模型的全开源精神让国外厂商震撼瘫坐，在业内造成了深远的影响。

**特色：**

- 价格便宜
- 普通用户直接用官方网页或 App 很方便，官方产品在国内可以直接使用
- 推理、数学和代码能力比较突出，足够应付普通场景的任何任务
- 中文交流能力更强，非常说人话（国产模型嘛）

购买方式：

1. 官方网页 / App：注册后可以免费使用，繁忙时段可能需要排队或受到使用限制。自己做程序、接入 Agent 时，可以在官方开放平台充值，API 按输入和输出的 token 用量计费，接入 DSH （见后文）。
2. 中转 API（不推荐）：国内直接使用官方服务很方便，中转多了一层服务商，价格需要自己判断。

</div>

#### **Athropic 家产品 Claude 系列**

<div class="article-box" markdown="1">
 
无可争议的最强模型，代表作有 Fable 5.2、Opus 5.5 等产品，刚刚解决了黎曼猜想，如日中天。

**特色：** ：

- 处理长文档、写作和复杂编程任务无敌，工程任务无敌
- 比 ChatGPT 更说人话
- 其创始人达里奥阿莫迪先生是一个**纯种大xx**，企业文化包括但不限于种族骑士、技术封锁、封号狂魔等等，不给大陆等地区用户开放使用权，封号的小手伸到了覆盖 Claude 网页、Claude Code、官方 API、云平台和授权经销商提供的 Claude 模型全领域，冲了很多钱的号说封就封。或许将来赛博朋克实现了，Anthropic 就是现实生活的荒坂公司。

**套餐形式：**

1. 官方 plan（不建议，容易挨封亏钱）：免费版可以体验；Pro 月付 20 美元；Max 为 100 美元/月，五小时和每周额度为 Pro 的 5 倍；Ultra 为 200 美元/月，每周额度为 Pro 的 10 倍。
2. 中转 API：国内推荐的使用方法，购买、计费方式和风险与前面介绍的中转 API 相同。

</div>

#### **月之暗面家的 Kimi 系列**

<div class="article-box" markdown="1">


Kimi K3/3.1 系列出来之前，Claude / ChatGPT 一直在在 Coding Agent 领域处于垄断地位，K3 的出现让国产模型也有了和 Claude 正面竞争的能力，在一些编程任务中甚至取得了更好的成绩。

不过 K3/3.1 的定价也上去了，和大家习惯的国产模型低价路线有些距离，大家量力而行。

购买方式：

- Kimi 的网页和 App 可以直接使用
- 在月之暗面开放平台使用按量计费的 API。
- Kimi Code 编程套餐：包含在 Kimi 会员中，国内连续包月分 Plus、Pro、Max、Ultra 四档，分别为 99、199、699、1399 元/月。Plus 起可以使用 K3 系列，Pro 起可以使用 K3.1 Pro 的高速版本。套餐可以在 Kimi Code CLI、VS Code 插件、桌面端以及支持的第三方工具中使用，与其他 Kimi 会员功能共享额度；有五小时滚动窗口和月度总额度。

</div>

#### **Google 家 Gemini 系列**

<div class="article-box" markdown="1">


​​多模态原生最强​​，文字、图片、音频、视频都是原生理解，相比之下其他家大多为外接解析工具。

Google 的模型。从 Gemini 2.5 开始，Google 重新定义了AI 大模型的标杆，处于第一梯队领先位置；但 3 系列之后突然泯然众人。一年磨一剑，到了 Gemini 4 系列，Google 又重新回到了主流模型的竞争中。Gemini 下面介绍下 Gemini 4 系列：

1. Gemini 4 Hydrogen(H)：小杯，最小最快，类似之前的flash，做日常任务足够用了；
	
2. Gemini 4 Carbon(C)：超大杯，更专注于难题。思考相当全面，同时也最贵；
	
3. Gemini 4 Neon(Ne)：中杯，最近好评如潮的模型，对标Opus 5.5。根据Carbon做的简化、高速版，分析、企业工作流、编程特化；
	
4. Gemini 4 Argon(Ar)：大杯模型，Carbon的初代机，除了比较快，基本都不如 Carbon。

**谷歌生态：** Gemini 可以和 Gmail、Google 日历、云盘、地图等服务配合使用。例如让它总结邮件、查找云盘里的文件，或者结合地图规划路线（会直接给你把地点、路线生成哦）。

**套餐形式：** Gemini 有免费版，付费套餐通过 Google One 订阅，分 Google AI Plus、Pro 和 Ultra 等档位。

- Pro 在美国的价格为 19.99 美元/月，Ultra 还有不同额度的档位
- 付费后可以使用更高的模型额度，也会包含云存储和部分 Google 产品的 AI 功能。
- 开发者也可以通过 Google AI Studio 或 Google Cloud 接入 Gemini API，按对应平台的规则计费，与订阅 Gemini 的套餐分开。

</div>

#### **智谱家产品 GLM 系列**

<div class="article-box" markdown="1">

GLM 一直是国产模型中比较重要的一支，持续在开源模型和编程 Agent 方向发力。GLM-5 以及之后系列的出现，也让大家用国产模型处理复杂编程任务时多了一个选择。

**购买方式：** 推荐编程开发者使用。开发者可以在智谱开放平台按 token 用量购买 API，或者看看 GLM Coding Plan：个人版分 Lite、Pro、Max 三档，面向支持的编程工具提供订阅额度，按积分消耗，同时受五小时和每周额度限制。

</div>

#### **其他常用模型**
<div class="article-box" markdown="1">

- **Grok**：马斯克手底下的 AI ，​性能强大，有时候能追上第一梯队。​实时数据接入 X（Twitter）​​，获取最新资讯的速度无出其右。聊天风格比较野，不太端着，严谨的项目和轻松的交互都能做。
- **千问**：阿里推出的 Qwen 模型系列，发布了不少开放权重模型，从小模型到大模型都有，方便下载部署和进行研究。千问 App 也接入了阿里的服务，除了聊天，还可以在支持的场景里帮忙点餐、购物、查路线等；开发者可以通过阿里云百炼调用模型。
- **豆包**：豆姐不愧是国内第一 to C （Consumer）模型，字节还是很会做营销和产品的。豆包主打面向普通用户的 AI 助手，日常聊天、搜索、写作、翻译和学习上的问题都可以问它，也支持语音交流（打电话），图片理解、生成能力都满强的。手机和电脑上都有客户端，操作比较简单，适合随手查东西、处理日常任务。
- **Muse**：Meta 推出的个人 Agent，可以在手机 App 里给它交代任务，让它查资料、安排行程、处理购物等事务。它可以在后台继续工作，还能根据授权使用部分服务。
- **MiniMax**：国内模型厂商，M 系列模型在编程和 Agent 任务上有一定的能力，不过今年声量下去了。
</div>

### **Agent**

>Agent 可以在操作电脑读文件、改代码、跑命令，概念定义见 [AI 与 Vibe Coding](vibe-coding.md)。



#### **Codex**

<div class="article-box" markdown="1">


OpenAI 的编程 Agent。可以在桌面 App、终端、IDE 插件和云端使用，会自己进行读取项目、修改文件、运行命令、多任务处理等操作。现在与 ChatGPT 合并为一个软件了，使用的话比较推荐直接装 ChatGPT 软件来用，形式就是大家熟悉的开对话，选模型，对话并完成任务。

![Codex 桌面应用界面](../../../assets/images/research-tools/codex.webp)



</div>

#### **Claude Code**

<div class="article-box" markdown="1">


Anthropic 的编程 Agent。可以在终端、Claude 桌面 App 和 IDE 插件中使用，同样会自己读取项目、修改文件、运行命令和测试等功能。桌面端打开 Claude 的 Code 页面，选择项目文件夹，就可以像聊天一样交代任务。

![Claude Code 桌面应用界面](../../../assets/images/research-tools/claude-code.webp)




</div>

#### **DeepSeek Harness**

<div class="article-box" markdown="1">

DeepSeek 的开源 Agent 工具。提供桌面端和网页界面，可以读取和修改本地文件、运行命令、搜索资料，也可以处理代码和数据。使用桌面端时选择工作目录，在对话框里交代任务即可；它还支持插件，想研究 Agent 的同学也可以自己搭建和扩展。

![DeepSeek Harness 对话界面](../../../assets/images/research-tools/deepseek-harness.webp)



</div>

#### **Antigravity**

<div class="article-box" markdown="1">

Google 的编程工具。提供带 Agent 的编辑器，也有用于管理多个 Agent 任务的桌面应用。Agent 可以在编辑器、终端和浏览器里协作，读取项目、修改代码、运行命令并检查页面。想边看代码边让 AI 操作项目，可以使用 Antigravity IDE；需要同时管理多个任务时，可以使用桌面端。

![Antigravity 编辑器和 Agent 面板](../../../assets/images/research-tools/antigravity.webp)





</div>

> by Will Z


