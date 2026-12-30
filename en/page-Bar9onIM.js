import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{i as t,r as n}from"./framework-CXnKph_e.js";import{t as r}from"./js-yaml-Bc1EC7sw.js";var i=e(t(),1),a=`---
key: about
index: '05'
title: About
label: Meet Litchee Lab
intro: Discover our team, journey and network of collaborators.
x: 66
'y': 70
href: /en/about.html
slides:
  - eyebrow: Shenzhen · since 2014
    title: Litchee Lab is a place where making meets the real world.
    body: We are a Fab Lab and education studio creating learning experiences at the intersection of society, technology and education.
    metric:
      - value: '2014'
        label: Founded
      - value: '2016'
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
`,o=`---
key: educators
index: '02'
title: Educators
label: For schools & teachers
intro: Co-create authentic learning experiences through curriculum development, teacher learning and learning spaces.
x: 24
'y': 48
href: /en/educators.html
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
`,s=`---
key: learners
index: '01'
title: Learners
label: For learners & families
intro: From hands-on STEM projects and urban challenges to long-term personal projects, turn curiosity into creations and direction.
x: 47
'y': 47
href: /en/learners.html
slides:
  - eyebrow: Learning through practice
    title: Start with real problems, not standard answers.
    body: Learners observe the world around them, learn technology as their projects require, and test, fail and iterate on ideas.
    points:
      - Litchee Jr. integrated STEM learning
      - Fab City Challenge High School
      - Litchee Academy
  - eyebrow: Visible learning journeys
    title: Every project leaves a complete trail of learning evidence.
    body: Interviews, field notes, sketches, code, circuits, failed versions and user feedback reveal how a learner thinks, makes and grows.
    metric:
      - value: '01'
        label: Observe
      - value: '02'
        label: Make
      - value: '03'
        label: Test
      - value: '04'
        label: Share
  - eyebrow: Explore the learning pathway
    title: Make a project only you can make.
    body: Explore three learning pathways from age six to high school, from early discoveries to long-term personal projects.
    action: Explore learner programs
---
`,c=`---
key: public
index: '03'
title: Public
label: For communities & visitors
intro: Meet technology through exhibitions, workshops and city questions.
x: 77
'y': 46
href: /en/public.html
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
`,l=`---
key: research
index: '04'
title: Research
label: Methods, evidence & archives
intro: Follow the questions, evidence and iterations behind every prototype.
x: 33
'y': 78
href: /en/research.html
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
`,u=[`learners`,`educators`,`public`,`research`,`about`];function d(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function f(e,t,n){let r=e[t];if(typeof r!=`string`||!r.trim())throw Error(`${n}: “${t}” 必须是非空文字`);return r}function p(e,t){let n=e.match(/^---\s*\n([\s\S]*?)\n---/);if(!n)throw Error(`${t}: 缺少 YAML front matter`);let i=r(n[1]);if(!d(i))throw Error(`${t}: front matter 格式无效`);let a=f(i,`key`,t);if(!u.includes(a))throw Error(`${t}: “key” 不是有效区域`);if(typeof i.x!=`number`||typeof i.y!=`number`)throw Error(`${t}: “x” 和 “y” 必须是数字`);if(!Array.isArray(i.slides)||i.slides.length===0)throw Error(`${t}: 至少需要一张 slide`);let o=i.slides.map((e,n)=>{if(!d(e))throw Error(`${t}: slide ${n+1} 格式无效`);return{eyebrow:f(e,`eyebrow`,t),title:f(e,`title`,t),body:f(e,`body`,t),...Array.isArray(e.points)?{points:e.points.map(String)}:{},...Array.isArray(e.metric)?{metric:e.metric.map(e=>{if(!d(e))throw Error(`${t}: metric 格式无效`);return{value:String(e.value),label:f(e,`label`,t)}})}:{},...typeof e.action==`string`?{action:e.action}:{}}});return{key:a,index:f(i,`index`,t),title:f(i,`title`,t),label:f(i,`label`,t),intro:f(i,`intro`,t),x:i.x,y:i.y,href:f(i,`href`,t),slides:o}}var m=[p(s,`content/sections/learners.md`),p(o,`content/sections/educators.md`),p(c,`content/sections/public.md`),p(l,`content/sections/research.md`),p(a,`content/sections/about.md`)],h=n();function g(){let[e,t]=(0,i.useState)(null),[n,r]=(0,i.useState)(1),a=(0,i.useRef)(null),o=m.find(t=>t.key===e)??null,s=[0,.5,1],c=s[n],l=e=>{r(t=>Math.max(0,Math.min(s.length-1,t+e)))};return(0,h.jsxs)(`main`,{className:`site-shell`,children:[(0,h.jsx)(`header`,{className:`topbar`,children:(0,h.jsx)(`a`,{className:`brand`,href:`#`,"aria-label":`Litchee Lab home`,children:(0,h.jsx)(`img`,{src:`/assets/litchee-lab-bilingual-logo-v3-transparent.png`,alt:`Litchee Lab`})})}),(0,h.jsxs)(`section`,{className:`map-stage`,"aria-label":`Explore Litchee Lab`,onTouchStart:e=>{a.current=e.touches[0]?.clientX??null},onTouchEnd:e=>{if(a.current===null)return;let t=e.changedTouches[0]?.clientX-a.current;a.current=null,!(Math.abs(t)<45)&&l(t<0?1:-1)},children:[(0,h.jsx)(`div`,{className:`map-canvas ${o?`has-focus`:``}`,style:{"--focus-x":`${o?.x??50}%`,"--focus-y":`${o?.y??50}%`,"--portrait-position":`${c*100}%`},children:(0,h.jsx)(`img`,{className:`map-image flat-image`,src:`/assets/litchee-map-flat.png`,alt:`An open Fab Lab with learners, educators, community visitors, researchers and the Litchee Lab team`})}),(0,h.jsxs)(`div`,{className:`intro-copy`,children:[(0,h.jsx)(`p`,{children:`Welcome to our Fab Lab.`}),(0,h.jsxs)(`h1`,{className:`hero-title`,children:[(0,h.jsx)(`span`,{children:`SEE`}),(0,h.jsx)(`span`,{children:`MAKE`}),(0,h.jsx)(`span`,{children:`CONNECT`})]}),(0,h.jsx)(`div`,{className:`slogan-en`,children:`for Social Good`}),(0,h.jsx)(`span`,{children:`Hover over the people to explore.`})]}),(0,h.jsx)(`nav`,{className:`hotspots`,"aria-label":`Litchee Lab perspectives`,children:m.map(e=>(0,h.jsxs)(`div`,{className:`hotspot hotspot-${e.key}`,style:{"--hotspot-x":`${e.x}%`,"--hotspot-y":`${e.y}%`,"--hotspot-wide-top":`calc(50svh + ${(e.y-50)/1.77778}vw)`,"--hotspot-narrow-left":`calc(50vw + ${(e.x-50)*1.77778}svh)`,"--hotspot-portrait-left":`calc(${c*100}vw + ${(e.x-c*100)*1.77778}svh)`},onMouseEnter:()=>t(e.key),onMouseLeave:()=>t(null),children:[(0,h.jsx)(`a`,{className:`hotspot-trigger`,href:e.href,onFocus:()=>t(e.key),onBlur:()=>t(null),"aria-label":`Enter${e.title}page`,children:(0,h.jsx)(`span`,{className:`pulse`})}),(0,h.jsxs)(`span`,{className:`hotspot-card`,children:[(0,h.jsxs)(`small`,{children:[e.index,` · `,e.label]}),(0,h.jsx)(`strong`,{children:e.title}),(0,h.jsx)(`em`,{children:e.intro}),(0,h.jsx)(`a`,{href:e.href,children:`Explore ↗`})]})]},e.key))}),(0,h.jsxs)(`div`,{className:`pan-controls`,"aria-label":`Pan the scene left or right`,children:[(0,h.jsx)(`button`,{onClick:()=>l(-1),disabled:n===0,"aria-label":`Explore left`,children:`‹`}),(0,h.jsxs)(`span`,{children:[n+1,` / 3`]}),(0,h.jsx)(`button`,{onClick:()=>l(1),disabled:n===2,"aria-label":`Explore right`,children:`›`})]}),(0,h.jsx)(`div`,{className:`chapter-rail`,"aria-label":`Direct navigation`,children:m.map(e=>(0,h.jsxs)(`a`,{href:e.href,children:[(0,h.jsx)(`span`,{children:e.index}),e.title]},e.key))})]})]})}export{g as default};