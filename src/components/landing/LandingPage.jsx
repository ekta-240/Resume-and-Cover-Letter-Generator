import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaRegLightbulb, FaMagic, FaRegClock, FaLinkedin, FaGithub, FaTwitter, FaCheckCircle, FaBriefcase, FaGraduationCap, FaPaperPlane, FaLock } from 'react-icons/fa';
import { HiOutlineTemplate, HiOutlineDocumentText } from 'react-icons/hi';
import { BsStars, BsGraphUp, BsCpu } from 'react-icons/bs';

// Realistic sandbox content for interactive demo
const sandboxRoles = [
  {
    id: 'software',
    tabLabel: 'Software Engineer',
    name: 'Marcus Vance',
    role: 'Lead Full-Stack Developer',
    summary: 'Systems architect specializing in distributed React applications and serverless architectures. Passionate about beautiful user interfaces and high-performance backend pipelines.',
    experience: [
      {
        company: 'Vanguard Systems',
        title: 'Senior Engineer',
        period: '2023 - Present',
        bullets: [
          'Engineered a scalable micro-frontend architecture using Webpack Module Federation, boosting page loads by 42%.',
          'Managed a team of 6 engineers to deliver a real-time analytics panel handling 1.2M daily active requests.',
          'Reduced cloud infrastructure costs by 28% through serverless migration and DB indexing optimization.'
        ]
      }
    ],
    skills: 'TypeScript, React, Node.js, AWS, Kubernetes, GraphQL, Next.js, PostgreSQL'
  },
  {
    id: 'designer',
    tabLabel: 'Brand Designer',
    name: 'Elena Rostova',
    role: 'Senior Brand Architect',
    summary: 'Visual storyteller crafting premium brand identities and clean design systems for high-growth tech companies. Merging digital design with high-end print aesthetics.',
    experience: [
      {
        company: 'Atelier Design Studio',
        title: 'Brand Director',
        period: '2022 - Present',
        bullets: [
          'Rebranded a series-B fintech startup resulting in a 35% increase in customer trust and inbound lead volume.',
          'Crafted design tokens and a reusable system reducing UI production cycle time by 4 days per feature sprint.',
          'Directed product photography and art direction for launch campaigns, accumulating 20M+ impressions.'
        ]
      }
    ],
    skills: 'Art Direction, Figma, Typography, Brand Identity, Motion Graphics, Print Design'
  },
  {
    id: 'product',
    tabLabel: 'Product Manager',
    name: 'Devon Patel',
    role: 'Staff Product Manager',
    summary: 'Metrics-driven product leader with 8+ years scaling consumer tech products. Proven record aligning cross-functional design, engineering, and growth teams.',
    experience: [
      {
        company: 'Aura Technology',
        title: 'Principal PM',
        period: '2021 - Present',
        bullets: [
          'Launched a subscription tier that generated $4.2M in annual recurring revenue (ARR) in its first nine months.',
          'Pioneered user discovery workshops, identifying three high-value friction points and reducing churn by 14%.',
          'Coordinated alignment across 3 global divisions to deliver the core roadmap milestones on schedule.'
        ]
      }
    ],
    skills: 'Product Roadmap, User Research, SQL, A/B Testing, Agile/Scrum, Strategy, Metrics'
  }
];

