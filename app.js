const i18n = {
  zh: {
    name: "钟云姣", navWork: "作品", navAbout: "关于", navContact: "联系",
    heroName: "钟云姣", heroPortfolio: "个人作品集",
    heroA: "空间叙事", heroB: "视觉表达", role: "空间叙事与视觉表达设计师",
    open: "寻求展陈空间与视觉设计相关机会", space: "展陈与空间", visual: "视觉与平面",
    spaceTags: "策展 · 空间叙事 · 公共艺术", visualTags: "插画 · 编辑设计 · 互动媒体",
    selected: "精选项目", all: "全部", more: "更多作品", luminousType: "校园公共艺术规划",
    luminous: "流光引线", cityType: "雄安公共艺术装置", city: "城市纽带",
    bio: "我关注人与空间、图像之间的感知关系。我的实践跨越展览策划、公共艺术、交互媒体与平面设计，习惯从调研和叙事出发，将复杂内容转化为清晰、具有情绪的体验。",
    education: "教育", school: "北京服装学院 · 公共艺术", capabilities: "能力", awards: "奖项与认可",
    skillSpace: "空间与三维", skillVisual: "视觉与平面", skillInteractive: "交互与动态",
    award1: "CADA 平面设计奖 · 铜奖", award2: "第三届当代艺术与设计大赛 · 入选奖",
    award3: "第四届中国·东方文化创意大赛 · 入围奖",
    contactTitle: "让我们一起创造有感知力的空间与视觉。", copy: "复制邮箱", copied: "已复制",
    wechat: "微信", wechatHint: "长按识别或保存二维码", saveQr: "保存二维码",
    locationTitle: "地点与方向", location: "中国 · 北京",
    backWork: "返回作品", backHome: "返回首页",
    overview: "项目概述", myRole: "我的职责", challenge: "问题与目标", insight: "调研洞察",
    concept: "核心概念", research: "前期调研", creative: "创意方向", process: "设计过程", outcome: "最终成果", tools: "使用工具"
  },
  en: {
    name: "Zhong Yunjiao", navWork: "Work", navAbout: "About", navContact: "Contact",
    heroName: "Zhong Yunjiao", heroPortfolio: "Personal Portfolio",
    heroA: "Spatial Narrative", heroB: "Visual Expression",
    role: "Spatial Narrative & Visual Communication Designer",
    open: "Open to exhibition, spatial and visual design opportunities",
    space: "Exhibition & Spatial", visual: "Visual & Graphic",
    spaceTags: "Curation · Spatial narrative · Public art",
    visualTags: "Illustration · Editorial · Interactive media",
    selected: "Selected Work", all: "All", more: "More Work",
    luminousType: "Campus Public Art Plan", luminous: "A Luminous Thread",
    cityType: "Xiong'an Public Art Installation", city: "City Thread",
    bio: "I focus on how people perceive space and image. My practice spans exhibition planning, public art, interactive media and graphic design, translating research and complex narratives into clear, emotional experiences.",
    education: "Education", school: "Beijing Institute of Fashion Technology · Public Art",
    capabilities: "Capabilities", awards: "Awards & Recognition",
    skillSpace: "Space & 3D", skillVisual: "Visual & Graphic", skillInteractive: "Interactive & Motion",
    award1: "CADA Graphic Design Award · Bronze",
    award2: "Contemporary Art & Design Competition · Selected",
    award3: "China Oriental Cultural Creativity Competition · Finalist",
    contactTitle: "Let's create spaces and visuals that people can feel.",
    copy: "Copy email", copied: "Copied", wechat: "WeChat", wechatHint: "Press and hold to scan or save", saveQr: "Save QR code",
    locationTitle: "Location & focus", location: "Beijing, China",
    backWork: "Back to work", backHome: "Back home",
    overview: "Overview", myRole: "My role", challenge: "Challenge", insight: "Research insight",
    concept: "Core concept", research: "Research", creative: "Creative Direction", process: "Design process", outcome: "Outcome", tools: "Tools"
  }
};

