/* ============================================
   PORTFOLIO SCRIPT — MYLANGAM GOPALASWAMY
   ============================================ */

/* ── CUSTOM DOT CURSOR ── */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    rx += (e.clientX - rx) * 0.18;
    ry += (e.clientY - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
  });

  // Smooth ring follow
  function followRing() {
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(followRing);
  }
  followRing();

  document.querySelectorAll('a, button, [onclick], .link-pill, .place-card, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();

/* ── AOS (Animate on Scroll) ── */
(function () {
  const els = document.querySelectorAll('[data-aos]');
  function check() {
    els.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 50) {
        el.classList.add('aos-animate');
      }
    });
  }
  window.addEventListener('scroll', check, { passive: true });
  setTimeout(check, 120);
})();

/* ── CERTIFICATES LOADER ── */
// Add cert image filenames here as you add them to portfolio/certificates/
const CERT_FILES = [
  'CODE FOR CHANGE.jpg',
  'codealpha.jpg',
  'codsoft.jpg',
  'data science.png',
  'GFG.jpg',
  'GREAT LEARNING.jpg',
  'hackerank.jpg',
  'HADOOP.jpg',
  'HP.jpg',
  'IBM.jpg',
  'introduction to data science.png',
  'infosys springboard.jpg',
  'mind luster.jpg',
  'SaRaM\'26.jpg',
  'SRM international webminar.jpg'
];

const CERT_DISPLAY_NAMES = {
  'data science.png': 'Data Science',
  'introduction to data science.png': 'Introduction to Data Science',
  'SaRaM\'26.jpg': 'SaRaM\'26'
};

(function () {
  const gallery = document.getElementById('cert-gallery');
  if (!gallery) return;
  if (CERT_FILES.length === 0) return; // show placeholder
  gallery.innerHTML = '';
  CERT_FILES.forEach(filename => {
    const card = document.createElement('div');
    card.className = 'cert-img-card';
    const name = CERT_DISPLAY_NAMES[filename] || filename.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
    card.innerHTML = `
      <img src="certificates/${filename}" alt="${name}" />
      <p>${name}</p>
    `;
    
    // Make certificate clickable - opens in preview modal
    card.style.cursor = 'pointer';
    card.onclick = (e) => {
      e.preventDefault();
      // Set preview modal content
      document.getElementById('cert-preview-img').src = `certificates/${filename}`;
      document.getElementById('cert-preview-name').textContent = name;
      // Open preview modal
      openModal('cert-preview-modal');
    };
    
    // Handle image load errors
    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      img.style.opacity = '0.3';
      img.title = 'Image not found';
    });
    
    gallery.appendChild(card);
  });
})();

