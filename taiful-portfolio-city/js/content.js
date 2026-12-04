/*
 * Portfolio content — edit this file to change text, links and sections.
 * Each key in Z is one place in the city (its id is also the URL hash, e.g. #about).
 *   label : text on the floating map label
 *   c     : label dot colour
 *   crumb : small heading at the top of the panel
 *   sm    : smaller label (sub-places)
 *   wide  : panel can expand to a wider reading view
 *   parent: shows a Back button to this section
 *   html  : the panel content (HTML string)
 */
const LINKS={be:'https://www.behance.net/anantaiful',li:'https://www.linkedin.com/in/taifulanan/',dr:'https://dribbble.com/taifanan',cv:'https://framerusercontent.com/assets/OGUo9LvcCPuEB95wKmQUexF4SBc.pdf',mail:'contact@taifulanan.com'};
const btn=(href,t,alt)=>`<a class="cta${alt?' alt':''}" href="${href}" target="_blank" rel="noopener">${t}</a>`;

/* ---------- content ---------- */
const Z={
home:{label:'Start here',c:'#ee7d61',crumb:'Central park · Welcome',html:()=>`
 <p class="kick">Hey there, I'm Taiful</p><h2 id="ptitle">I design products people actually enjoy using.</h2>
 <p>UI/UX Designer working across SaaS platforms, CRM systems, web apps and mobile products. This little city is my portfolio: wander over to any block to see what's inside.</p>
 <div class="stats"><div><b>12+</b><span>shipped products</span></div><div><b>20+</b><span>research projects</span></div><div><b>25+</b><span>workflows designed</span></div><div><b>500+</b><span>screens crafted</span></div></div>
 <div class="chips"><span>Edtech</span><span>AI</span><span>SaaS</span><span>B2B</span></div>
 <div class="links"><button class="cta" data-go="work">See my work</button><button class="cta alt" data-go="about">Read my story</button></div>`},
about:{label:'About me',c:'#ee7d61',crumb:'Maple Street homes · About me',html:()=>`
 <p class="kick">About me</p><h2 id="ptitle">Part designer, part problem-solver, fully powered by curiosity.</h2>
 <div class="cols"><div>
 <p>I'm a UI/UX Designer who lives in the world of <b>SaaS platforms, CRM systems, web apps and mobile products</b>, the kind of software people open every day and simply expect to work.</p>
 <p>My not-so-secret weapon? <b>AI.</b> I use tools like Claude to sketch ideas faster, spin up interactive UI concepts, test product ideas before they cost real money, and hand developers files they don't have to decode.</p>
 </div><div>
 <p>I love taking messy business requirements and turning them into clear flows, <b>scalable design systems</b> and production-ready interfaces.</p>
 <p>I'm always on the lookout for exciting new challenges and talented designers and developers to build with. Let's connect and make something amazing together ✌️</p>
 </div></div>
 <h3>What I bring to the team</h3>
 <ul><li>End-to-end UX, from research to launch</li><li>Data-informed design decisions</li><li>Structured information architecture</li><li>Polished, production-ready user interfaces</li></ul>
 <div class="links"><button class="cta" data-go="experience">My journey</button><button class="cta alt" data-go="contact">Say hello</button></div>`},
experience:{label:'Experience',c:'#2fa483',crumb:'Career Avenue · Experience',html:()=>`
 <p class="kick">Work experience</p><h2 id="ptitle">Every step a little higher.</h2>
 <p>The three glass towers on Career Avenue are my three roles so far, each one taller than the last.</p>
 <ul class="tl">
  <li><b>Product Designer</b><span>Medicare</span><span class="when">May 2025 – Nov 2025</span></li>
  <li><b>UI &amp; UX Designer</b><span>TUTORS Finland Oy</span><span class="when">Feb 2024 – Apr 2025</span></li>
  <li><b>UI &amp; UX Designer</b><span>REPLIQ Ltd</span><span class="when">May 2023 – Jan 2024</span></li>
 </ul>
 <div class="links">${btn(LINKS.cv,'Download résumé')}${btn(LINKS.li,'LinkedIn',1)}</div>`},
education:{label:'Education',c:'#c9432f',crumb:'The university · Education',html:()=>`
 <p class="kick">Education</p><h2 id="ptitle">Where the journey started.</h2>
 <p>Before the glass towers of Career Avenue, there was the university on the hill: the place where I first learned to think about people, problems and pixels.</p>
 <ul class="tl">
  <li><b>Your degree · Field of study</b><span>University name</span><span class="when">Start year – Graduation year</span></li>
 </ul>
 <div class="note">Draft: add your degree, university and years here, plus any design courses or certificates you'd like to show.</div>
 <div class="links"><button class="cta" data-go="experience">See my experience</button><button class="cta alt" data-go="skills">My skills</button></div>`},
 work:{label:'Case studies',c:'#1f8a6c',crumb:'Downtown · Case studies',html:()=>`
 <p class="kick">Selected work</p><h2 id="ptitle">Three products, three worlds.</h2>
 <p>Healthcare, careers and hiring. Pick a project, or click its building in the city.</p>
 <div class="cards">
  <button class="pc" data-go="medicare" style="--c:#ee7d61"><i>M</i><div><b>Medicare</b><span>Healthcare mobile app · SaaS</span></div></button>
  <button class="pc" data-go="nedu" style="--c:#2fa483"><i>N</i><div><b>NeduAI</b><span>AI-powered job seeker and career app</span></div></button>
  <button class="pc" data-go="prohr" style="--c:#5aa9b0"><i>P</i><div><b>ProHR</b><span>Recruitment app · Applicant tracking SaaS</span></div></button>
 </div>
 <h3>More on Behance</h3>
 <ul><li><a href="https://www.behance.net/gallery/230604393/Grow-Easy-Online-Learning-Platform" target="_blank" rel="noopener">GrowEasy</a>: e-learning web platform</li><li><a href="https://www.behance.net/gallery/168419859/Pented-E-Learning-Mobile-App-Design" target="_blank" rel="noopener">Pented</a>: e-learning mobile app</li></ul>
 <div class="links">${btn(LINKS.be,'All projects on Behance',1)}</div>`},
medicare:{label:'Medicare',c:'#ee7d61',sm:1,wide:1,crumb:'City hospital · Case study 1',parent:'work',html:()=>`
 <p class="kick">Case study 01 · Healthcare</p><h2 id="ptitle">Medicare Healthcare App</h2>
 <div class="chips"><span>Healthcare</span><span>SaaS</span><span>Mobile app</span><span>Product Designer</span></div>
 <div class="hero" style="--c:#f4a28c"></div>
 <h3>The project</h3>
 <p>A healthcare mobile app that brings patients and care services together in one place, designed to make looking after your health feel simple and calm rather than stressful.</p>
 <div class="note">Draft: add the problem, your research, key screens and results from your Behance case study here.</div>
 <div class="links">${btn('https://www.behance.net/gallery/237978811/Medicare-Healthcare-Mobile-App','View full case study on Behance')}<button class="cta alt" data-go="nedu">Next: NeduAI →</button></div>`},
nedu:{label:'NeduAI',c:'#2fa483',sm:1,wide:1,crumb:'Nedu academy · Case study 2',parent:'work',html:()=>`
 <p class="kick">Case study 02 · AI · Careers</p><h2 id="ptitle">NeduAI: your AI career companion</h2>
 <div class="chips"><span>AI-powered</span><span>Career development</span><span>Job seekers</span><span>Live product</span></div>
 <div class="hero" style="--c:#7fcfae"></div>
 <h3>The project</h3>
 <p>NeduAI is an AI-powered career and talent discovery platform. Job seekers build one smart profile, and the AI learns their skills and interests to suggest the next step: a job, a course or a new direction.</p>
 <div class="cols"><div><h3>For job seekers</h3><ul><li><b>SmartProfile</b>: create a profile once and let the AI learn your experience</li><li><b>Job portal</b> with personalised matches and CV generation</li><li><b>Smart Assistant</b>: a multilingual chat guide for career and study questions</li></ul></div>
 <div><h3>For organisations</h3><ul><li>Automated matching of members to jobs and services</li><li>Workforce insight dashboards on skill gaps and employment needs</li><li>An assistant for advisors with profiles and activity in one place</li></ul></div></div>
 <div class="note">Draft: add your role, the design challenges you solved and the outcomes.</div>
 <div class="links">${btn('https://nedu.ai/en','Visit live product')}<button class="cta alt" data-go="prohr">Next: ProHR →</button></div>`},
prohr:{label:'ProHR',c:'#5aa9b0',sm:1,wide:1,crumb:'ProHR offices · Case study 3',parent:'work',html:()=>`
 <p class="kick">Case study 03 · HR · SaaS</p><h2 id="ptitle">ProHR: hiring without the headache</h2>
 <div class="chips"><span>Recruitment</span><span>Applicant tracking</span><span>SaaS</span><span>Live product</span></div>
 <div class="hero" style="--c:#8cc7cc"></div>
 <h3>The project</h3>
 <p>ProHR is an applicant tracking system that takes hiring teams from posting a job all the way to a new hire's first day, with recruiters, evaluators and candidates each getting the view they need.</p>
 <div class="cols"><div><h3>Key features</h3><ul><li>Job posting with a branded careers page</li><li>Ranked applicant matching on skills, experience and culture fit</li><li>Async video screening for candidates</li><li>Pipeline view to move candidates through stages</li></ul></div>
 <div><h3>&nbsp;</h3><ul><li>Role-limited feedback for invited evaluators</li><li>Searchable CV bank for future roles</li><li>Offers, documents and onboarding</li><li>Hiring analytics: drop-off, time to hire, best sources</li></ul></div></div>
 <div class="note">Draft: add your role, the design challenges you solved and the outcomes.</div>
 <div class="links">${btn('https://www.prohr.io/','Visit live product')}<button class="cta alt" data-go="medicare">Next: Medicare →</button></div>`},
skills:{label:'Skills',c:'#8fd19e',crumb:'Skills field · Skills',html:()=>`
 <p class="kick">Skills &amp; services</p><h2 id="ptitle">A garden of skills, always growing.</h2>
 <h3>What I do</h3><div class="chips"><span>End-to-end UX</span><span>Data-informed design</span><span>Structured IA</span><span>User interface design</span><span>Design systems</span></div>
 <h3>How I work</h3><div class="chips"><span>Strategy &amp; direction</span><span>User-centred approach</span><span>Interface design</span><span>Web &amp; product design</span><span>Brand foundations</span><span>Launch-ready delivery</span></div>
 <h3>My workflow</h3><div class="chips"><span>AI-assisted design with Claude</span><span>Rapid prototyping</span><span>Interactive UI concepts</span><span>Design-to-dev handoff</span></div>
 <h3>Domains</h3><div class="chips"><span>Edtech</span><span>AI</span><span>SaaS</span><span>B2B</span><span>Healthcare</span><span>HR tech</span></div>`},
testimonials:{label:'Testimonials',c:'#5b8fd6',wide:1,crumb:'Community square · Testimonials',html:()=>`
 <p class="kick">Testimonials</p><h2 id="ptitle">Kind words from the people I've built with.</h2>
 <p>Every note pinned to the board in the square is a thank-you from a client, manager or teammate.</p>
 <div class="qs">
  <div class="quote"><p>Add a short quote from a client or manager about working with you.</p><b>Name</b><span>Role · Company</span></div>
  <div class="quote"><p>Add a quote from a developer or teammate about your handoff and collaboration.</p><b>Name</b><span>Role · Company</span></div>
  <div class="quote"><p>Add a quote from a product owner about the impact of your design.</p><b>Name</b><span>Role · Company</span></div>
 </div>
 <div class="note">Draft: replace these three slots with real testimonials, for example from your LinkedIn recommendations.</div>
 <div class="links"><button class="cta" data-go="contact">Work with me</button>${btn(LINKS.li,'LinkedIn',1)}</div>`},
 contact:{label:'Contact',c:'#ee7d61',crumb:'Corner café · Contact',html:()=>`
 <p class="kick">Let's connect</p><h2 id="ptitle">Got a product that needs a designer?</h2>
 <p>I'm open to new design challenges and collaborations. Drop me a line and let's create something amazing together.</p>
 <div class="mail"><b id="email">${LINKS.mail}</b><button class="cta" id="copy">Copy</button></div>
 <div class="links">${btn(LINKS.li,'LinkedIn',1)}${btn(LINKS.be,'Behance',1)}${btn(LINKS.dr,'Dribbble',1)}${btn(LINKS.cv,'Résumé',1)}</div>`}
};