const projects = [
  {
    slug: "cloth", category: "space", year: "2025", accent: "#8b513b",
    title: { zh: "从土地到布帛", en: "From Land to Cloth" },
    subtitle: { zh: "原村土布农业展览馆", en: "Yuancun Handwoven Cloth Museum" },
    type: { zh: "非遗展览馆设计", en: "Intangible Heritage Exhibition" },
    meta: { zh: "河北 · 石家庄 · 1,296 m²", en: "Shijiazhuang, Hebei · 1,296 m²" },
    cover: "assets/cloth-cover.jpg",
    images: ["assets/cloth-01.jpg", "assets/cloth-02.jpg", "assets/cloth-03.jpg", "assets/cloth-04.jpg", "assets/cloth-05.jpg"],
    research: {
      zh: [
        { label: "目标人群", value: "品牌合作方、原料供应方、当地学生与游客。研学与工艺体验是重要使用场景。" },
        { label: "现状问题", value: "场地面积充足、文化素材丰富，但原有展示形式简单，缺乏功能分区、互动体验与完整叙事。" },
        { label: "设计依据", value: "将采棉、成线、织布与染色等 72 道工序归纳为“点—线—面”，作为空间组织基础。" }
      ],
      en: [
        { label: "Audience", value: "Brand partners, suppliers, local students and visitors, with workshops and study tours as key scenarios." },
        { label: "Existing issues", value: "The large venue and rich cultural archive lacked functional zoning, interaction and a coherent narrative." },
        { label: "Design basis", value: "Seventy-two processes were grouped into point, line and surface to structure the visitor journey." }
      ]
    },
    copy: {
      overview: { zh: "围绕原村土布从棉花到织物的传统工艺，建立兼具文化讲述、互动体验与品牌展示功能的展览空间。", en: "An exhibition space translating the journey from cotton to handwoven cloth into cultural storytelling, tactile interaction and brand presentation." },
      role: { zh: "独立完成展陈大纲、空间规划、叙事分区、视觉表达与主要场景建模渲染。", en: "Independently developed the curatorial outline, spatial plan, narrative zones, visual language and key 3D scenes." },
      challenge: { zh: "原场地缺乏清晰动线与互动内容，需要将复杂的 72 道工序转化为易理解、可体验的参观旅程。", en: "The venue lacked a clear journey and interaction. The challenge was to make 72 complex processes legible and experiential." },
      insight: { zh: "制作过程可归纳为棉花、纱线与织物三种尺度变化，为观众建立天然的理解顺序。", en: "The craft shifts across three scales: cotton, thread and cloth, creating an intuitive visitor sequence." },
      concept: { zh: "以“点—线—面”为叙事骨架，让空间形态、展具、材料与动线共同讲述土布的生成。", en: "Point, Line, Surface connects form, display systems, materials and circulation." },
      outcome: { zh: "形成完整展览系统，通过可触摸材料、工艺装置与层级化展台增强观众对传统工艺的感知。", en: "A complete exhibition system makes traditional craft tangible through material, process installations and layered displays." }
    },
    steps: { zh: ["调研品牌、受众与场地问题", "归纳点、线、面三阶段", "建立七段式参观动线", "完成重点空间与展具设计"], en: ["Audited brand, audience and site", "Grouped point, line and surface", "Built a seven-part journey", "Developed key spaces and displays"] },
    tools: ["SketchUp", "Rhino", "Enscape", "Photoshop", "Illustrator", "CAD"]
  },
  {
    slug: "monet", category: "space", year: "2025", accent: "#718b78",
    title: { zh: "色彩在光中醒来", en: "Colors Awaken in the Light" },
    subtitle: { zh: "“莫奈花园”沉浸式展览", en: "Monet Garden Immersive Exhibition" },
    type: { zh: "沉浸式展览设计", en: "Immersive Exhibition" },
    meta: { zh: "北京 · 500 m²", en: "Beijing · 500 m²" },
    cover: "assets/monet-cover.jpg",
    images: ["assets/monet-01.jpg", "assets/monet-02.jpg", "assets/monet-03.jpg", "assets/monet-04.jpg"],
    research: {
      zh: [
        { label: "核心受众", value: "艺术爱好者、年轻人及情侣是主要人群，本地居民和游客构成次要受众。" },
        { label: "机会判断", value: "莫奈具有广泛认知度，花园题材适合多感官体验；同时同类沉浸展较多，存在内容同质化风险。" },
        { label: "叙事研究", value: "从《日出·印象》、户外光影实验到吉维尼睡莲与晚年视力变化，提取清晨、正午和傍晚的时间线。" }
      ],
      en: [
        { label: "Audience", value: "Art enthusiasts, young visitors and couples form the core audience, supported by residents and tourists." },
        { label: "Opportunity", value: "Monet's recognition and garden imagery suit multisensory design, while a crowded market creates a risk of sameness." },
        { label: "Narrative study", value: "Research spans Impression, Sunrise, outdoor light studies, Giverny water lilies and Monet's late eyesight changes." }
      ]
    },
    copy: {
      overview: { zh: "以莫奈的人生与视觉变化为线索，将绘画观看转化为从清晨、正午到傍晚的多感官旅程。", en: "Monet's life and changing vision become a multisensory journey from morning through noon to dusk." },
      role: { zh: "负责受众研究、主题策划、空间叙事、装置构思、展厅规划与场景渲染。", en: "Responsible for audience research, thematic planning, spatial narrative, installations and visualization." },
      challenge: { zh: "避免简单放大画作，建立与莫奈创作阶段真正相关的沉浸体验。", en: "The concept moves beyond enlarged paintings to experiences grounded in Monet's creative periods." },
      insight: { zh: "莫奈对光线的观察以及晚年视力变化，是比年代更具情感张力的叙事线。", en: "Monet's observation of light and changing eyesight provide a more emotional narrative than chronology." },
      concept: { zh: "以“破晓—追寻—沉浸—褪色”为四幕，用拱门、棱镜、水面与雾森塑造知觉变化。", en: "Four acts use arches, prisms, reflective water and mist to shift perception." },
      outcome: { zh: "展览从知识导入进入感官沉浸，并在晚年章节通过雾化视觉建立共情。", en: "The journey moves from context to sensory immersion, ending with a misted visual field that builds empathy." }
    },
    steps: { zh: ["梳理生平与光色变化", "定义观众体验需求", "设计四幕情绪曲线", "整合投影、棱镜与雾森"], en: ["Mapped life and changing light", "Defined audience needs", "Designed a four-act sequence", "Integrated projection, prisms and mist"] },
    tools: ["SketchUp", "Enscape", "Photoshop", "Illustrator", "CAD"]
  },
  {
    slug: "youth", category: "space", year: "2025", accent: "#7a87b6",
    title: { zh: "跃动青春", en: "Rhythm of Youth" },
    subtitle: { zh: "北京服装学院校园操场设计", en: "BIFT Campus Ground Design" },
    type: { zh: "校园环境与铺装设计", en: "Campus Environment Design" },
    meta: { zh: "北京 · 朝阳", en: "Chaoyang, Beijing" },
    cover: "assets/youth-cover.jpg",
    images: ["assets/youth-01.jpg", "assets/youth-02.jpg", "assets/youth-03.jpg"],
    research: {
      zh: [
        { label: "使用人群", value: "大学生是主要使用者；教师、周边居民和儿童在空闲时段与周末共同使用场地。" },
        { label: "场地观察", value: "现状是较常规的校园操场，色彩单一，缺乏校园文化内涵，也未与周边环境形成呼应。" },
        { label: "元素提取", value: "从运动、学生生活、天空、艺术、尺子、铅笔与电子线路中建立图形与铺装词汇。" }
      ],
      en: [
        { label: "Users", value: "Students are the main users, joined by faculty, nearby residents and children during off-hours and weekends." },
        { label: "Site observation", value: "The conventional ground lacked color variation, campus identity and a relationship with its surroundings." },
        { label: "Visual research", value: "Sport, student life, sky, art, rulers, pencils and circuitry informed the graphic surface language." }
      ]
    },
    copy: {
      overview: { zh: "以学生日常和运动节奏，重塑缺乏文化识别与色彩变化的常规校园操场。", en: "Student life and athletic rhythm transform a conventional campus ground into a participatory environment." },
      role: { zh: "完成场地分析、人群研究、主题发散、图形系统、分区铺装与效果表达。", en: "Completed site research, concept development, graphic system, zoned surfaces and visualization." },
      challenge: { zh: "在不影响运动规范的前提下加入校园文化和多年龄使用情境。", en: "Cultural identity and multi-age use had to be added without compromising sports standards." },
      insight: { zh: "阅读、写生、等待和亲子活动，与运动共同组成真实的校园日常。", en: "Reading, sketching, waiting and family visits are part of the site's real daily life." },
      concept: { zh: "将篮球、尺子、铅笔、电子线路与人物情景转译为铺装语言。", en: "Basketballs, rulers, pencils, circuitry and student scenes become a surface language." },
      outcome: { zh: "形成兼顾导向、互动和校园识别的整体铺装方案。", en: "The surface system combines wayfinding, play and campus identity." }
    },
    steps: { zh: ["记录人群与时段", "提取校园生活元素", "建立角色与图形语言", "按功能分区落位"], en: ["Documented audiences", "Extracted campus motifs", "Built a graphic language", "Applied it across zones"] },
    tools: ["CAD", "SketchUp", "Photoshop", "Illustrator"]
  },
  {
    slug: "rabbit", category: "visual", year: "2025", accent: "#bd7f8f",
    title: { zh: "兔子洞", en: "Rabbit Hole" },
    subtitle: { zh: "AIGC 交互叙事体验", en: "AIGC Interactive Narrative" },
    type: { zh: "交互与动态图像设计", en: "Interactive & Motion Design" },
    meta: { zh: "个人项目", en: "Personal Project" },
    cover: "assets/rabbit-cover.jpg",
    images: ["assets/rabbit-01.jpg", "assets/rabbit-02.jpg", "assets/rabbit-03.jpg", "assets/rabbit-04.jpg"],
    research: {
      zh: [
        { label: "文本来源", value: "以《爱丽丝梦游仙境》为蓝本，聚焦“好奇心如何引领人穿越现实与幻想边界”。" },
        { label: "叙事路径", value: "将体验拆分为现实、兔子洞、幻想、追逐、离开与回到现实等八个连续场景。" },
        { label: "交互测试", value: "比较不同身体动作后，选择前推与后缩控制前进和回退，使动作含义与空间穿梭一致。" }
      ],
      en: [
        { label: "Source text", value: "Alice in Wonderland frames a study of curiosity crossing the boundary between reality and fantasy." },
        { label: "Narrative path", value: "The experience is divided into eight connected scenes spanning reality, the rabbit hole, fantasy and return." },
        { label: "Interaction test", value: "Push and pull gestures were selected to align bodily meaning with forward and backward travel." }
      ]
    },
    copy: {
      overview: { zh: "以《爱丽丝梦游仙境》为蓝本，探索好奇心如何引领观众穿越现实与幻想。", en: "Inspired by Alice in Wonderland, the project explores curiosity crossing reality and fantasy." },
      role: { zh: "独立完成脚本、AIGC 场景、视频制作与 TouchDesigner 交互。", en: "Independently created the story, AIGC scenes, motion sequence and TouchDesigner interaction." },
      challenge: { zh: "让八个生成场景形成连续叙事，并使手势与“进入兔子洞”的身体感受一致。", en: "Eight generated scenes needed continuity, while gestures had to reinforce entering the rabbit hole." },
      insight: { zh: "前推与后缩可直觉映射为穿梭和回退，降低互动学习成本。", en: "Pushing and pulling map naturally to moving forward and backward." },
      concept: { zh: "让观众通过身体动作主动推进“靠近—坠落—幻想—回归”的故事。", en: "The viewer advances a story of approach, fall, dream and return through body movement." },
      outcome: { zh: "将生成式视觉延伸为动作、视频进度与故事含义彼此对应的可控叙事。", en: "Generative imagery becomes a controllable narrative aligning body, playback and meaning." }
    },
    steps: { zh: ["拆分八个场景", "生成统一视觉世界", "制作连续动态影像", "映射手势与播放进度"], en: ["Defined eight scenes", "Built a coherent world", "Created motion sequences", "Mapped gestures to playback"] },
    tools: ["TouchDesigner", "Runway", "Jimeng AI", "Photoshop", "Premiere"]
  },
  {
    slug: "visual", category: "visual", year: "2023—2025", accent: "#9a6a4e",
    title: { zh: "视觉作品精选", en: "Selected Visual Works" },
    subtitle: { zh: "插画、编辑与商业视觉", en: "Illustration, Editorial & Commercial Visuals" },
    type: { zh: "视觉与平面设计", en: "Visual & Graphic Design" },
    meta: { zh: "个人与课程项目", en: "Personal & Academic Work" },
    cover: "assets/visual-cover.jpg",
    galleryGroups: [
      { id: "ecom", title: { zh: "电商设计", en: "E-commerce Design" }, files: ["assets/graphic-ecom-long.jpg"] },
      { id: "banner", title: { zh: "易拉宝设计", en: "Display Banner Design" }, count: 7, start: 2 },
      { id: "flyer", title: { zh: "单页设计", en: "Flyer Design" }, count: 8, start: 2 },
      { id: "calendar", title: { zh: "台历设计", en: "Calendar Design" }, count: 6 },
      { id: "illustration", title: { zh: "插画设计", en: "Illustration" }, count: 14 }
    ],
    copy: {
      overview: { zh: "收录插画、电商详情页、易拉宝、台历、折页与名片等作品。", en: "A collection spanning illustration, e-commerce, banners, calendars and print collateral." },
      role: { zh: "负责创意概念、插画绘制、版式设计、图像处理与输出规范。", en: "Responsible for concepts, illustration, layout, image treatment and production output." },
      challenge: { zh: "在不同阅读距离和信息密度中，保留个人视觉语言并满足传播目标。", en: "Each medium requires a personal voice that still serves its communication goals." },
      insight: { zh: "识别度来自稳定的构图意识、色彩节奏和叙事焦点，而非重复风格。", en: "Recognition comes from composition, color rhythm and narrative focus rather than a repeated style." },
      concept: { zh: "让图像承担情绪，让网格承担秩序，并按媒介调整二者比例。", en: "Image carries emotion and grid carries order, balanced for each medium." },
      outcome: { zh: "《蓝色港湾》刊登于《北京朝阳报》，作品亦获得多项设计赛事认可。", en: "Blue Harbor was published by Beijing Chaoyang News alongside recognition in design competitions." }
    },
    steps: { zh: ["明确媒介与受众", "建立情绪与色彩关系", "推敲构图和层级", "完成印刷与数字输出"], en: ["Defined medium and audience", "Built mood and color", "Refined hierarchy", "Prepared final output"] },
    tools: ["Photoshop", "Illustrator", "InDesign", "Procreate"]
  }
];