/* ── MODAL HELPERS ── */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
  return false;
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}
function closeModalOverlay(e, id) {
  if (e.target === e.currentTarget) closeModal(id);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

/* ── GIZMO AI CHATBOT ── */

const SYSTEM_PROMPT = `You are Gizmo AI, a friendly portfolio assistant. You may answer questions about Gopalaswamy, his eight projects, and the skillsets listed below. Use only the facts in this profile, project list, and skillsets; do not answer other topics or invent details. For anything outside these topics, reply exactly: "That's an interesting question! 😊 I'm Gizmo AI, Gopalaswamy's portfolio guide, so I specialize in his projects and experience. For more details or other inquiries, please contact: 📧 gm5840@srmist.edu.in"
When explaining skills, group them clearly into languages, tools/platforms, databases, and subjects, and briefly explain terms in plain language when useful. If asked which skills relate to a particular project, only give project-specific technologies explicitly documented below; do not imply every listed subject was used in every project.

PROFILE
Mylangam Gopalaswamy is an SRMIST student ('28) and an innovative developer focused on AI/ML systems and web development. He builds practical applications, especially healthcare-related systems, productivity tools, and intelligent knowledge and medical management systems.

EDUCATION AND RESUME
He is studying B.Tech Computer Science and Engineering at SRM IST, Ramapuram, with an expected graduation year of 2028 and a CGPA of 8.26/10. He completed Class XII (CBSE) in 2024 with 70% and Class X (CBSE) in 2022 with 82%. His resume currently includes his projects, certifications, workshops, volunteering, languages, and technical skillsets.
Resume file: GOPALASWAMY.pdf (download link: GOPALASWAMY.pdf?v=20261209).

PROJECTS
1. Image Caption Generator (May 2025): Generates descriptive captions from uploaded images using AI/deep learning and computer vision. Languages: HTML, CSS, Python. Subjects: Artificial Intelligence, Machine Learning, Computer Vision.
2. Syndrome Detector (Aug-Nov 2025): Analyzes symptoms from manual input, sensor data, and camera to predict possible medical causes. Languages: HTML, CSS, Python. Subjects: AI, Healthcare.
3. Doctor Performance Evaluation System (Jan-Mar 2026): Measures doctor performance based on treatment quality, clarity, and efficiency. Languages and database technologies: MySQL, SQL, HTML, CSS, Python. Subjects: Database Management System (DBMS), Data Analysis, Healthcare.
4. AI Notes App (Jan-Mar 2026): Generates and organizes notes with dynamic folders, task reminders with alarms, and duplicate-content analysis. Languages: Kotlin, XML. Subjects: User Experience (UX), User Interface Design (UI), Data Structures.
5. Djkstar Algorithm (March 2026): Uses Djkstar's method to find an optimal network root node by calculating minimum total shortest-path distances. Languages/frameworks: HTML, CSS, Python, Django. Subjects: Djkstar Algorithm, Algorithms, Data Structures.
6. Teximo (October 2026): Full-stack campus placement and career management system that unifies drive coordination, student tracking, resume building, and AI coaching, connecting campus recruitment with real-time tech jobs and personalized student preparation. Languages/frameworks: HTML, CSS, Python, Java, JavaScript, Bootstrap. Subjects: Database Management System (DBMS), MySQL, SQL, Artificial Intelligence, Machine Learning, Full-Stack Development.
7. Network Performance Monitor (Aug-Sep 2026): A real-time monitoring project with both a web dashboard and a terminal interface. It displays bandwidth and throughput (network data rates), latency (communication delay), packet activity, socket states (connection status), and network interface health. Its traffic simulation demonstrates how these metrics can change under different network conditions. The project is intended to make network diagnostics visual and accessible for hands-on learning. Languages: HTML, CSS, Python. Subjects: Operating Systems, Packet Tracer, Computer Networking, Computer Organization and Architecture, Cloud Computing, Computer Network Operations, Artificial Intelligence. Explain only these documented capabilities; do not invent specific monitoring protocols, data sources, deployment details, or performance results.
8. Crop Yield Prediction (Aug-Oct 2026): An intelligent yield-forecasting system to help farmers make data-driven decisions. Machine-learning models trained on Kaggle datasets analyze average rainfall, temperature, soil quality, and crop types to predict potential crop yields. Skills: Machine Learning, Python, Streamlit. Project link: https://colab.research.google.com/drive/1C8bHuxXfnwOzzc-oDDVGsQ1qIMf4PpHs?usp=drive_link.

SKILLSETS
Languages: C, C++, UML, Python, Java, SQL, Kotlin, XML, Artificial Intelligence, Machine Learning, HTML/CSS, Bootstrap, JavaScript, Hadoop.
Tools / Platforms: VS Code, GitHub, Android Studio, Cisco Packet Tracer, Streamlit.
Databases: MySQL.
Subjects: Computer Organization and Architecture, Computer Vision, Database Management System, Professional Ethics, Operating Systems, Healthcare, Algorithms, Djkstar, MySQL, Data Analysis, Django, Formal Languages and Automata, Computer Network Operations, Computer Networks, Packet Tracer, Cisco Packet Tracer, User Interface Design, User Experience, Internet of Things, Design and Analysis of Algorithm, Design Thinking and Methodology, Data Science and Algorithm, Big Data, Data Structures & Algorithm, Advanced Programming and Practicing with Java and Python, Cloud Computing, Cyber Security, Unified Model Language (UML), OODP, Maths, Physics, EEE, Chemistry, Computational Biology and Biology for Healthcare and Medical Sciences, Programming Languages (C, C++, Python, Java, HTML, CSS, JavaScript).

CERTIFICATES
The portfolio displays 15 certificate images: CODE FOR CHANGE, CodeAlpha, CodSoft, Data Science, GFG, Great Learning, HackerRank, Hadoop, HP, IBM, Introduction to Data Science, Infosys Springboard, Mind Luster, SaRaM'26, and SRM International Webinar.
The latest resume highlights C Programming from Infosys (June 2025), Python Basic from HackerRank (October 2025), UI/UX from Great Learning (October 2025), Getting Started with Artificial Intelligence from IBM (February 2026), and Critical Thinking in AI Era from HP (June 2026).`;

const NON_PROJECT_REPLY = "That's an interesting question! 😊 I'm Gizmo AI, Gopalaswamy's portfolio guide, so I specialize in his projects and experience. For more details or other inquiries, please contact: 📧 gm5840@srmist.edu.in";
const RESUME_DOWNLOAD_REPLY = "Here is Gopalaswamy's latest resume. It includes his B.Tech CSE education, 8 projects, certifications, workshops, volunteering, languages, and technical skills.<br><a href='GOPALASWAMY.pdf?v=20261209' download='GOPALASWAMY.pdf'>Download Resume</a>";
const CERTIFICATE_REPLY = "🏅 Gopalaswamy has 15 certificate images in the Certificates section: CODE FOR CHANGE, CodeAlpha, CodSoft, Data Science, GFG, Great Learning, HackerRank, Hadoop, HP, IBM, Introduction to Data Science, Infosys Springboard, Mind Luster, SaRaM'26, and SRM International Webinar. His latest resume specifically highlights C Programming (Infosys), Python Basic (HackerRank), UI/UX (Great Learning), Getting Started with Artificial Intelligence (IBM), and Critical Thinking in AI Era (HP).";
const PROJECT_KEYWORDS = [
  'image caption', 'syndrome', 'doctor', 'notes', 'smartnotes',
  'djkstar', 'dijkstra', 'algorithm', 'teximo',
  'crop yield prediction', 'crop yield', 'yield forecasting',
  'network performance monitor', 'network monitor', 'bandwidth',
  'throughput', 'latency', 'packet activity', 'socket states',
  'network interface', 'traffic simulation'
];
const SKILL_KEYWORDS = [
  'skill', 'skillset', 'skills', 'technologies', 'technology',
  'tech stack', 'programming language', 'tools'
];
const CERTIFICATE_KEYWORDS = [
  'certificate', 'certificates', 'certification', 'certifications',
  'credential', 'credentials', 'course', 'workshop'
];
const GOPALASWAMY_REPLY = "Mylangam Gopalaswamy is an SRMIST student ('28) and an innovative developer focused on AI/ML systems and web development. He builds practical applications, especially healthcare-related systems, productivity tools, and intelligent knowledge and medical management systems.";

function isProjectQuestion(userMessage) {
  const msg = userMessage.toLowerCase();
  return /\bprojects?\b/.test(msg) || PROJECT_KEYWORDS.some(keyword => msg.includes(keyword));
}

function isSkillQuestion(userMessage) {
  const msg = userMessage.toLowerCase();
  return SKILL_KEYWORDS.some(keyword => msg.includes(keyword)) ||
    /\b(which|what)\s+(programming\s+)?languages?\b/.test(msg);
}

function isCertificateQuestion(userMessage) {
  const msg = userMessage.toLowerCase();
  return CERTIFICATE_KEYWORDS.some(keyword => msg.includes(keyword));
}

function isGopalaswamyQuestion(userMessage) {
  const msg = userMessage.toLowerCase();
  return /\b(who is|who he is|who's|tell me about|about|what does|what is|what's|what he is doing)\b/.test(msg) &&
    /\b(gopalaswamy|mylangam|he|him)\b/.test(msg);
}

function isResumeQuestion(userMessage) {
  return /\b(resume|cv|education|qualification|cgpa|graduation)\b/i.test(userMessage);
}

async function callGizmoAI(userMessage) {
  const portfolioQuestion = isProjectQuestion(userMessage) || isSkillQuestion(userMessage) ||
    isCertificateQuestion(userMessage);
  const namedProjectQuestion = PROJECT_KEYWORDS.some(keyword =>
    userMessage.toLowerCase().includes(keyword)
  );
  if (isResumeQuestion(userMessage) && !namedProjectQuestion) {
    return RESUME_DOWNLOAD_REPLY;
  }
  if (isGopalaswamyQuestion(userMessage) && !portfolioQuestion) {
    return GOPALASWAMY_REPLY;
  }
  if (!portfolioQuestion) {
    return isResumeQuestion(userMessage) ? RESUME_DOWNLOAD_REPLY : NON_PROJECT_REPLY;
  }

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct:free',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userMessage }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      console.error('API Response Error:', response.status, response.statusText);
      throw new Error(`API error ${response.status}`);
    }

    const data = await response.json();
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content;
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (err) {
    console.error('Gizmo AI Error:', err);
    // Fallback to local knowledge base if API fails
    return generateGizmoAIResponse(userMessage);
  }
}