export default function LandingPage() {
  const [selectedRole, setSelectedRole] = useState(sandboxRoles[0]);
  const [styleMode, setStyleMode] = useState('serif'); // serif vs modern
  const [typingBulletIndex, setTypingBulletIndex] = useState(0);
  const [bulletText, setBulletText] = useState('');
  const [atsScore, setAtsScore] = useState(62);
  const [atsIsScoring, setAtsIsScoring] = useState(false);

  // Animate bullet points typing when role changes
  useEffect(() => {
    let index = 0;
    let charIndex = 0;
    setTypingBulletIndex(0);
    setBulletText('');
    
    const targetBullet = selectedRole.experience[0].bullets[0];
    const interval = setInterval(() => {
      if (charIndex <= targetBullet.length) {
        setBulletText(targetBullet.substring(0, charIndex));
        charIndex++;
      } else {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [selectedRole]);

  // Handle ATS scoring simulation
  const runAtsCheck = () => {
    setAtsIsScoring(true);
    setAtsScore(62);
    let current = 62;
    const interval = setInterval(() => {
      if (current < 97) {
        current += Math.floor(Math.random() * 4) + 1;
        if (current > 97) current = 97;
        setAtsScore(current);
      } else {
        setAtsIsScoring(false);
        clearInterval(interval);
      }
    }, 100);
  };

  return (
    <div className="bg-[#040711] min-h-screen text-slate-100 relative overflow-hidden font-sans pt-16">
      
      {/* Editorial Decorative Mesh */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-500/5 rounded-full filter blur-[140px] pointer-events-none" />
      <div className="absolute top-[30%] -right-1/4 w-[700px] h-[700px] bg-blue-600/5 rounded-full filter blur-[180px] pointer-events-none" />

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Typographic Headline */}
          <div className="lg:col-span-6 space-y-8 text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-white/5 text-xs text-amber-200 tracking-wider uppercase font-semibold">
              <BsStars className="animate-spin text-amber-400" /> Human Texture + AI Speed
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.08] tracking-tight">
              Craft CVs with <br />
              <span className="text-gold-gradient font-serif-editorial italic font-normal">human soul</span> <br />
              and AI power.
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed max-w-xl">
              Generic resumes scream artificial intelligence. Our human-calibrated architect generates ATS-compliant layouts and prose that sound like you on your best day.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                to="/signup"
                className="px-8 py-4 rounded-full text-center text-sm font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-amber-100 via-amber-200 to-amber-300 hover:from-amber-200 hover:to-amber-400 shadow-xl shadow-amber-500/20 transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Create My Resume
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 rounded-full text-center text-sm font-bold uppercase tracking-wider text-slate-200 bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                Log In Workspace
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-lg">
              <div>
                <p className="text-3xl font-extrabold text-white">99%</p>
                <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mt-1">ATS Pass Rate</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-white">100+</p>
                <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mt-1">Bespoke Layouts</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-white">2.5 min</p>
                <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mt-1">Creation Time</p>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Sandbox (Mockup Builder) */}
          <div className="lg:col-span-6 z-10 w-full">
            <motion.div 
              className="glass-panel border-white/10 rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Sandbox Control Bar */}
              <div className="px-6 py-4 bg-slate-950/80 border-b border-white/5 flex flex-wrap gap-3 items-center justify-between">
                <div className="flex space-x-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-rose-500/80 block" />
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-500/80 block" />
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 block" />
                </div>
                
                {/* Active Tabs */}
                <div className="flex space-x-1 bg-white/5 p-1 rounded-full border border-white/5">
                  {sandboxRoles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-all ${
                        selectedRole.id === role.id 
                          ? 'bg-amber-300 text-slate-950 shadow' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {role.tabLabel.split(' ')[0]}
                    </button>
                  ))}
                </div>

                {/* Layout Styling Switcher */}
                <div className="flex space-x-1 bg-white/5 p-1 rounded-full border border-white/5">
                  <button
                    onClick={() => setStyleMode('serif')}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all ${
                      styleMode === 'serif' ? 'bg-white/10 text-amber-200' : 'text-slate-500'
                    }`}
                  >
                    Serif
                  </button>
                  <button
                    onClick={() => setStyleMode('minimal')}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all ${
                      styleMode === 'minimal' ? 'bg-white/10 text-amber-200' : 'text-slate-500'
                    }`}
                  >
                    Minimal
                  </button>
                </div>
              </div>

              {/* The Live Resume Sheet */}
              <div className="p-8 bg-white text-slate-900 min-h-[460px] text-left transition-all duration-500 relative">
                
                {/* Style Mode Styles */}
                <div className={`${styleMode === 'serif' ? 'font-serif' : 'font-sans'}`}>
                  
                  {/* Resume Header */}
                  <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-end">
                    <div>
                      <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 uppercase">
                        {selectedRole.name}
                      </h2>
                      <p className="text-sm tracking-wider text-slate-600 uppercase mt-0.5">
                        {selectedRole.role}
                      </p>
                    </div>
                    <div className="text-right text-[10px] text-slate-500 font-mono">
                      <p>marcus@example.com</p>
                      <p>New York City, NY</p>
                    </div>
                  </div>

                  {/* Resume Summary */}
                  <div className="mb-6">
                    <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">
                      Professional Statement
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700">
                      {selectedRole.summary}
                    </p>
                  </div>

                  {/* Resume Experience */}
                  <div className="mb-6">
                    <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-3">
                      Experience
                    </h3>
                    {selectedRole.experience.map((exp, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-950">
                          <span>{exp.title} — {exp.company}</span>
                          <span className="font-mono font-medium text-slate-500">{exp.period}</span>
                        </div>
                        
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                          {/* Animated typing bullet point */}
                          <li className="relative">
                            <span className="relative z-10">{bulletText}</span>
                            <span className="inline-block w-1 h-3.5 bg-amber-500 ml-1 animate-pulse" />
                          </li>
                          {/* Secondary static bullet points */}
                          <li>{exp.bullets[1]}</li>
                          <li>{exp.bullets[2]}</li>
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Skills Grid */}
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">
                      Expertise
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 font-mono">
                      {selectedRole.skills}
                    </p>
                  </div>
                </div>

                {/* Overlaid UI Interactive Badge */}
                <div className="absolute bottom-4 right-4 bg-slate-950 text-white rounded-2xl p-4 shadow-xl border border-white/10 flex items-center space-x-3 pointer-events-auto">
                  <div className="bg-amber-400 p-2.5 rounded-xl text-slate-950">
                    <FaMagic className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Live AI Sandbox</p>
                    <p className="text-xs font-semibold text-amber-200">Writing custom achievements...</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Asymmetric Bento Grid Features Section */}
      <div className="py-32 bg-slate-950/80 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-24">
            <h2 className="text-xs font-bold tracking-widest uppercase text-amber-300">
              The Architecture of a Standout CV
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">
              Ditch templates. Shape your story with professional precision.
            </p>
            <p className="text-base text-slate-400 font-light leading-relaxed">
              Every detail is meticulously crafted by professional engineers and visual designers to avoid standard AI tropes.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Box 1: AI Prompt Writer (Big, 7cols) */}
            <div className="md:col-span-7 glass-panel border-white/10 rounded-3xl p-8 flex flex-col justify-between min-h-[360px] relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full filter blur-3xl group-hover:bg-amber-500/20 transition-all duration-500" />
              <div className="space-y-4 max-w-md">
                <div className="bg-amber-500/10 text-amber-300 p-3 rounded-2xl w-fit border border-amber-500/20">
                  <BsCpu className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif-editorial italic">
                  Deep Generative AI Writer
                </h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  Provide simple work highlights, and watch our custom Gemini integration translate raw action items into metrics-focused achievements starting with strong action verbs.
                </p>
              </div>

              {/* Simulating input/output */}
              <div className="mt-8 bg-slate-900/90 border border-white/10 rounded-2xl p-4 font-mono text-xs text-left space-y-2 relative z-10">
                <div className="text-slate-500">{"// User Input"}</div>
                <div className="text-slate-200">"i lead the frontend team and made page loads fast"</div>
                <div className="text-slate-500 pt-2">{"// AI Optimized Achievement"}</div>
                <div className="text-amber-300 flex items-center gap-1">
                  <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                  "Spearheaded redesign of front-end architecture, enhancing page responsiveness by 40%."
                </div>
              </div>
            </div>

            {/* Box 2: ATS Score Meter (Small, 5cols) */}
            <div className="md:col-span-5 glass-panel border-white/10 rounded-3xl p-8 flex flex-col justify-between min-h-[360px] relative overflow-hidden group">
              <div className="space-y-4">
                <div className="bg-blue-500/10 text-blue-300 p-3 rounded-2xl w-fit border border-blue-500/20">
                  <BsGraphUp className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif-editorial italic">
                  ATS Scanner Optimization
                </h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  Our algorithm ensures keyword placement aligns precisely with Applicant Tracking Systems, maximizing recruiter response.
                </p>
              </div>

              {/* Score Meter Widget */}
              <div className="mt-8 bg-slate-900/50 rounded-2xl p-4 border border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">ATS Score Checker</p>
                  <p className="text-sm text-white font-semibold mt-1">Ready for screening</p>
                  <button 
                    onClick={runAtsCheck}
                    disabled={atsIsScoring}
                    className="mt-3 px-3 py-1.5 rounded-full text-[10px] uppercase font-extrabold tracking-wider bg-white/10 hover:bg-white/20 text-white transition-all"
                  >
                    {atsIsScoring ? 'Scanning...' : 'Test ATS Score'}
                  </button>
                </div>
                
                {/* Circular Score representation */}
                <div className="relative flex items-center justify-center w-20 h-20">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                    <circle cx="40" cy="40" r="32" stroke="#d4af37" strokeWidth="6" fill="transparent" 
                      strokeDasharray="201" strokeDashoffset={201 - (201 * atsScore) / 100}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <span className="absolute text-sm font-extrabold text-white">{atsScore}%</span>
                </div>
              </div>
            </div>

            {/* Box 3: Custom Print Engine (Small, 5cols) */}
            <div className="md:col-span-5 glass-panel border-white/10 rounded-3xl p-8 flex flex-col justify-between min-h-[360px] relative overflow-hidden group">
              <div className="space-y-4">
                <div className="bg-emerald-500/10 text-emerald-300 p-3 rounded-2xl w-fit border border-emerald-500/20">
                  <HiOutlineTemplate className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif-editorial italic">
                  Print-Perfect Layouts
                </h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  Say goodbye to messy PDF rendering. Our custom export layer formats font files, page boundaries, and structures exactly to margins.
                </p>
              </div>

              {/* Print layout buttons mock */}
              <div className="mt-8 flex gap-2">
                <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-left">
                  <div className="w-full h-2 bg-white/20 rounded mb-1.5" />
                  <div className="w-3/4 h-1.5 bg-white/10 rounded mb-1" />
                  <div className="w-1/2 h-1.5 bg-white/10 rounded" />
                  <p className="text-[9px] text-slate-500 mt-3 font-semibold uppercase">PDF Format</p>
                </div>
                <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-left relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/10 to-transparent pointer-events-none" />
                  <div className="w-full h-2 bg-white/20 rounded mb-1.5" />
                  <div className="w-3/4 h-1.5 bg-white/10 rounded mb-1" />
                  <div className="w-1/2 h-1.5 bg-white/10 rounded" />
                  <p className="text-[9px] text-amber-300 mt-3 font-semibold uppercase">DOCX Format</p>
                </div>
              </div>
            </div>

            {/* Box 4: Multi-section builder (Big, 7cols) */}
            <div className="md:col-span-7 glass-panel border-white/10 rounded-3xl p-8 flex flex-col justify-between min-h-[360px] relative overflow-hidden group">
              <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-blue-500/10 rounded-full filter blur-3xl" />
              <div className="space-y-4 max-w-md">
                <div className="bg-amber-500/10 text-amber-300 p-3 rounded-2xl w-fit border border-amber-500/20">
                  <HiOutlineDocumentText className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif-editorial italic">
                  Cover Letter Sync
                </h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  Build cohesive cover letters that automatically mirror your resume's design choices, structural headers, and professional vocabulary.
                </p>
              </div>

              {/* Visual mini-sync list */}
              <div className="mt-8 space-y-2 relative z-10 max-w-sm">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-white/5">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="text-xs text-white">Executive Serif Theme</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Synced</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-white/5">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="text-xs text-white">Gemini Pro-Grade Tone</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Synced</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Editorial Testimonials (No grid boxes, clean typography) */}
      <div className="py-32 bg-[#040711]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20 space-y-2">
            <h2 className="text-xs font-bold tracking-widest uppercase text-amber-300">Testimonials</h2>
            <p className="text-3xl font-extrabold text-white font-serif-editorial italic">
              "A breath of fresh air compared to typical AI formats"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-6 text-left border-l border-white/10 pl-8">
              <span className="text-6xl text-amber-300/30 font-serif block -mb-4">“</span>
              <p className="text-lg text-slate-300 font-light leading-relaxed">
                As a designer, I dreaded typical online builders that look like they were styled in 2005. This editor gave me beautiful print-grade layouts and custom serif choices that look custom-built by an agency developer. I landed my lead role in 3 weeks.
              </p>
              <div>
                <p className="font-bold text-white text-base">Sarah Jenkins</p>
                <p className="text-xs text-amber-400 font-mono">Senior UI/UX Architect</p>
              </div>
            </div>

            <div className="space-y-6 text-left border-l border-white/10 pl-8">
              <span className="text-6xl text-amber-300/30 font-serif block -mb-4">“</span>
              <p className="text-lg text-slate-300 font-light leading-relaxed">
                I was skeptical about AI writers because the content usually sounds overly promotional or robotic. This generator felt different. It asked for simple bullet points and returned metrics-driven phrases that sounded clean and authentic.
              </p>
              <div>
                <p className="font-bold text-white text-base">Marcus Thorne</p>
                <p className="text-xs text-amber-400 font-mono">Principal Developer at Stripe</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium CTA Section */}
      <div className="py-24 relative overflow-hidden bg-gradient-to-b from-[#040711] to-[#0a0d1a] border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center px-6 relative z-10 space-y-8">
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
            Stop sending resumes that <br />
            look like everyone else's.
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light text-base leading-relaxed">
            Gain access to our fully customizable workspace. Craft your cover letter, audit your keywords, and export your next career milestones today.
          </p>
          <div>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-amber-100 to-amber-300 hover:from-amber-200 hover:to-amber-400 shadow-xl shadow-amber-500/20 transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </div>

      {/* Clean Footer */}
      <footer className="bg-slate-950 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <span className="text-lg font-bold text-white">
              ResumeBuilder<span className="text-gold-gradient font-serif-editorial font-light italic">AI</span>
            </span>
            <p className="text-xs text-slate-500 mt-1">&copy; {new Date().getFullYear()} ResumeBuilder AI. Crafted for quality.</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><FaTwitter className="h-5 w-5" /></a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><FaGithub className="h-5 w-5" /></a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><FaLinkedin className="h-5 w-5" /></a>
          </div>
        </div>
      </footer>

    </div>
  );
}