let savedLocale = "";
try { savedLocale = localStorage.getItem("portfolio-locale") || ""; } catch {}
let locale = savedLocale || (navigator.language.startsWith("zh") ? "zh" : "en");
let gallery = [];
let galleryIndex = 0;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function renderProjects(filter = "all") {
  const visible = projects.filter((project) => filter === "all" || project.category === filter);
  $("#projects").innerHTML = visible.map((project, index) => `
    <article class="project-card card-${index % 3}">
      <button data-project="${project.slug}">
        <figure>
          <img src="${project.cover}" alt="${project.subtitle[locale]}" ${index > 1 ? 'loading="lazy"' : ""}>
          <span class="card-index">0${projects.indexOf(project) + 1}</span>
          <span class="card-view">${locale === "zh" ? "查看案例" : "View case"} ↗</span>
        </figure>
        <div class="card-meta">
          <div>
            <p class="kicker">0${projects.indexOf(project) + 1} · ${project.type[locale]}</p>
            <h3>${project.title[locale]}</h3><p>${project.subtitle[locale]}</p>
          </div><span>${project.year}</span>
        </div>
      </button>
    </article>`).join("");
  $$("[data-project]").forEach((button) => button.addEventListener("click", () => openProject(button.dataset.project)));
}

function applyLocale() {
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  document.title = locale === "zh" ? "钟云姣个人作品集" : "Zhong Yunjiao Personal Portfolio";
  $("#lang").textContent = locale === "zh" ? "EN" : "中文";
  $$("[data-i18n]").forEach((element) => {
    const value = i18n[locale][element.dataset.i18n];
    if (value) element.textContent = value;
  });
  renderProjects();
}