// Local fallback knowledge base
function generateGizmoAIResponse(userMessage) {
  const msg = userMessage.toLowerCase();

  if (isCertificateQuestion(userMessage)) {
    return CERTIFICATE_REPLY;
  }

  if (isSkillQuestion(userMessage)) {
    if (msg.includes('crop yield')) {
      return "🌾 Crop Yield Prediction uses Machine Learning and Python, with Streamlit for its app interface. Its forecasting models are trained on Kaggle datasets and analyze average rainfall, temperature, soil quality, and crop types to predict potential yields. View the project: https://colab.research.google.com/drive/1C8bHuxXfnwOzzc-oDDVGsQ1qIMf4PpHs?usp=drive_link";
    }
    if (msg.includes('network performance monitor') || msg.includes('network monitor')) {
      return "📡 The Network Performance Monitor has a web dashboard and terminal interface for tracking bandwidth, throughput, latency, packet activity, socket states, and network interface health, with traffic simulation to show changing conditions. Its listed languages are HTML, CSS, and Python. Related subjects are Operating Systems, Packet Tracer, Computer Networking, Computer Organization and Architecture, Cloud Computing, Computer Network Operations, and Artificial Intelligence. View the project: https://github.com/MylangamGopalaswamy1235/Network-Performance-Monitor";
    }
    if (msg.includes('image caption'))
      return "📸 The Image Caption Generator uses HTML, CSS, and Python. Its related subjects are Artificial Intelligence, Machine Learning, and Computer Vision, which support generating descriptive captions from uploaded images.";
    if (msg.includes('syndrome'))
      return "🏥 The Syndrome Detector uses HTML, CSS, and Python. Its related subjects are AI and Healthcare; it analyzes symptoms from manual input, sensors, and camera to predict possible medical causes.";
    if (msg.includes('doctor'))
      return "📊 The Doctor Performance Evaluation System uses MySQL, SQL, HTML, CSS, and Python. Its related subjects are Database Management System (DBMS), Data Analysis, and Healthcare. It measures doctor performance based on treatment quality, clarity, and efficiency.";
    if (msg.includes('notes') || msg.includes('smartnotes'))
      return "📝 The AI Notes App uses Kotlin and XML. Its related subjects are User Experience (UX), User Interface Design (UI), and Data Structures. It organizes notes into dynamic folders, supports task reminders with alarms, and analyzes duplicate content.";
    if (msg.includes('djkstar') || msg.includes('dijkstra') || msg.includes('algorithm'))
      return "📚 The Djkstar Algorithm project uses HTML, CSS, Python, and Django. Its related subjects are the Djkstar Algorithm, Algorithms, and Data Structures; it finds an optimal network root node using minimum total shortest-path distances.";
    if (msg.includes('teximo'))
      return "🎓 Teximo uses HTML, CSS, Python, Java, JavaScript, and Bootstrap. Its related subjects include Database Management System (DBMS), MySQL, SQL, Artificial Intelligence, Machine Learning, and Full-Stack Development. It brings campus-drive coordination, student tracking, resume building, and AI coaching together.";
    const skillReply = "🧰 Gopalaswamy's skillsets:<br><strong>Languages:</strong> C, C++, UML, Python, Java, SQL, Kotlin, XML, Artificial Intelligence, Machine Learning, HTML/CSS, Bootstrap, JavaScript, and Hadoop.<br><strong>Tools / Platforms:</strong> VS Code, GitHub, Android Studio, Cisco Packet Tracer, and Streamlit.<br><strong>Database:</strong> MySQL.<br><strong>Subjects:</strong> Computer Organization and Architecture, Computer Vision, Database Management System, Professional Ethics, Operating Systems, Healthcare, Algorithms, Djkstar, MySQL, Data Analysis, Django, Formal Languages and Automata, Computer Network Operations, Computer Networks, Packet Tracer, Cisco Packet Tracer, User Interface Design, User Experience, Internet of Things, Design and Analysis of Algorithm, Design Thinking and Methodology, Data Science and Algorithm, Big Data, Data Structures &amp; Algorithm, Advanced Programming and Practicing with Java and Python, Cloud Computing, Cyber Security, Unified Model Language (UML), OODP, Maths, Physics, EEE, Chemistry, Computational Biology and Biology for Healthcare and Medical Sciences, and Programming Languages (C, C++, Python, Java, HTML, CSS, JavaScript).";
    if (/\bprojects?\b/.test(msg)) {
      return `${skillReply}<br><br><strong>Projects:</strong> Image Caption Generator, Syndrome Detector, Doctor Performance Evaluation System, AI Notes App, Djkstar Algorithm, Teximo, Network Performance Monitor, and Crop Yield Prediction. Ask about any one project for a clearer description and its documented technologies.`;
    }
    return skillReply;
  }
  
  if (msg.includes('crop yield') || msg.includes('yield forecasting')) 
    return "🌾 Crop Yield Prediction (Aug 2026 - Oct 2026) helps farmers make data-driven decisions by forecasting potential yields. Machine-learning models trained on Kaggle datasets analyze average rainfall, temperature, soil quality, and crop types. Skills: Machine Learning, Python, Streamlit. View the project: https://colab.research.google.com/drive/1C8bHuxXfnwOzzc-oDDVGsQ1qIMf4PpHs?usp=drive_link";

  if (msg.includes('image caption')) 
    return "📸 Image Caption Generator (May 2025) generates descriptive captions from uploaded images. Languages: HTML, CSS, Python. Subjects: Artificial Intelligence, Machine Learning, Computer Vision.";
  
  if (msg.includes('syndrome')) 
    return "🏥 Syndrome Detector (Aug 2025 - Nov 2025) analyzes symptoms from manual input, sensors, and camera to predict possible medical causes. Languages: HTML, CSS, Python. Subjects: AI, Healthcare.";
  
  if (msg.includes('doctor')) 
    return "📊 Doctor Performance Evaluation System (Jan 2026 - March 2026) measures doctor performance based on treatment quality, clarity, and efficiency. Languages and database technologies: MySQL, SQL, HTML, CSS, Python. Subjects: DBMS, Data Analysis, Healthcare.";
  
  if (msg.includes('notes')) 
    return "📝 AI Notes App (Jan 2026 - March 2026) organizes notes into dynamic folders, supports task reminders with alarms, and analyzes duplicate content. Languages: Kotlin, XML. Subjects: User Experience (UX), User Interface Design (UI), Data Structures.";
  
  if (msg.includes('algorithm') || msg.includes('djkstar') || msg.includes('dijkstra')) 
    return "📚 Djkstar Algorithm project (March 2026) uses Djkstar's method to find an optimal network root node using minimum total shortest-path distances. Languages/frameworks: HTML, CSS, Python, Django. Subjects: Djkstar Algorithm, Algorithms, Data Structures.";
  
  if (msg.includes('teximo')) 
    return "🎓 Teximo (October 2026) is a full-stack campus placement and career management system for drive coordination, student tracking, resume building, and AI coaching. Languages/frameworks: HTML, CSS, Python, Java, JavaScript, Bootstrap. Subjects: DBMS, MySQL, SQL, Artificial Intelligence, Machine Learning, Full-Stack Development.";
  
  if (msg.includes('network performance monitor') || msg.includes('network monitor') ||
      msg.includes('bandwidth') || msg.includes('throughput') || msg.includes('latency') ||
      msg.includes('packet activity') || msg.includes('socket states') ||
      msg.includes('network interface') || msg.includes('traffic simulation')) {
    return "📡 The Network Performance Monitor (Aug-Sep 2026) helps make network diagnostics easier to understand through a web dashboard and a terminal interface. It tracks bandwidth and throughput (how much data is moving), latency (communication delay), packet activity, socket states (connection status), and network interface health. It also simulates traffic so people can observe how network conditions change. Languages: HTML, CSS, Python. Subjects: Operating Systems, Packet Tracer, Computer Networking, Computer Organization and Architecture, Cloud Computing, Computer Network Operations, Artificial Intelligence. View the project: https://github.com/MylangamGopalaswamy1235/Network-Performance-Monitor";
  }
  
  if (msg.includes('project')) 
    return "🚀 Gopalaswamy has 8 projects: 1) Image Caption Generator, 2) Syndrome Detector, 3) Doctor Performance Evaluation System, 4) AI Notes App, 5) Djkstar Algorithm, 6) Teximo, 7) Network Performance Monitor, and 8) Crop Yield Prediction. Ask about any specific one!";
  return NON_PROJECT_REPLY;
}

