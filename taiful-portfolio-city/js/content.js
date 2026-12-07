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
 <p>Before the glass towers of Career Avenue, there was Daffodil International University, where a Computer Science degree taught me how products are built, and where I first fell in love with designing them.</p>
 <ul class="tl">
  <li><b>Bachelor of Science in Computer Science and Engineering</b><span>Daffodil International University (DIU)</span><span class="when">May 2017 – Dec 2021</span></li>
 </ul>
 <div class="links"><button class="cta" data-go="experience">See my experience</button><button class="cta alt" data-go="skills">My skills</button></div>`},
 work:{label:'Case studies',c:'#1f8a6c',crumb:'Downtown · Case studies',html:()=>`
 <p class="kick">Selected work</p><h2 id="ptitle">Three products, three worlds.</h2>
 <p>Healthcare, careers and hiring. Pick a project, or click its building in the city.</p>
 <div class="cards">
  <button class="pc" data-go="medicare" style="--c:#193cb8"><i class="thumb"><picture><source srcset="images/medicare-thumb.webp" type="image/webp"><img src="images/medicare-thumb.jpg" width="240" height="240" alt="" loading="lazy" decoding="async"></picture></i><div><b>MediCare</b><span>AI-powered healthcare app · Mobile</span></div></button>
  <button class="pc" data-go="nedu" style="--c:#2fa483"><i>N</i><div><b>NeduAI</b><span>AI-powered job seeker and career app</span></div></button>
  <button class="pc" data-go="prohr" style="--c:#5aa9b0"><i>P</i><div><b>ProHR</b><span>Recruitment app · Applicant tracking SaaS</span></div></button>
 </div>
 <h3>More on Behance</h3>
 <ul><li><a href="https://www.behance.net/gallery/230604393/Grow-Easy-Online-Learning-Platform" target="_blank" rel="noopener">GrowEasy</a>: e-learning web platform</li><li><a href="https://www.behance.net/gallery/168419859/Pented-E-Learning-Mobile-App-Design" target="_blank" rel="noopener">Pented</a>: e-learning mobile app</li></ul>
 <div class="links">${btn(LINKS.be,'All projects on Behance',1)}</div>`},
medicare:{label:'Medicare',c:'#ee7d61',sm:1,wide:1,crumb:'City hospital · Case study 1',parent:'work',html:()=>`
 <p class="kick">Case study 01 · Healthcare · Mobile app · 2025</p><h2 id="ptitle">MediCare</h2>
 <p class="lead">An AI-powered healthcare app that puts doctors, records and emergency help in one place, built for Bangladesh first.</p>
 <div class="chips"><span>UI/UX Designer</span><span>Mobile app</span><span>Figma</span><span>Photoshop</span><span>Claude</span></div>
 <picture class="cover"><source srcset="images/medicare-cover.webp" type="image/webp"><img src="images/medicare-cover.jpg" width="1200" height="800" alt="MediCare app homepage on a phone held in a hand, in front of the large Medicare wordmark" loading="lazy" decoding="async"></picture>

 <h3>Overview</h3>
 <p>MediCare lets people book verified doctors, see them over video, keep family health records, get AI guidance and call an ambulance, in Bangla or English. One app for the whole care journey.</p>

 <h3>The problem: care is hard to find, trust and keep track of</h3>
 <div class="cs-two">
  <div class="cs-card"><b>Student, 22 · Khulna</b><span>Struggling to find mental-health support</span><ul><li>Hard to discover and vet trusted providers</li><li>Worried about privacy when sharing sensitive health data</li><li>Unreliable options for remote support</li></ul></div>
  <div class="cs-card"><b>Father of young children, 40 · Rajshahi</b><span>Managing health for the whole family</span><ul><li>Coordinating care for several family members</li><li>Health data scattered across providers</li><li>Delays filling and verifying prescriptions</li></ul></div>
 </div>
 <p>Both personas point to the same gaps: trust, privacy and records that live in too many places.</p>

 <h3>Goals</h3>
 <div class="cs-goals"><div><b>01</b>Improve access to medical care</div><div><b>02</b>Enable remote consultation</div><div><b>03</b>Build trust between patients and doctors</div><div><b>04</b>Track health vitals efficiently</div></div>
 <p class="small">Designed for patients, doctors, hospitals, pharmacies, elderly users and users with disabilities.</p>

 <h3>Brand and visual system</h3>
 <div class="cols"><div><p><b>A heart and a plus, merged.</b> The mark joins a heart shape for care and vitality with the medical plus for health and professionalism. It scales cleanly from app icon to notification badge to full wordmark, and mint and violet keep it warm rather than clinical.</p></div>
 <div><p><b>Calm type, clear colour.</b> Satoshi in six weights, with four colour ramps that each run from tint to shade.</p>
 <div class="swatches"><span style="--s:#193cb8">Primary blue · #193CB8<i>Actions, navigation and trust</i></span><span style="--s:#7008e7">Secondary violet · #7008E7<i>AI features and highlights</i></span></div></div></div>

 <h3>Six core flows, one promise: care in a few taps</h3>
 <div class="cs-flows">
  <div class="cs-card"><em>01</em><b>Sign up: no forms, no friction</b><p>One tap with Apple or Google, or an email and a code. Guest mode lets people look around first, and the language switches to Bangla before the first tap.</p></div>
  <div class="cs-card"><em>02</em><b>Book a doctor you can trust</b><p>Filter by popularity, specialty and hospital. BMDC registration, ratings and the real fee with first-visit discount appear before the patient commits.</p></div>
  <div class="cs-card"><em>03</em><b>Telehealth that works on weak signal</b><p>One-tap join, screen sharing and drawing inside the call (for example to point at a rash), and a low-data mode for patchy rural internet with multi-device sync.</p></div>
  <div class="cs-card"><em>04</em><b>MediAI: describe how you feel, get the right doctor</b><p>Patients explain symptoms in plain Bangla or English. The assistant asks before it acts, then suggests matching specialists with fees and availability, ending in a booking.</p></div>
  <div class="cs-card"><em>05</em><b>An ambulance in under 45 seconds</b><p>One tap from the homepage. Real-time GPS with a map to fine-tune the pickup, and ambulance types side by side with price and arrival time.</p></div>
  <div class="cs-card"><em>06</em><b>Built for Bangladesh</b><p>Full Bangla and English on every screen, with layouts designed to hold Bangla from the start, plus Taka pricing, BMDC-verified doctors and local addresses.</p></div>
 </div>

 <h3>Accessibility: readable for everyone, day or night</h3>
 <div class="stats"><div><b>10.37:1</b><span>primary colour contrast, passing WCAG AA and AAA</span></div><div><b>44–48px</b><span>touch targets, sized for real fingers</span></div><div><b>2</b><span>themes, light and dark, to cut late-night eye strain</span></div><div><b>2</b><span>languages, Bangla and English, everywhere</span></div></div>

 <h3>Three decisions that shaped MediCare</h3>
 <ul class="tl">
  <li><b>Trust before booking</b><span>Verified registration, ratings and real fees appear before the patient commits.</span></li>
  <li><b>The patient owns the data</b><span>Medical history is shared with a doctor only when the patient chooses, and only the parts they pick.</span></li>
  <li><b>Designed for local reality</b><span>Bangla, low-data video and a 45-second ambulance flow, for patchy networks and real emergencies.</span></li>
 </ul>
 <div class="links">${btn('https://www.behance.net/gallery/237978811/Medicare-Healthcare-Mobile-App','Full project on Behance')}<button class="cta alt" data-go="nedu">Next: NeduAI →</button></div>`},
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