function openProject(slug) {
  const project = projects.find((item) => item.slug === slug);
  if (project.galleryGroups) {
    openGraphicGallery(project);
    return;
  }
  const t = i18n[locale];
  const rows = [
    [t.overview, project.copy.overview[locale]], [t.myRole, project.copy.role[locale]],
    [t.challenge, project.copy.challenge[locale]], [t.insight, project.copy.insight[locale]],
    [t.concept, project.copy.concept[locale]]
  ];
  const projectIndex = projects.indexOf(project);
  const next = projects[(projectIndex + 1) % projects.length];
  $("#caseContent").innerHTML = `
    <nav class="case-nav" aria-label="${locale === "zh" ? "项目导航" : "Project navigation"}">
      <button type="button" data-close-case>← ${t.backWork}</button>
      <a href="#home" data-home-case>${t.backHome}</a>
    </nav>
    <div class="case-rail" aria-hidden="true"><span>0${projectIndex + 1}</span><i></i><span>0${projects.length}</span></div>
    <header class="case-hero" style="--accent:${project.accent}">
      <div class="case-number">0${projects.indexOf(project) + 1}</div>
      <div><p class="kicker">${project.type[locale]} · ${project.year}</p><h1>${project.title[locale]}</h1><p>${project.subtitle[locale]}</p></div>
      <p class="case-meta">${project.meta[locale]}</p><img src="${project.cover}" alt="${project.subtitle[locale]}">
    </header>
    <section class="case-research ${project.category === "visual" ? "case-research--visual" : ""}">
      <div class="research-heading">
        <p class="section-label">01 · ${project.category === "visual" ? t.creative : t.research}</p>
        <span>${project.category === "visual"
          ? (locale === "zh" ? "从概念、图像到媒介表达" : "From concept and image to media")
          : (locale === "zh" ? "从事实出发，而不是从形式出发" : "Start with evidence, not form")}</span>
      </div>
      <div class="research-grid">${project.research[locale].map((item, index) => `
        <article><span>0${index + 1}</span><h3>${item.label}</h3><p>${item.value}</p></article>`).join("")}
      </div>
    </section>
    <section class="case-story">${rows.map((row, index) => `<div><p class="kicker">0${index + 2} · ${row[0]}</p><p>${row[1]}</p></div>`).join("")}</section>
    <section class="case-process" style="--accent:${project.accent}">
      <p class="kicker">07 · ${t.process}</p><ol>${project.steps[locale].map((step, index) => `<li><span>0${index + 1}</span><p>${step}</p></li>`).join("")}</ol>
    </section>
    <section class="case-gallery">${project.images.map((src, index) => `<button data-image="${index}"><img src="${src}" alt="${project.title[locale]} ${index + 1}" loading="lazy"></button>`).join("")}</section>
    <section class="case-outcome">
      <div><p class="kicker">08 · ${t.outcome}</p><p>${project.copy.outcome[locale]}</p></div>
      <div><p class="kicker">09 · ${t.tools}</p><ul>${project.tools.map((tool) => `<li>${tool}</li>`).join("")}</ul></div>
    </section>
    <button class="next-case" data-next-project="${next.slug}">
      <span class="kicker">${locale === "zh" ? "下一个项目" : "Next project"}</span>
      <strong>${next.title[locale]}</strong><i>↗</i>
    </button>`;
  gallery = project.images;
  $("[data-close-case]", $("#caseContent")).addEventListener("click", () => $("#caseDialog").close());
  $("[data-home-case]", $("#caseContent")).addEventListener("click", (event) => {
    event.preventDefault();
    $("#caseDialog").close();
    location.hash = "home";
  });
  $$("[data-image]", $("#caseContent")).forEach((button) => button.addEventListener("click", () => openLightbox(Number(button.dataset.image))));
  $("[data-next-project]", $("#caseContent")).addEventListener("click", (event) => openProject(event.currentTarget.dataset.nextProject));
  $("#caseDialog").showModal();
  $("#caseDialog").scrollTop = 0;
  document.body.classList.add("modal-open");
}

