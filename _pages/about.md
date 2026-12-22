---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I am a Ph.D. candidate in the Human-Computer Interaction (HCI) field across AI, cognition, and design at the Hong Kong University of Science and Technology, under the supervision of Professor [Pan Hui](https://panhui.people.ust.hk/publications.html) and [David Yip](https://facultyprofiles.hkust-gz.edu.cn/faculty-personal-page/YIP-DavidKeiMan/daveyip). 

My research focuses on human-AI collaboration and AI-supported creativity, always inspired by my interdisciplinary design background. I investigate how AI systems can interpret evolving human intent and how interaction design can enable people to steer AI reasoning and generation. My research work has been published in venues such as ACM CSUR/DIS/CSCW/MM/IUI/ICMI. <!-- My art and design work has been featured in exhibitions such as Chinese CHI, the NTU Art Exhibition, and the Johan Verbeke International Exhibition. -->
I currently work in Hong Kong and Guangzhou ([MC2 lab](https://mc2-lab-hkust.netlify.app/)). 


# 🔥 News
- *2026.12*: &nbsp;🎉🎉 Our three papers were accepted to 🇺🇸CHI 2027. 
- *2026.07*: &nbsp; We organized the first [RiCE Workshop](https://riceworkshop.github.io/) on 13 July at Central Saint Martins, University of the Arts London.<br>
  <a href="https://lnkd.in/p/gBw_ryuP"><img src="/images/rice-workshop-olga.jpg" alt="RiCE Workshop participants gathered for a group photo" width="800" height="533" loading="lazy" style="width:24%;height:auto;vertical-align:top;"></a> <a href="https://www.linkedin.com/posts/coreyford_it-was-fantastic-and-heart-warming-to-bring-activity-7484244884791521280-01vD"><img src="/images/rice-workshop-corey.jpg" alt="Two presenters speaking to attendees at the RiCE Workshop" width="800" height="531" loading="lazy" style="width:24%;height:auto;vertical-align:top;"></a>
- *2026.06*: &nbsp; I gave oral presentations on *DesignerlyLoop* and *Dream the Dream* at ACM DIS 2026 in Singapore.<br>
  <img src="/images/dis-2026-presentation.jpg" alt="Anqi Wang presenting DesignerlyLoop at ACM DIS 2026 in Singapore" width="1678" height="1258" loading="lazy" style="width:24%;height:auto;vertical-align:top;">
- *2026.04*: &nbsp;🎉🎉 Our two papers, *DesignerlyLoop* and *Dream the Dream*, have been fully accepted to 🇸🇬DIS 2026. 
- *2026.03*: &nbsp; Our *Reflection in Creative Experience (RiCE) Workshop* [[Website](https://riceworkshop.github.io/)] was accepted to 🇬🇧C&C (Creativity and Cognition) Conference 2026! 
- *2026.03*: &nbsp;I served as an AC for the DiWP track at 🇸🇬DIS 2026. 
- *2026.02*: &nbsp;🎉🎉 *Echoing Streams* was accepted to 🇦🇪ISEA 2026!  
- *2025.12*: &nbsp;🎉🎉 *Eye2Recall* was accepted to 🇨🇾IUI 2026!  <!-- The conference will be held in Paphos, Cyprus (a beautiful island country in the eastern Mediterranean) on March 23-26, 2026.-->
- *2025.10*: I demonstrated our work *Pinning “Reflection” on the Agenda* at CSCW ’25 in 🇳🇴Bergen, Norway!
- *2025.06*: &nbsp;As the *curatorial executive* of MC2 curatorial team, I organised, prepared, and curated the world's first exhibition of Extended Reality x AI - *[Surreality (幻实之境)](https://www.facebook.com/HKUSTGZINFH/posts/-surreality-a-glimpse-into-the-fusion-of-the-real-virtualhkust-guangzhou-proudly/748482837700433/)*. The exhibition is open to the public and is on display at 🇨🇳HKUST (GZ) in China from 26 June - 26 August. 
- *2025.06*: &nbsp;🎉🎉 *Pinning “Reflection” on the Agenda* was accepted to 🇳🇴CSCW 2025 (Poster Track)!
<!-- - *2025.03*: I organized a field trip as part of the UCUG1001 course, facilitating a visit and learning experience for first-year undergraduate students to Qihui School (a special education school) in Nansha, China. -->
<!-- - *2025.02*: I served as a TA for the UCUG1001 (L02) course - Behavioral Foundations of University Education: Habits, Mindsets, and Wellness at HKUST(GZ).-->
<!-- - *2024.09*: I served as a TA for the INFH 5000 course - Information Science and Technology: Essentials and Trends at HKUST(GZ).-->
- *2024.07*: &nbsp;🎉🎉 *Towards AI-Architecture Liberty* was accepted to ACM Computing Surveys!
<!-- - *2024.04*: I passed the PQE and became a Ph.D. candidate in the Individualized Interdisciplinary Program under the Division of Emerging Interdisciplinary Areas at HKUST.-->
<!-- - *2022.11*: I presented our work *Decentralized, not Dehumanized in the Metaverse* online as first author in 24th ACM International Conference on Multimodal Interaction (7-11 Nov 2022) Bengaluru, India.-->
<!-- - *2022.11*: &nbsp;🏅🏅 *Decentralized, not Dehumanized in the Metaverse* was selected as Blue Sky Track Winners (3rd Place) at ICMI 2022 - [CCC Blog](https://cccblog.org/2022/11/17/blue-sky-track-winners-at-icmi-2022/). The conference was held in Bengaluru (Bangalore), India, on November 7-11th.-->

# 📑 Publications 

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CHI 2027</div><picture><source media="(prefers-reduced-motion: reduce)" srcset="/images/CogInstrument-teaser.png"><img src="/images/CogInstrument-demo.gif" alt="CogInstrument turns a planning conversation into an editable graph, updates advice, and lets users review patterns to reuse across tasks." width="640" height="500"></picture></div></div>
<div class='paper-box-text' markdown="1">

**CogInstrument: Making Causal Dependencies Manipulable for Human–LLM Alignment in Planning**

**[Anqi Wang](https://arrowanneee.github.io/)**, [Dongyijie Primo Pan](https://primopan.github.io/about/), [Xin Tong](https://cma.hkust-gz.edu.cn/faculty-regular/tong-xin/), [Pan Hui](https://panhui.people.ust.hk/) 

[ArXiv](https://arxiv.org/abs/2604.10587) \| **ACM Conference on Human Factors in Computing Systems (CHI 2027)**, Pittsburgh, USA, May 2027

CogInstrument turns a user’s goals, preferences, and constraints into an editable dependency graph. Users can review which decisions a change affects and choose which reasoning patterns to carry into another task.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CSCW · Minor Revision</div><img src="/images/ParaTutor.jpg" alt="A main agent uses shared state to coordinate tutoring prompts for parents and visual models for children." width="1672" height="941"></div></div>
<div class='paper-box-text' markdown="1">

**ParaTutor: LLM-Mediated Parent-Child Tutoring through Role-Separated Scaffolding Interface in Real Time**

Lan Luo, **Anqi Wang**, Muzhi Zhou, J. Zhu, Jie Cai, Ao Yu, Pan Hui 

[ArXiv](https://arxiv.org/abs/2606.18030)

**How can AI help parents teach without taking over?** ParaTutor introduces role-separated scaffolding through a multi-agent LLM system that coordinates who receives what support and when. It equips parents with adaptive teaching strategies while helping children visualize and reason through math problems independently. In a study with 23 parent–child pairs, children engaged more actively with word problems, and shared diagrams helped parents and children understand the problems together.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CHI 2027</div><img src="/images/FamilyEducation.jpg" alt="A magnifying glass represents an activity theory review of HCI literature on families learning with LLMs." width="1672" height="941"></div></div>
<div class='paper-box-text' markdown="1">

**Characterizing LLM-Based Family Education through the Lens of Activity Theory: A Scoping Review of the HCI Literature**

Lan Luo, Yuqi Liang, Jie Cai, **Anqi Wang**, Dongyijie Primo Pan, Muzhi Zhou, Chun Yu, Pan Hui 

[ArXiv](https://arxiv.org/abs/2609.28886) \| **ACM Conference on Human Factors in Computing Systems (CHI 2027)**, Pittsburgh, USA, May 2027

This scoping review synthesizes 52 studies selected from 6,540 records across 19 HCI venues. We identify six categories of educational goals and four ways LLMs mediate family learning, revealing research gaps in long-term personalization, parental workload, and family governance of AI.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CHI 2027</div><img src="/images/HumanAnimalHeritage.jpg" alt="Workshop participants interpret a painting of a woman and a cat and sketch an interaction from the cat’s perspective." width="1672" height="941"></div></div>
<div class='paper-box-text' markdown="1">

**Participatory Design for Cultural Heritage Interpretation: Envisioning Interactive Experiences for Historical Human–Animal Relationships**

Lei Han, W. She, X. Hu, S. Liu, J.-Q. Shi, X. Liu, **Anqi Wang**, David Yip

**ACM Conference on Human Factors in Computing Systems (CHI 2027)**, Pittsburgh, USA, May 2027

Through a three-week participatory design workshop, we explore how people interpret historical human–animal relationships and translate diverse understandings of cultural heritage into interactive experiences.

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Under Review</div><picture><source media="(prefers-reduced-motion: reduce)" srcset="/images/NexusAI-teaser.png"><img referrerpolicy="no-referrer" src="https://anqi-wang-portfolio.pages.dev/media/nexusai-chi27-context-tour-v2.webp" alt="NexusAI lets users enter a prompt, select and filter AI-generated ideas, decompose them into What, How, and Value fragments, and transform or recombine fragments and whole ideas." width="1024" height="768"></picture></div></div>
<div class='paper-box-text' markdown="1">

**NexusAI: Supporting Design Space Exploration of Ideas through Cognitive Abstraction**

**[Anqi Wang](https://arrowanneee.github.io/)**, Bingqian Wang, Huiyang Chen, Keqing Jiao, Lei Han, [Xin Tong](https://cma.hkust-gz.edu.cn/faculty-regular/tong-xin/), [Pan Hui](https://panhui.people.ust.hk/) \| [ArXiv](https://arxiv.org/abs/2604.10575)

Proposing Cognitive Abstraction (CA), an intermediate layer transforming monolithic LLM outputs into manipulable, multi-dimensional design spaces to solve compositional opacity; implementing it and evaluating it via user studies.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">DIS 26</div><picture><source media="(prefers-reduced-motion: reduce)" srcset="/images/DesignerlyLoop-teaser.png"><img src="/images/DesignerlyLoop-demo.gif" alt="DesignerlyLoop shows a carbon-footprint design brief, the design canvas, and the AI reasoning a designer can refine and carry forward." width="640" height="500"></picture></div></div>
<div class='paper-box-text' markdown="1">

**DesignerlyLoop: Forming Design Intent through Curated Reasoning for Human-LLM Alignment**

**Anqi Wang**, Zhengyi Li, Xin Tong, Pan Hui

[PDF](https://dl.acm.org/doi/10.1145/3800645.3812885) \| [ArXiv](https://arxiv.org/pdf/2511.15331) \| **ACM Designing Interactive Systems Conference (DIS 2026)**, Singapore, June 2026

DesignerlyLoop introduces curated reasoning through two connected canvases. Designers can organize their evolving intent on one canvas and inspect, edit, or selectively regenerate AI-proposed reasoning on the other.
</div>
</div>

<div class='paper-box'><div class='paper-box-image paper-box-image--full-width'><div><div class="badge">ACM CSUR</div><img src='/images/CSUR.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Towards AI-Architecture Liberty: A Comprehensive Survey on Design and Generation of Virtual Architecture by Deep Learning**

**Anqi Wang**, Jiahua Dong, Lik-Hang Lee, Jiachuan Shen, Pan Hui

[PDF](https://dl.acm.org/doi/full/10.1145/3688569) \| [ArXiv](https://arxiv.org/abs/2305.00510) \| **ACM Computing Surveys (CSUR)** *(Date of acceptance: 9 July 2024)*

This survey maps deep-learning methods for generating virtual architecture and compares design tools by scale, scope, manipulability, and autonomy.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IUI 2026</div><img src='/images/eye2recall-system.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Eye2Recall: Exploring the Design of Enhancing Reminiscence Activities via Eye Tracking-Based LLM-Powered Interaction Experience for Older Adults** 

Han Lei, Mingnan Wei, Qiongyan Chen, **Anqi Wang**, Rong Pang, David Yip 

[PDF](https://dl.acm.org/doi/abs/10.1145/3742413.3789085) \| [ArXiv](https://arxiv.org/abs/2508.02232) \| **ACM International Conference on Intelligent User Interfaces (IUI 2026)**, July, 2026, Paphos, Cyprus

Eye2Recall uses where older adults look in a photo to generate a spoken opening question about a detail they are attending to.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">DIS 26</div><img src='/images/DIS26-teaser-lgbt.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Dream the Dream: Futuring Communication between Lgbtq+ and Cisgender Groups in Metaverse Space**

**Anqi Wang**, Lei Han, Jiahua Dong, Muzhi Zhou, David Yip, Yuyang Wang, Pan Hui

[PDF](https://dl.acm.org/doi/10.1145/3800645.3812884) \| [ArXiv](https://arxiv.org/abs/2603.18578) \| **ACM Designing Interactive Systems Conference (DIS 2026)**, Singapore, June 2026

A design futuring workshop used speculative metaverse scenarios to examine barriers to communication between LGBTQ+ and cisgender groups and to imagine more inclusive interactions.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ISEA 2026</div><img src='/images/echoingstreams-system.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Echoing Streams: Constellating Calligraphic Ritual, Place and Data through Interactive Experience** 

Lei Han, **Anqi Wang**, Ziqi Lin, David Yip 

**31st International Symposium on Electronic/Emerging Art (ISEA 2026)**, Dubai, United Arab Emirates *(Date of acceptance: 27 Feb 2026)*

Echoing Streams combines reconstructed terrain, live calligraphy, and responsive sound. Each participant’s brushstrokes become part of a shared composition inspired by Qu Shui Liu Shang.
</div>
</div>

<div class='paper-box'><div class='paper-box-image paper-box-image--full-width'><div><div class="badge">ICMI 2022</div><img src='/images/ICMI22-NFT-continuum.png' alt="A collector combines a kitten NFT with a text request for a starry cape in a bottom-up co-creation loop." width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Decentralized, not Dehumanized in the Metaverse: Bringing Utility to NFTs through Multimodal Interaction**

**Anqi Wang**, Ze Gao, Lik-Hang Lee, Tristan Braud, Pan Hui

[PDF](https://dl.acm.org/doi/pdf/10.1145/3536221.3558176) \| [ArXiv](https://arxiv.org/pdf/2206.03737) \| **24th ACM International Conference on Multimodal Interaction (ICMI 2022)** · [🏅 Blue Sky Track Best Paper Award](https://cccblog.org/2022/11/17/blue-sky-track-winners-at-icmi-2022/)

This Blue Sky paper proposes using people’s actions as inputs to generative NFTs, so a digital artwork can respond to how people interact with it.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CSCW 2025</div><img src='/images/CSCW25Poster.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Pinning “Reflection” on the Agenda: Investigating Reflection in Human–LLM Co-Creation for Creative Coding**

**Anqi Wang**, Zhizhuo Yin, Yulu Hu, Yuanyuan Mao, Lei Han, Xin Tong, Keqin Jiao, Pan Hui

[PDF](https://dl.acm.org/doi/10.1145/3715070.3749234) \| [ArXiv](https://arxiv.org/abs/2402.09750) \| **ACM Conference on Computer-Supported Cooperative Work and Social Computing (CSCW 2025)**, Bergen, Norway, October 2025  *(Date of acceptance: 19 June 2025)*

This study examines how creative coders reflect while working with LLMs and identifies how breaking a coding request into smaller prompts can prompt them to reconsider their goals and approach.
</div>
</div>

<div class='paper-box'><div class='paper-box-image paper-box-image--full-width'><div><div class="badge">ISEA 2024</div><img src='/images/PoEmotion-strokes.png' alt="Poem segments are mapped to emotional valence and arousal and four calligraphic stroke styles." width="100%"></div></div>
<div class='paper-box-text' markdown="1">
  
**PoEmotion: Generative Calligraphy Visualizing Emotion in Poems**

Tiancheng Liu, **Anqi Wang**, Xinda Chen, Jing Yan, Yan Li, Pan Hui, Kang Zhang 

[ArXiv](https://arxiv.org/pdf/2504.13567) \| **29th International Symposium on Electronic Art (ISEA 2024)**, Brisbane, Australia, June 2024

PoEmotion maps emotions detected in poems to generated Chinese calligraphy strokes, using the visual form of the writing to convey how a poem feels.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Under Review</div><img src='/images/Reflexa-wave.png' alt="Core prompts reflection, Flow tracks wave versions, and Spark previews 3D and fractal variations." width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Reflexa: Uncovering How LLM-Supported Reflection Scaffolding Reshapes Creativity in Creative Coding**

**[Anqi Wang](https://arrowanneee.github.io/)**, Zhengyi Li, Lan Luo, [Xin Tong](https://cma.hkust-gz.edu.cn/faculty-regular/tong-xin/), [Pan Hui](https://panhui.people.ust.hk/) \| [ArXiv](https://arxiv.org/abs/2601.17769)

Reflexa combines prompts that encourage reflection, quick suggestions, and a branching version history so creative coders can revisit earlier choices and follow alternative directions.
</div>
</div>

<div markdown="1" style="font-size: 0.85em; line-height: 1.5;">

## Earlier publications

</div>

- [Envisioning A Hyper-Learning System in the Age of Metaverse](https://doi.org/10.1145/3574131.3574427) · **A. Wang**, Z. Gao, Z. Wang, P. Hui, T. Braud · 18th ACM SIGGRAPH International Conference on Virtual-Reality Continuum and its Applications in Industry (VRCAI 2022)
- [Interspaces Between Nature and the City](https://doi.org/10.1145/3565698.3587395) · Z. Bai, Y. Wang, J. Guo, **A. Wang**, et al. · 10th International Symposium of Chinese CHI (Chinese CHI 2022)
- [Meditation in Motion: Interactive Media Art Visualization Based on Ancient Tai Chi Chuan](https://doi.org/10.1145/3503161.3549967) · Z. Gao, **A. Wang**, P. Hui, T. Braud · 30th ACM International Conference on Multimedia (ACM MM 2022)
- [Digital Art in the Age of Metaverse and NFT: Content and Creation](https://www.researchgate.net/publication/371306607_Digital_Art_In_The_Age_Of_Metaverse_And_Nft_Content_And_Creation) · Z. Gao, **A. Wang**, V. Guljajeva, P. Hui, T. Braud · 7th Computer Art Congress (CAC 2022)
- [VR PreM+: An Immersive Pre-learning Branching Visualization System for Museum Tours](https://doi.org/10.1145/3629606.3629643) · Z. Gao, X. Li, C. Liu, X. Wang, **A. Wang**, L. Yang, Y. Wang, P. Hui, T. Braud · 11th International Symposium of Chinese CHI (Chinese CHI 2023)
- [Bridging Curatorial Intent and Visiting Experience: Using AR Guidance as a Storytelling Tool](https://doi.org/10.1145/3574131.3574438) · Z. Gao, **A. Wang**, P. Hui, T. Braud · 18th ACM SIGGRAPH International Conference on Virtual-Reality Continuum and its Applications in Industry (VRCAI 2022) · *Co-first authors*
- [Urban Cultural Inheritance: GANs Assisted Street Façade Design in VR Based on Hakka Settlements]([https://doi.org/10.52842/conf.caadria.2023.1.473](https://papers.cumincad.org/cgi-bin/works/paper/caadria2023_384)) · J. Dong, Q. Jiang, **A. Wang**, Y. Wang · 28th International Conference on Computer-Aided Architectural Design Research in Asia (CAADRIA 2023)



# 🌟 Honors and Awards
- *08-2023* Metaverse Digital Art Festival of the Greater Bay Area (Bronze)  
- *12-2022* Videogame Competition (Non Architecture), Winner (1st Prize)
- *11-2022*: &nbsp;🏅🏅 *Decentralized, not Dehumanized in the Metaverse* paper was selected as Blue Sky Track Winners (3rd Place) at ICMI 2022 - [CCC Blog](https://cccblog.org/2022/11/17/blue-sky-track-winners-at-icmi-2022/).
- *11-2022* Meta-City Competition (Non Architecture), Honorable Mention  
- *11-2022* RIBA 100 Young Creator in Metaverse, Nomination  
- *11-2022* Chinese CHI Art Gallery, Diamond Prize  
- *11-2022* NTU Global Digital Art Prize, Shortlist Award  
- *10-2022* DesignNOVA Awards, Shortlist  
- *06-2022* MetaCity Innovator Competition, Silver  
- *10-2021* CGarchitect 3Dawards, Nominee
- *11-2020* Asian Design Award, Bronze  
- *06-2020* GAFA Honorary Graduation Design Award (Top 1%)  
- *06-2020* GAFA Graduation Award for Excellence Creation (Top 5%)  
- *10-2019* GAFA “Designing GAFA” Competition, Merit  
- *11-2018* Golden Finger Awards, Merit  
- *10-2018* Design for China, National Design Exhibition  
- *05-2018* Grand Bay Student Joint Exhibition (HK, MO & Guangzhou)

# 📖 Educations
- *2022.02 - now*, Hong Kong University of Technology and Science
- *2020.09 - 2021.12*, University College London
- *2016.09 - 2020.06*, Guangzhou Academy of Fine Arts
  
# 💻 Internships
- *2021.10 - 2022.09*, [Tongji-MIT Media Lab - City Science Lab @ Shanghai](https://www.media.mit.edu/projects/city-science-lab-shanghai/overview/), China.

# 🖼 Exhibitions
- *11-2022*, NTU Global Digital Art Prize, Singapore  
- *11-2022*, Chinese CHI Art Gallery, Guangzhou [(Online Version)](https://soul.taihuoniao.com/space/634f6d44b3c43958181bb546)  
- *10-2022*, ACM Multimedia 2022 Exhibition, Lisbon, Portugal  
- *09-2022*, eCAADe 2022, KU Leuven, Brussels  
- *08-2022*, Messier 31 Contemporary Art Exhibition, Online  
- *08-2022*, Electric Dreams, CMA Symposium and Exhibition [(Online)](https://electricdreams.ust.hk/#symposium)  
- *10-2021–03-2022*, Expo 2020 Dubai, Chinese Culture Palace  
- *10-2021*, The Bartlett B-Pro Show, London & [Online](https://bpro2021.bartlettarchucl.com/rc19-excursions-on-media-ecology/hyper-learning-and-unlearning)
- *11-2020*, CAFA National Graduate Exhibition  
- *12-2020*, Zhuhai International Design Week  
- *11-2019*, China Social Welfare Foundation Charity Exhibition  
- *10-2018*, "Design for China", National Design Exhibition  
- *05-2018*, Grand Bay Student Joint Exhibition (HK, MO & GZ)

<span class='anchor' id='beyond-research'></span>

# 🧭 Beyond Research

Research is only one part of how I think. Outside the lab, I keep a few long-running interests — they feed back into how I notice, read, and make things.

<div class='interest-grid' markdown='0'>

<div class='interest-card' markdown='1'>

### ✈️ Travel — Waymarks

Travel is a long-term habit, not a break from work — I keep a travel memory map, Waymarks, of 51 places and 348 memories.

<img class='interest-photo' src='/images/beyond-research/waymarks-cover.jpg' alt='Waymarks — my travel memory map' loading='lazy'>


</div>

<div class='interest-card' markdown='1'>

### 🎨 Art &amp; Design

Before HCI, I trained in architecture and design, and I still make things that are meant to be walked through, not just read.

<a href='/art/'><img class='interest-photo' src='/images/art-design/hyper-learning-01.jpg' alt='Hyper-Learning and Unlearning — a point-cloud scan of a room' loading='lazy'></a>

[All art &amp; design →](/art/)


</div>

<div class='interest-card' markdown='1'>

### 📚 Books

I read to think.

<div class='photo-pair' markdown='0'>
<a href='/books/#orientalism'><img src='/images/beyond-research/orientalism-cover.jpg' alt='Orientalism by Edward W. Said, HKUST Library copy' loading='lazy'></a>
<a href='/books/#orientalism'><img src='/images/beyond-research/orientalism-contents.jpg' alt='Contents page of Orientalism' loading='lazy'></a>
</div>

*Orientalism* was the first book I borrowed at HKUST — I'm grateful I could read so many books by the sea.

[All books →](/books/)

</div>

</div>

<div class='podcast-list' markdown='0'>
<div class='podcast-head'><strong>🎙️ Edgerunner — 边缘漫游</strong></div>
<p class='podcast-intro'>As a podcaster, I started Edgerunner with a friend in the spare hours of my PhD — a Chinese academic podcast sharing ideas from the margins.</p>
<div class='podcast-rows'>
<div class='podcast-row open'>
<button class='podcast-row-head' type='button' aria-expanded='true'>
<span class='podcast-num'>E.10</span>
<span class='podcast-title'>触觉何以构建亲密？——从情感触觉到动物型陪伴机器人的人机交互</span>
<span class='podcast-meta'>2025-12-01 · 1:08:35</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player'>
<iframe data-testid='embed-iframe' src='https://open.spotify.com/embed/episode/5C6LLOpxbkWcpQHV99lkLo?utm_source=generator&theme=0' data-src='https://open.spotify.com/embed/episode/5C6LLOpxbkWcpQHV99lkLo?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.9</span>
<span class='podcast-title'>空间科学里的公园研究：从社会逻辑到计算机视觉</span>
<span class='podcast-meta'>2025-09-24 · 58:46</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/2QA1xNeyO36I1nJof4Aj5Z?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.8</span>
<span class='podcast-title'>文化研究与数字女性主义：社媒网络话语分析的复杂性与虚假的赋权</span>
<span class='podcast-meta'>2025-05-24 · 1:24:31</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/4nAAkuAzXINCPSmhl6GUmw?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.7</span>
<span class='podcast-title'>东亚如何作为中西方艺术交流枢纽？日本具体派、意大利新先锋派与中国当代</span>
<span class='podcast-meta'>2025-01-28 · 54:59</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/1gi50eN0xLeGi46OoGbCT1?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.6</span>
<span class='podcast-title'>城乡规划视角的灾害治理：机制、实践与决策的全景式探索</span>
<span class='podcast-meta'>2025-01-15 · 46:55</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/6KzXcdtCf4bW2s8xagoRZg?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.5</span>
<span class='podcast-title'>在心理学的镜子中，映照抗逆力的真实旅程</span>
<span class='podcast-meta'>2024-11-01 · 1:03:26</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/0OOqrlwd7yOk1i6lw2twgU?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.4</span>
<span class='podcast-title'>人类学视角的“有争议”的乡土建筑遗产，治愈的哲学与生活的力量</span>
<span class='podcast-meta'>2024-05-10 · 1:38:52</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/05eN2Q8nDuAoTqd4uP21v6?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.3</span>
<span class='podcast-title'>艺术与时代精神 ——通过艺术史理解世界</span>
<span class='podcast-meta'>2024-04-15 · 51:37</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/1wuwdHy6XMemRSqwwWBLjr?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.2</span>
<span class='podcast-title'>漫谈HCI：拥有这些HCI知识便签=从学界、业界到所有可能性</span>
<span class='podcast-meta'>2024-03-12 · 1:02:13</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/0IZoVb7RkXpDEwyfYLx00R?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
<div class='podcast-row'>
<button class='podcast-row-head' type='button' aria-expanded='false'>
<span class='podcast-num'>E.1</span>
<span class='podcast-title'>城市的公平应由谁来主张？从行为地理学、理想乌托邦到参与式设计</span>
<span class='podcast-meta'>2024-02-08 · 47:44</span>
<span class='podcast-chevron'>▸</span>
</button>
<div class='podcast-player' hidden>
<iframe data-testid='embed-iframe' data-src='https://open.spotify.com/embed/episode/2hmFXfWazrR18lsjaJBAi0?utm_source=generator&theme=0' style='border-radius:12px' width='100%' height='152' frameBorder='0' allowfullscreen='' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe>
</div>
</div>
</div>
<div class='podcast-foot'>10 episodes · <a href='https://open.spotify.com/show/3csALDQDaiWd3znq1JFAks'>Spotify →</a></div>
</div>
<script>
(function () {
  var rows = document.querySelectorAll('.podcast-row');
  rows.forEach(function (row) {
    var head = row.querySelector('.podcast-row-head');
    var player = row.querySelector('.podcast-player');
    var frame = row.querySelector('iframe');
    head.addEventListener('click', function () {
      var wasOpen = row.classList.contains('open');
      rows.forEach(function (r) {
        r.classList.remove('open');
        r.querySelector('.podcast-player').hidden = true;
        r.querySelector('.podcast-row-head').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        if (!frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.src);
        player.hidden = false;
        row.classList.add('open');
        head.setAttribute('aria-expanded', 'true');
        player.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();
</script>

<style>
.interest-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 1.5rem 0 1rem 0;
}
@media (min-width: 768px) {
  .interest-grid {
    grid-template-columns: 1fr;
  }
}
.interest-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.25rem 1.25rem 1rem 1.25rem;
}
.interest-card h3 {
  margin-top: 0;
  font-size: 1.05rem;
}
.interest-card p {
  font-size: 0.95rem;
  line-height: 1.6;
}
.interest-note {
  font-size: 0.9rem;
  color: #666;
  border-top: 1px solid #efefef;
  padding-top: 1rem;
}
.interest-photo {
  width: 100%;
  border-radius: 8px;
  margin-top: 0.75rem;
  display: block;
}
.interest-caption {
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.25rem;
}
.photo-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  max-width: 600px;
  margin: 0.75rem auto 0;
}
.photo-pair img {
  width: 100%;
  border-radius: 8px;
  display: block;
}
.podcast-list {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem 1rem 0.5rem 1rem;
  margin-top: 1rem;
}
.podcast-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: 0.5rem;
}
.podcast-head span {
  font-size: 0.85rem;
  color: #666;
  white-space: nowrap;
}
.podcast-foot {
  font-size: 0.85rem;
  color: #666;
  text-align: right;
  padding: 0.75rem 0.25rem 0.25rem 0.25rem;
  border-top: 1px solid #efefef;
}
.podcast-intro {
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0 0 0.75rem 0;
}
.podcast-rows {
  max-height: 420px;
  overflow-y: auto;
  border-top: 1px solid #efefef;
}
.podcast-row + .podcast-row {
  border-top: 1px solid #efefef;
}
.podcast-row-head {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  width: 100%;
  padding: 0.6rem 0.25rem;
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
  text-align: left;
}
.podcast-num {
  font-size: 0.85rem;
  color: #666;
  min-width: 2.5rem;
}
.podcast-title {
  font-size: 0.95rem;
  flex: 1;
}
.podcast-meta {
  font-size: 0.8rem;
  color: #666;
  white-space: nowrap;
}
.podcast-chevron {
  font-size: 0.85rem;
  color: #666;
  transition: transform 0.15s;
}
.podcast-row.open .podcast-chevron {
  transform: rotate(90deg);
}
.podcast-player {
  padding: 0 0 0.75rem 0;
}
.podcast-player iframe {
  display: block;
}
</style>

<style>
h1[id="-news"] + ul {
  max-height: 375px;
  overflow-y: auto;
  padding-right: 1rem;
}
</style>
<script>
(() => {
  const news = document.querySelector('h1[id="-news"] + ul');
  const entries = [...news.children];
  const april = entries.find(entry => entry.querySelector('em')?.textContent === '2026.04');
  if (!april) return;

  const fitNews = () => {
    const bottom = april.getBoundingClientRect().bottom - news.getBoundingClientRect().top + news.scrollTop;
    news.style.maxHeight = Math.ceil(bottom + 2) + 'px';
  };

  fitNews();
  const observer = new ResizeObserver(fitNews);
  entries.slice(0, entries.indexOf(april) + 1).forEach(entry => observer.observe(entry));
})();
</script>