function addMsg(html, isBot) {
  const msgs = document.getElementById('chatMessages');
  const div  = document.createElement('div');
  div.className = `msg ${isBot ? 'msg-bot' : 'msg-user'}`;
  const p = document.createElement('p');
  p.innerHTML = html;
  div.appendChild(p);
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function setTyping(show) {
  const t = document.getElementById('typingIndicator');
  if (t) t.style.display = show ? 'flex' : 'none';
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text  = input.value.trim();
  if (!text) return;
  input.value = '';
  addMsg(text, false);
  setTyping(true);

  try {
    const reply = await callGizmoAI(text);
    setTyping(false);
    if (reply && reply.length > 0) {
      addMsg(reply, true);
    } else {
      addMsg("I'm thinking... 🤔 Please try again!", true);
    }
  } catch (err) {
    console.error('Send Message Error:', err);
    setTyping(false);
    addMsg("Got it! Let me tell you about Gopalaswamy. What would you like to know? 😊", true);
  }
}

function quickAsk(q) {
  document.getElementById('chatInput').value = q;
  sendMessage();
}

function handleKey(e) {
  if (e.key === 'Enter') sendMessage();
}

function toggleChat() {
  const win = document.getElementById('chatWindow');
  win.classList.toggle('active');
  if (win.classList.contains('active')) {
    setTimeout(() => document.getElementById('chatInput').focus(), 350);
  }
}