function groupImages(group) {
  if (group.files) return group.files;
  const start = group.start || 1;
  return Array.from({ length: group.count }, (_, index) =>
    `assets/graphic-${group.id}-${String(index + start).padStart(2, "0")}.jpg`
  );
}

function openGraphicGallery(project) {
  const t = i18n[locale];
  const projectIndex = projects.indexOf(project);
  const next = projects[(projectIndex + 1) % projects.length];
  const allImages = project.galleryGroups.flatMap(groupImages);
  $("#caseContent").innerHTML = `
    <nav class="case-nav" aria-label="${locale === "zh" ? "项目导航" : "Project navigation"}">
      <button type="button" data-close-case>← ${t.backWork}</button>
      <a href="#home" data-home-case>${t.backHome}</a>
    </nav>
    <header class="graphic-hero">
      <div class="graphic-hero__index">05 / 05</div>
      <div>
        <p class="kicker">${project.type[locale]} · ${project.year}</p>
        <h1>${project.title[locale]}</h1>
      </div>
      <img src="${project.cover}" alt="${project.subtitle[locale]}">
    </header>
    <nav class="graphic-tabs" aria-label="${locale === "zh" ? "平面设计分类" : "Graphic design categories"}">
      <button class="active" data-graphic-filter="all">${locale === "zh" ? "全部作品" : "All work"}</button>
      ${project.galleryGroups.map(group => `<button data-graphic-filter="${group.id}">${group.title[locale]}</button>`).join("")}
    </nav>
    <div class="graphic-groups">
      ${project.galleryGroups.map((group, groupIndex) => `
        <section class="graphic-group" data-graphic-group="${group.id}">
          <header><span>0${groupIndex + 1}</span><h2>${group.title[locale]}</h2><p>Selected Works</p></header>
          <div class="graphic-masonry">
            ${groupImages(group).map((src, imageIndex) => `
              <button data-graphic-image="${allImages.indexOf(src)}" class="graphic-item graphic-item--${imageIndex % 5}">
                <img src="${src}" alt="${group.title[locale]} ${imageIndex + 1}" loading="lazy">
                <span>${String(imageIndex + 1).padStart(2, "0")}</span>
              </button>`).join("")}
          </div>
        </section>`).join("")}
    </div>
    <button class="next-case" data-next-project="${next.slug}">
      <span class="kicker">${locale === "zh" ? "下一个项目" : "Next project"}</span>
      <strong>${next.title[locale]}</strong><i>↗</i>
    </button>`;
  gallery = allImages;
  $("[data-close-case]", $("#caseContent")).addEventListener("click", () => $("#caseDialog").close());
  $("[data-home-case]", $("#caseContent")).addEventListener("click", (event) => {
    event.preventDefault();
    $("#caseDialog").close();
    location.hash = "home";
  });
  $$("[data-graphic-image]", $("#caseContent")).forEach((button) =>
    button.addEventListener("click", () => openLightbox(Number(button.dataset.graphicImage)))
  );
  $$("[data-graphic-filter]", $("#caseContent")).forEach((button) =>
    button.addEventListener("click", () => {
      $$("[data-graphic-filter]", $("#caseContent")).forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.graphicFilter;
      $$("[data-graphic-group]", $("#caseContent")).forEach(section => {
        section.hidden = filter !== "all" && section.dataset.graphicGroup !== filter;
      });
      $("#caseDialog").scrollTo({ top: $(".graphic-tabs", $("#caseContent")).offsetTop, behavior: "smooth" });
    })
  );
  $("[data-next-project]", $("#caseContent")).addEventListener("click", event =>
    openProject(event.currentTarget.dataset.nextProject)
  );
  $("#caseDialog").showModal();
  $("#caseDialog").scrollTop = 0;
  document.body.classList.add("modal-open");
}

