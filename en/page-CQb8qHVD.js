import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{i as t,r as n}from"./framework-CXnKph_e.js";import{t as r}from"./js-yaml-Bc1EC7sw.js";var i=e(t(),1),a=`---
key: about
index: "05"
title: About
label: Meet Litchee Lab
intro: Discover our team, journey and network of collaborators.
x: 66
y: 70
href: /about
slides:
  - eyebrow: Shenzhen · since 2014
    title: Litchee Lab is a place where making meets the real world.
    body: We are a Fab Lab and education studio creating learning experiences at the intersection of society, technology and education.
    metric:
      - value: "2014"
        label: Founded
      - value: "2016"
        label: MIT Fab Lab certified
      - value: ∞
        label: Ideas still growing
  - eyebrow: Our belief
    title: MAKE for Social Good.
    body: Technology is not the final purpose. It is a way to observe society, understand others and help an idea become real.
  - eyebrow: Let’s make together
    title: Connect with our team and global network.
    body: Learn about Litchee Lab’s story, collaborators and ways to create a project, program or partnership together.
    action: Meet Litchee Lab
---

# About

此文件维护关于我们入口的首页卡片和三张内容幻灯片。
`,o=`---
key: educators
index: "02"
title: 教育者
label: 面向学校与教师
intro: 从课程开发、师资培训到学习空间建设，与学校共同创造真实而有意义的学习体验。
x: 24
y: 48
href: /educators
slides:
  - eyebrow: Schools as creative ecosystems
    title: A Fab Lab is more than a room full of machines.
    body: We help schools connect space, curriculum, teacher capacity and student projects into a sustainable learning system.
    points:
      - Fab Lab planning & setup
      - Curriculum co-design
      - Teacher professional learning
  - eyebrow: Co-design in practice
    title: Teachers make alongside students.
    body: Our approach combines design thinking, digital fabrication and locally relevant questions—so tools become part of everyday teaching, not a one-off demonstration.
  - eyebrow: Build a partnership
    title: Create a learning pathway that fits your school.
    body: Explore lab development, curriculum collaboration and certified teacher training with our local and international mentor network.
    action: Explore school partnerships
---

# Educators

此文件维护教育者入口的首页卡片和三张内容幻灯片。
`,s=`---
key: learners
index: "01"
title: 学习者
label: 面向学习者与家庭
intro: 从综合科创、城市挑战到长期个人项目，让好奇心逐渐成为作品与方向。
x: 47
y: 47
href: /learners
slides:
  - eyebrow: 在实践中学习
    title: 从真实问题开始，而不是从标准答案开始。
    body: 学习者观察身边的世界，按项目需要学习技术，让想法经历测试、失败与持续迭代。
    points:
      - Litchee Jr. 综合科创课
      - Fab City Challenge High School
      - Litchee Academy
  - eyebrow: 看得见的成长过程
    title: 每一个项目，都留下一条完整的学习证据。
    body: 访谈、田野记录、草图、代码、电路、失败版本与用户反馈，共同呈现一个学生如何思考、创造与成长。
    metric:
      - value: "01"
        label: 观察
      - value: "02"
        label: 制作
      - value: "03"
        label: 测试
      - value: "04"
        label: 分享
  - eyebrow: 探索成长路径
    title: 做一个只有你才能完成的项目。
    body: 了解 6 岁至高中阶段的三条产品路径，以及如何从一次探索走向长期个人项目。
    action: 查看学习者项目
---

# Learners

此文件维护学习者入口的首页卡片和三张内容幻灯片。
`,c=`---
key: public
index: "03"
title: Public
label: For communities & visitors
intro: Meet technology through exhibitions, workshops and city questions.
x: 77
y: 46
href: /public
slides:
  - eyebrow: Make for social good
    title: Technology becomes meaningful when people can take part.
    body: Residents, children, families and older adults encounter prototypes, share lived experience and help young makers understand real needs.
    points:
      - Public exhibitions
      - Community workshops
      - Open projects & events
  - eyebrow: From the lab to the city
    title: Projects grow through public exchange.
    body: Accessible design, healthy ageing, urban biodiversity and community memory are explored with the people who live these questions every day.
  - eyebrow: Come inside
    title: See what is happening next.
    body: Find current exhibitions, community programs and ways to experience making at Litchee Lab.
    action: View public programs
---

# Public

此文件维护公众入口的首页卡片和三张内容幻灯片。
`,l=`---
key: research
index: "04"
title: Research
label: Methods, evidence & archives
intro: Follow the questions, evidence and iterations behind every prototype.
x: 33
y: 78
href: /research
slides:
  - eyebrow: The prototype is never the whole story
    title: Research lives in the versions between an idea and an outcome.
    body: We document fieldwork, learning decisions, test results and reflections to understand how making changes both projects and people.
    points:
      - Practice-based research
      - Process documentation
      - Publications & archives
  - eyebrow: Evidence in motion
    title: Observe. Compare. Test again.
    body: A failed version is not discarded—it becomes material for the next question. Our archive keeps that learning visible and reusable.
  - eyebrow: Read the work
    title: Explore methods, publications and project records.
    body: Visit the evolving research archive to see how ideas develop across classrooms, communities and cities.
    action: Open the research archive
---

# Research

此文件维护研究入口的首页卡片和三张内容幻灯片。
`,u=[`learners`,`educators`,`public`,`research`,`about`];function d(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function f(e,t,n){let r=e[t];if(typeof r!=`string`||!r.trim())throw Error(`${n}: “${t}” 必须是非空文字`);return r}function p(e,t){let n=e.match(/^---\s*\n([\s\S]*?)\n---/);if(!n)throw Error(`${t}: 缺少 YAML front matter`);let i=r(n[1]);if(!d(i))throw Error(`${t}: front matter 格式无效`);let a=f(i,`key`,t);if(!u.includes(a))throw Error(`${t}: “key” 不是有效区域`);if(typeof i.x!=`number`||typeof i.y!=`number`)throw Error(`${t}: “x” 和 “y” 必须是数字`);if(!Array.isArray(i.slides)||i.slides.length===0)throw Error(`${t}: 至少需要一张 slide`);let o=i.slides.map((e,n)=>{if(!d(e))throw Error(`${t}: slide ${n+1} 格式无效`);return{eyebrow:f(e,`eyebrow`,t),title:f(e,`title`,t),body:f(e,`body`,t),...Array.isArray(e.points)?{points:e.points.map(String)}:{},...Array.isArray(e.metric)?{metric:e.metric.map(e=>{if(!d(e))throw Error(`${t}: metric 格式无效`);return{value:String(e.value),label:f(e,`label`,t)}})}:{},...typeof e.action==`string`?{action:e.action}:{}}});return{key:a,index:f(i,`index`,t),title:f(i,`title`,t),label:f(i,`label`,t),intro:f(i,`intro`,t),x:i.x,y:i.y,href:f(i,`href`,t),slides:o}}var m=[p(s,`content/sections/learners.md`),p(o,`content/sections/educators.md`),p(c,`content/sections/public.md`),p(l,`content/sections/research.md`),p(a,`content/sections/about.md`)],h=n();function g(){let[e,t]=(0,i.useState)(null),[n,r]=(0,i.useState)(1),a=(0,i.useRef)(null),o=m.find(t=>t.key===e)??null,s=[0,.5,1],c=s[n],l=e=>{r(t=>Math.max(0,Math.min(s.length-1,t+e)))};return(0,h.jsxs)(`main`,{className:`site-shell`,children:[(0,h.jsx)(`header`,{className:`topbar`,children:(0,h.jsx)(`a`,{className:`brand`,href:`#`,"aria-label":`Litchee Lab home`,children:(0,h.jsx)(`img`,{src:`/assets/litchee-lab-bilingual-logo-v3-transparent.png`,alt:`南荔科创教育 Litchee Lab`})})}),(0,h.jsxs)(`section`,{className:`map-stage`,"aria-label":`Explore Litchee Lab`,onTouchStart:e=>{a.current=e.touches[0]?.clientX??null},onTouchEnd:e=>{if(a.current===null)return;let t=e.changedTouches[0]?.clientX-a.current;a.current=null,!(Math.abs(t)<45)&&l(t<0?1:-1)},children:[(0,h.jsx)(`div`,{className:`map-canvas ${o?`has-focus`:``}`,style:{"--focus-x":`${o?.x??50}%`,"--focus-y":`${o?.y??50}%`,"--portrait-position":`${c*100}%`},children:(0,h.jsx)(`img`,{className:`map-image flat-image`,src:`/assets/litchee-map-flat.png`,alt:`An open Fab Lab with learners, educators, community visitors, researchers and the Litchee Lab team`})}),(0,h.jsxs)(`div`,{className:`intro-copy`,children:[(0,h.jsx)(`p`,{children:`欢迎来到我们的数字实验室`}),(0,h.jsxs)(`h1`,{className:`hero-title`,children:[(0,h.jsx)(`span`,{children:`看见`}),(0,h.jsx)(`span`,{children:`创造`}),(0,h.jsx)(`span`,{children:`连接`})]}),(0,h.jsx)(`div`,{className:`slogan-en`,children:`SEE · MAKE · CONNECT`}),(0,h.jsx)(`span`,{children:`将鼠标移到人物上，开始探索。`})]}),(0,h.jsx)(`nav`,{className:`hotspots`,"aria-label":`Litchee Lab perspectives`,children:m.map(e=>(0,h.jsxs)(`div`,{className:`hotspot hotspot-${e.key}`,style:{"--hotspot-x":`${e.x}%`,"--hotspot-y":`${e.y}%`,"--hotspot-wide-top":`calc(50svh + ${(e.y-50)/1.77778}vw)`,"--hotspot-narrow-left":`calc(50vw + ${(e.x-50)*1.77778}svh)`,"--hotspot-portrait-left":`calc(${c*100}vw + ${(e.x-c*100)*1.77778}svh)`},onMouseEnter:()=>t(e.key),onMouseLeave:()=>t(null),children:[(0,h.jsx)(`a`,{className:`hotspot-trigger`,href:e.href,onFocus:()=>t(e.key),onBlur:()=>t(null),"aria-label":`进入${e.title}页面`,children:(0,h.jsx)(`span`,{className:`pulse`})}),(0,h.jsxs)(`span`,{className:`hotspot-card`,children:[(0,h.jsxs)(`small`,{children:[e.index,` · `,e.label]}),(0,h.jsx)(`strong`,{children:e.title}),(0,h.jsx)(`em`,{children:e.intro}),(0,h.jsx)(`a`,{href:e.href,children:`探索 ↗`})]})]},e.key))}),(0,h.jsxs)(`div`,{className:`pan-controls`,"aria-label":`左右移动场景`,children:[(0,h.jsx)(`button`,{onClick:()=>l(-1),disabled:n===0,"aria-label":`向左探索`,children:`‹`}),(0,h.jsxs)(`span`,{children:[n+1,` / 3`]}),(0,h.jsx)(`button`,{onClick:()=>l(1),disabled:n===2,"aria-label":`向右探索`,children:`›`})]}),(0,h.jsx)(`div`,{className:`chapter-rail`,"aria-label":`Direct navigation`,children:m.map(e=>(0,h.jsxs)(`a`,{href:e.href,children:[(0,h.jsx)(`span`,{children:e.index}),e.title]},e.key))})]})]})}export{g as default};