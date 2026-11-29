---
permalink: /zh/
home_language_switch: true
lang: zh-CN
title: ""
excerpt: ""
author_profile: true
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

我是香港科技大学人机交互（HCI）方向的博士候选人，研究横跨人工智能、认知与设计，师从 [Pan Hui](https://panhui.people.ust.hk/publications.html) 教授与 [David Yip](https://facultyprofiles.hkust-gz.edu.cn/faculty-personal-page/YIP-DavidKeiMan/daveyip) 教授。

我的研究聚焦于人机协作与 AI 支持的创造力，并始终受到跨学科设计背景的启发。我探索 AI 系统如何理解不断演化的人类意图，以及交互设计如何让人们能够引导 AI 的推理与生成。研究成果发表于 ACM CSUR/DIS/CSCW/MM/IUI/ICMI 等期刊与会议。
我目前在香港与广州（[MC2 实验室](https://mc2-lab-hkust.netlify.app/)）开展工作。我的研究经历如下：


<h1 id="-news">🔥 动态</h1>
- *2026.04*：&nbsp;🎉🎉 我们的两篇论文 *DesignerlyLoop* 与 *Dream the Dream* 已被 🇸🇬DIS 2026 正式接收。
- *2026.03*：&nbsp; 我们的 *Reflection in Creative Experience (RiCE) Workshop* [[网站](https://riceworkshop.github.io/)] 被 🇬🇧C&C（Creativity and Cognition）Conference 2026 接收！
- *2026.03*：&nbsp;我担任 🇸🇬DIS 2026 DiWP track 的 AC。
- *2026.02*：&nbsp;🎉🎉 *Echoing Streams* 被 🇦🇪ISEA 2026 接收！
- *2025.12*：&nbsp;🎉🎉 *Eye2Recall* 被 🇨🇾IUI 2026 接收！
- *2025.10*：我在 🇳🇴挪威卑尔根举办的 CSCW ’25 上展示了我们的工作 *Pinning “Reflection” on the Agenda*！
- *2025.06*：&nbsp;作为 MC2 策展团队的*策展执行*，我组织、筹备并策划了全球首个扩展现实 × AI 展览——*[Surreality（幻实之境）](https://www.facebook.com/HKUSTGZINFH/posts/-surreality-a-glimpse-into-the-fusion-of-the-real-virtualhkust-guangzhou-proudly/748482837700433/)*。展览面向公众开放，于 6 月 26 日至 8 月 26 日在中国 🇨🇳香港科技大学（广州）展出。
- *2025.06*：&nbsp;🎉🎉 *Pinning “Reflection” on the Agenda* 被 🇳🇴CSCW 2025（Poster Track）接收！



- *2024.07*：&nbsp;🎉🎉 *Towards AI-Architecture Liberty* 被 ACM Computing Surveys 接收！




<h1 id="-publications">📑 论文发表</h1>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">审稿中</div><img src='/images/CogInstrument-teaser.png' alt="sym" width="120%"></div></div>
<div class='paper-box-text' markdown="1">

**CogInstrument: Modeling Cognitive Processes for Bidirectional Human-LLM Alignment in Planning Tasks**

**[Anqi Wang](https://arrowanneee.github.io/)**、[Dongyijie Primo Pan](https://primopan.github.io/about/)、[Xin Tong](https://cma.hkust-gz.edu.cn/faculty-regular/tong-xin/)、[Pan Hui](https://panhui.people.ust.hk/) | [ArXiv](https://arxiv.org/abs/2604.10587)

CogInstrument 将用户的目标、偏好与约束转化为可编辑的依赖关系图。用户可以查看某处改动会影响哪些决策，并选择将哪些推理模式沿用到另一项任务中。

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">审稿中</div><img src='/images/NexusAI-teaser.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**NexusAI: Enabling Design Space Exploration of Ideas through Cognitive Abstraction and Functional Decomposition**

**[Anqi Wang](https://arrowanneee.github.io/)**、Bingqian Wang、Huiyang Chen、Keqing Jiao、Lei Han、[Xin Tong](https://cma.hkust-gz.edu.cn/faculty-regular/tong-xin/)、[Pan Hui](https://panhui.people.ust.hk/) | [ArXiv](https://arxiv.org/abs/2604.10575)

提出认知抽象（Cognitive Abstraction, CA）这一中间层，将大语言模型整体式的输出转化为可操作的多维设计空间，以解决构成不透明的问题；并实现该系统，通过用户研究加以评估。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">审稿中</div><img src='/images/Reflexa-teaserfig.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Reflexa: Uncovering How LLM-Supported Reflection Scaffolding Reshapes Creativity in Creative Coding**

**[Anqi Wang](https://arrowanneee.github.io/)**、Zhengyi Li、Lan Luo、[Xin Tong](https://cma.hkust-gz.edu.cn/faculty-regular/tong-xin/)、[Pan Hui](https://panhui.people.ust.hk/) | [ArXiv](https://arxiv.org/abs/2601.17769)

Reflexa 将鼓励反思的提示、快捷建议与分支式版本历史结合起来，让创意编程者能够回溯先前的选择，并沿着其他方向继续探索。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">DIS 26</div><img src='/images/DesignerlyLoop-teaser.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**DesignerlyLoop: Forming Design Intent through Curated Reasoning for Human-LLM Alignment**

**Anqi Wang**、Zhengyi Li、Xin Tong、Pan Hui

[PDF](https://dl.acm.org/doi/10.1145/3800645.3812885) \| [ArXiv](https://arxiv.org/pdf/2511.15331) \| **Proceedings of the 2026 ACM Designing Interactive Systems Conference (DIS'26)**, Singapore, June 2026

DesignerlyLoop 通过两块相互联动的画布引入「策展式推理」。设计师可以在一块画布上梳理不断演化的设计意图，在另一块画布上检视、编辑或选择性地重新生成 AI 提出的推理。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">DIS 26</div><img src='/images/DIS26-teaser-lgbt.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
  
**Dream the Dream: Futuring Communication between Lgbtq+ and Cisgender Groups in Metaverse Space** 

**Anqi Wang**、Lei Han、Jiahua Dong、Muzhi Zhou、David Yip、Yuyang Wang、Pan Hui

[PDF](https://dl.acm.org/doi/10.1145/3800645.3812884) \| [ArXiv](https://arxiv.org/abs/2603.18578) \| **Proceedings of the 2026 ACM Designing Interactive Systems Conference (DIS'26)**, Singapore, June 2026

一场面向未来的设计工作坊借助思辨性的元宇宙场景，考察 LGBTQ+ 群体与顺性别群体之间的沟通障碍，并设想更具包容性的互动方式。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IUI 2026</div><img src='/images/eye2recall-system.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Eye2Recall: Exploring the Design of Enhancing Reminiscence Activities via Eye Tracking-Based LLM-Powered Interaction Experience for Older Adults** 

Han Lei、Mingnan Wei、Qiongyan Chen、**Anqi Wang**、Rong Pang、David Yip 

[PDF](https://dl.acm.org/doi/abs/10.1145/3742413.3789085) \| [ArXiv](https://arxiv.org/abs/2508.02232) \| **Proceedings of the 2026 ACM Conference on Intelligent User Interfaces (IUI 2026)**, July, 2026, Paphos, Cyprus

Eye2Recall 依据老年人在照片中注视的位置，围绕他们正在关注的细节生成一句语音开场提问。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ISEA 2026</div><img src='/images/echoingstreams-system.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Echoing Streams: Constellating Calligraphic Ritual, Place and Data through Interactive Experience** 

Lei Han、**Anqi Wang**、Ziqi Lin、David Yip 

**International Symposium on Electronic / Emerging Art (ISEA 2026)**, Dubai, United Arab Emirates *(Date of acceptance: 27 Feb 2026)* 

Echoing Streams 融合了重建的地形、实时书法与响应式声音。每位参与者的笔触都会汇入一件受「曲水流觞」启发的共同作品。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CSCW 2025</div><img src='/images/CSCW25Poster.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1"> 

**Pinning “Reflection” on the Agenda: Investigating Reflection in Human–LLM Co-Creation for Creative Coding**

**Anqi Wang**、Zhizhuo Yin、Yulu Hu、Yuanyuan Mao、Lei Han、Xin Tong、Keqin Jiao、Pan Hui

[PDF](https://dl.acm.org/doi/10.1145/3715070.3749234) \| [ArXiv](https://arxiv.org/abs/2402.09750) \| **Proceedings of the ACM Conference on Computer-Supported Cooperative Work & Social Computing (CSCW '25)**, Bergen, Norway, October 2025  *(Date of acceptance: 19 June 2025)*

本研究考察创意编程者在与大语言模型协作时如何进行反思，并发现将一个编程请求拆解为更小的提示，能够促使他们重新审视自己的目标与方法。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ACM CSUR</div><img src='/images/CSUR.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Towards AI-Architecture Liberty: A Comprehensive Survey on Design and Generation of Virtual Architecture by Deep Learning**

**Anqi Wang**、Jiahua Dong、Lik-Hang Lee、Jiachuan Shen、Pan Hui

[PDF](https://dl.acm.org/doi/full/10.1145/3688569) \| [ArXiv](https://arxiv.org/abs/2305.00510) \| **ACM Computing Surveys (CSUR)** *(Date of acceptance: 9 July 2024)* 

本综述梳理了用于生成虚拟建筑的深度学习方法，并从尺度、范围、可操控性与自主性等方面比较了相关设计工具。
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ISEA 2024</div><img src='/images/ISEA24.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
  
**PoEmotion: Generative Calligraphy Visualizing Emotion in Poems**

Tiancheng Liu、**Anqi Wang**、Xinda Chen、Jing Yan、Yan Li、Pan Hui、Kang Zhang 

[ArXiv](https://arxiv.org/pdf/2504.13567) \| **International Symposium on Electronic Art 2024 (ISEA 2024), Brisbane, Australia, June 2024** 

PoEmotion 将从诗歌中识别出的情感映射为生成的中国书法笔画，以书写的视觉形态传达诗歌的情绪感受。
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICMI 2022</div><img src='/images/ICMI22.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">
  
**Decentralized, not Dehumanized in the Metaverse: Bringing Utility to NFTs through Multimodal Interaction**

**Anqi Wang**、Ze Gao、Lik-Hang Lee、Tristan Braud、Pan Hui

[PDF](https://dl.acm.org/doi/pdf/10.1145/3536221.3558176) \| [ArXiv](https://arxiv.org/pdf/2206.03737) \| **ICMI 2022**

这篇 Blue Sky 论文提出将人们的行为作为生成式 NFT 的输入，使数字艺术作品能够回应人们与它的交互方式。
</div>
</div>

<div markdown="1" style="font-size: 0.85em; line-height: 1.5;">

<h2 id="earlier-publications">早期论文</h2>

</div>

- [Envisioning A Hyper-Learning System in the Age of Metaverse](https://doi.org/10.1145/3574131.3574427) · **A. Wang**、Z. Gao、Z. Wang、P. Hui、T. Braud · SIGGRAPH VRCAI 2022
- [Interspaces Between Nature and the City](https://doi.org/10.1145/3565698.3587395) · Z. Bai、Y. Wang、J. Guo、**A. Wang** 等 · Chinese CHI 2022
- [Meditation in Motion: Interactive Media Art Visualization Based on Ancient Tai Chi Chuan](https://doi.org/10.1145/3503161.3549967) · Z. Gao、**A. Wang**、P. Hui、T. Braud · ACM Multimedia 2022
- [Digital Art in the Age of Metaverse and NFT: Content and Creation](https://www.researchgate.net/publication/371306607_Digital_Art_In_The_Age_Of_Metaverse_And_Nft_Content_And_Creation) · Z. Gao、**A. Wang**、V. Guljajeva、P. Hui、T. Braud · Computer Art Congress 7, 2022
- [VR PreM+: An Immersive Pre-learning Branching Visualization System for Museum Tours](https://doi.org/10.1145/3629606.3629643) · Z. Gao、X. Li、C. Liu、X. Wang、**A. Wang**、L. Yang、Y. Wang、P. Hui、T. Braud · Chinese CHI 2023
- [Bridging Curatorial Intent and Visiting Experience: Using AR Guidance as a Storytelling Tool](https://doi.org/10.1145/3574131.3574438) · Z. Gao、**A. Wang**、P. Hui、T. Braud · SIGGRAPH VRCAI 2022 · *共同第一作者*
- [Urban Cultural Inheritance: GANs Assisted Street Façade Design in VR Based on Hakka Settlements]([https://doi.org/10.52842/conf.caadria.2023.1.473](https://papers.cumincad.org/cgi-bin/works/paper/caadria2023_384)) · J. Dong、Q. Jiang、**A. Wang**、Y. Wang · CAADRIA 2023

</div>



<h1 id="-honors-and-awards">🌟 荣誉与奖项</h1>
- *08-2023* 大湾区元宇宙数字艺术节（铜奖）  
- *12-2022* Videogame 竞赛（Non Architecture），冠军（一等奖）
- *11-2022*：&nbsp;🏅🏅 论文 *Decentralized, not Dehumanized in the Metaverse* 入选 ICMI 2022 Blue Sky Track 获奖作品（第三名）——[CCC Blog](https://cccblog.org/2022/11/17/blue-sky-track-winners-at-icmi-2022/)。
- *11-2022* Meta-City 竞赛（Non Architecture），荣誉提名  
- *11-2022* RIBA 元宇宙百位青年创作者，提名  
- *11-2022* Chinese CHI 艺术展，钻石奖  
- *11-2022* NTU 全球数字艺术奖，入围奖  
- *10-2022* DesignNOVA 奖，入围  
- *06-2022* MetaCity 创新者大赛，银奖  
- *10-2021* CGarchitect 3Dawards，提名
- *11-2020* 亚洲设计奖，铜奖  
- *06-2020* GAFA 毕业设计荣誉奖（前 1%）  
- *06-2020* GAFA 优秀毕业创作奖（前 5%）  
- *10-2019* GAFA「设计广美」竞赛，优秀奖  
- *11-2018* 金手指奖，优秀奖  
- *10-2018* 为中国设计，全国设计展  
- *05-2018* 大湾区学生联展（香港、澳门与广州）

<h1 id="-educations">📖 教育经历</h1>
- *2022.02 - 至今*，香港科技大学
- *2020.09 - 2021.12*，伦敦大学学院
- *2016.09 - 2020.06*，广州美术学院
  
<h1 id="-internships">💻 实习经历</h1>
- *2021.10 - 2022.09*，[Tongji-MIT Media Lab - City Science Lab @ Shanghai](https://www.media.mit.edu/projects/city-science-lab-shanghai/overview/)，中国。

<h1 id="-exhibitions">🖼 展览</h1>
- *11-2022*，NTU 全球数字艺术奖，新加坡  
- *11-2022*，Chinese CHI 艺术展，广州[（线上版本）](https://soul.taihuoniao.com/space/634f6d44b3c43958181bb546)  
- *10-2022*，ACM Multimedia 2022 展览，葡萄牙里斯本  
- *09-2022*，eCAADe 2022，鲁汶大学，布鲁塞尔  
- *08-2022*，Messier 31 当代艺术展，线上  
- *08-2022*，Electric Dreams，CMA 研讨会与展览[（线上）](https://electricdreams.ust.hk/#symposium)  
- *10-2021–03-2022*，2020 迪拜世博会，中国文化馆  
- *10-2021*，The Bartlett B-Pro Show，伦敦与[线上](https://bpro2021.bartlettarchucl.com/rc19-excursions-on-media-ecology/hyper-learning-and-unlearning)
- *11-2020*，中央美术学院全国毕业生作品展  
- *12-2020*，珠海国际设计周  
- *11-2019*，中国社会福利基金会慈善展  
- *10-2018*，「为中国设计」全国设计展  
- *05-2018*，大湾区学生联展（香港、澳门与广州）


<style>
h1[id="-news"] + ul {
  max-height: 128px;
  overflow-y: auto;
  padding-right: 1rem;
}
</style>


<style>
.paper-box-image img[src="images/CSUR.png"] {
  width: 100%;
  height: auto;
  aspect-ratio: 7268 / 4145;
  object-fit: contain;
}
</style>