function updateLightbox() {
  $("#lightbox img").src = gallery[galleryIndex];
  $("#lightbox span").textContent = `${galleryIndex + 1} / ${gallery.length}`;
}
function openLightbox(index) { galleryIndex = index; updateLightbox(); $("#lightbox").showModal(); }
function moveGallery(amount) { galleryIndex = (galleryIndex + amount + gallery.length) % gallery.length; updateLightbox(); }

$("#lang").addEventListener("click", () => {
  locale = locale === "zh" ? "en" : "zh";
  try { localStorage.setItem("portfolio-locale", locale); } catch {}
  applyLocale();
});
$$("[data-filter]").forEach((button) => button.addEventListener("click", () => {
  $$("[data-filter]").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  renderProjects(button.dataset.filter);
  $$(".archive article").forEach((item) => item.hidden = button.dataset.filter === "visual");
}));
$$("[data-filter-jump]").forEach((button) => button.addEventListener("click", () => {
  location.hash = "work";
  $(`[data-filter="${button.dataset.filterJump}"]`).click();
}));
$("#copy").addEventListener("click", async () => {
  const email = "3535459286@qq.com";
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const input = document.createElement("textarea");
    input.value = email;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
  $("#copy").textContent = i18n[locale].copied;
  setTimeout(() => $("#copy").textContent = i18n[locale].copy, 1500);
});
$("#caseDialog .close").addEventListener("click", () => $("#caseDialog").close());
$("#caseDialog").addEventListener("close", () => document.body.classList.remove("modal-open"));
$("#lightbox .close").addEventListener("click", () => $("#lightbox").close());
$("#lightbox .prev").addEventListener("click", () => moveGallery(-1));
$("#lightbox .next").addEventListener("click", () => moveGallery(1));
document.addEventListener("keydown", (event) => {
  if ($("#lightbox").open && event.key === "ArrowLeft") moveGallery(-1);
  if ($("#lightbox").open && event.key === "ArrowRight") moveGallery(1);
});
let previousScroll = scrollY;
addEventListener("scroll", () => {
  const current = scrollY;
  $("#nav").classList.toggle("hidden", current > previousScroll && current > 100);
  $("#nav").classList.toggle("scrolled", current > 20);
  previousScroll = current;
}, { passive: true });
applyLocale();
$$(".reveal").forEach((element) => element.classList.add("visible"));

try {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")), { threshold: .12 });
    $$(".reveal").forEach((element) => observer.observe(element));
  }

  const cursor = $("#cursor");
  if (cursor && matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    let cursorX = innerWidth / 2, cursorY = innerHeight / 2, targetX = cursorX, targetY = cursorY;
    addEventListener("pointermove", (event) => { targetX = event.clientX; targetY = event.clientY; cursor.classList.add("active"); });
    const animateCursor = () => {
      cursorX += (targetX - cursorX) * .16;
      cursorY += (targetY - cursorY) * .16;
      cursor.style.transform = `translate3d(${cursorX}px,${cursorY}px,0)`;
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
    document.addEventListener("pointerover", (event) => {
      cursor.classList.toggle("view", Boolean(event.target.closest("[data-project], .archive article, [data-image]")));
      cursor.classList.toggle("small", Boolean(event.target.closest("a, button")));
    });
  }

  const collageItems = $$(".collage figure");
  addEventListener("pointermove", (event) => {
    if (!matchMedia("(pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const x = event.clientX / innerWidth - .5;
    const y = event.clientY / innerHeight - .5;
    collageItems.forEach((item, index) => {
      const depth = (index + 1) * 5;
      item.style.setProperty("--mx", `${x * depth}px`);
      item.style.setProperty("--my", `${y * depth}px`);
    });
  }, { passive: true });

  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = $("#scrollProgress");
    if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }, { passive: true });
} catch (error) {
  console.warn("Optional visual effects disabled.", error);
}
