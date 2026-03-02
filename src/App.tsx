import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { 
  Cpu, 
  Globe, 
  Zap, 
  ShieldCheck, 
  Activity, 
  Layers, 
  Bot, 
  Code, 
  Eye, 
  Mic, 
  BrainCircuit,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { Section, DataLabel, TechCard } from "./components/UI";
import { 
  AnimatedHeading, 
} from "./components/AnimeDecorations";
import TrailingCursor from "./components/TrailingCursor";
import { useRef, useEffect } from "react";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll();
  
  // Smooth out the scroll progress with a spring for 60fps feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const opacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let frameId: number;
    
    // Using requestAnimationFrame for high-performance updates
    const updateVideoTime = () => {
      const progress = smoothProgress.get();
      if (video.readyState >= 2 && video.duration && !isNaN(video.duration)) {
        // Calculate target time
        const targetTime = progress * video.duration;
        // Only update if there's a meaningful change to avoid jitter
        if (Math.abs(video.currentTime - targetTime) > 0.01) {
          video.currentTime = targetTime;
        }
      }
      frameId = requestAnimationFrame(updateVideoTime);
    };

    frameId = requestAnimationFrame(updateVideoTime);
    
    return () => cancelAnimationFrame(frameId);
  }, [smoothProgress]);

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-accent selection:text-black overflow-x-hidden">
      <TrailingCursor />
      {/* Base Background Color */}
      <div className="fixed inset-0 bg-bg z-[-20]" />

      {/* Background Video */}
      <div className="fixed inset-0 z-[-10] overflow-hidden pointer-events-none will-change-transform">
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-100 brightness-110"
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={() => {
            if (videoRef.current) {
              videoRef.current.pause();
              videoRef.current.currentTime = smoothProgress.get() * videoRef.current.duration;
            }
          }}
        >
          <source src="https://res.cloudinary.com/dwxclg89e/video/upload/v1772465049/Video_Object_Remover-1771401452000_online-video-cutter.com_3_zj39bb.mp4" type="video/mp4" />
        </video>
        {/* Lighter overlay for more brightness */}
        <div className="absolute inset-0 bg-bg/20 backdrop-blur-[0.5px]" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10">
        {/* Background Elements */}
        <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none z-[-5]" />
        <div className="fixed inset-0 bg-gradient-to-b from-transparent via-bg/30 to-bg pointer-events-none z-[-5]" />
        
        {/* Removed extra animations for speed */}
      
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-white/5">
        <motion.div 
          className="h-full bg-accent shadow-[0_0_10px_rgba(0,255,157,0.5)]" 
          style={{ scaleX: scrollYProgress, transformOrigin: "0%" }} 
        />
      </div>

      {/* Navigation Rail */}
      <nav className="fixed left-4 top-1/2 -translate-y-1/2 h-[70vh] w-16 glass-panel hidden lg:flex flex-col items-center py-12 z-40">
        <div className="w-8 h-8 bg-accent rounded-sm mb-12 flex items-center justify-center">
          <div className="w-4 h-4 bg-black rounded-full animate-pulse" />
        </div>
        <div className="flex-1 flex flex-col gap-12 justify-center">
          {['01', '02', '03', '04', '05', '06'].map(num => (
            <a key={num} href={`#section-${num}`} className="group relative">
              <span className="font-mono text-[10px] opacity-30 group-hover:opacity-100 transition-opacity">{num}</span>
              <div className="absolute left-12 top-1/2 -translate-y-1/2 w-24 h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </a>
          ))}
        </div>
        <div className="rotate-90 origin-center whitespace-nowrap mb-8">
          <DataLabel>Intelligence Horizon</DataLabel>
        </div>
      </nav>

      <main className="lg:pl-24 pr-6 md:pr-12">
        {/* HERO SECTION */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 relative overflow-hidden">
          <div className="scanline absolute top-0 left-0" />
          
          <motion.div 
            style={{ opacity }}
            className="max-w-5xl relative z-10"
          >
            <DataLabel className="text-accent mb-6 block">System Initialization: Complete</DataLabel>
            
            <AnimatedHeading text="ARTIFICIAL INTELLIGENCE" />
            
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl font-light leading-relaxed mb-12">
              From Logic to Autonomous Intelligence. A self-evolving computational force transforming the human interaction paradigm.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-4 px-6 py-4 border border-white/10 rounded-full font-mono text-xs uppercase tracking-widest glass-panel">
                <span className="w-2 h-2 bg-accent rounded-full animate-ping" />
                Live Network Active
              </div>
            </div>
          </motion.div>
          
          <div className="absolute bottom-12 left-6 md:left-12 flex flex-col gap-2">
            <DataLabel>Core Exploration Nodes</DataLabel>
            <div className="flex gap-4 text-xs opacity-40">
              <span>• Evolution</span>
              <span>• Systems</span>
              <span>• Benchmarking</span>
              <span>• Future</span>
            </div>
          </div>
        </section>

        {/* 01: EVOLUTION */}
        <Section id="section-01" subtitle="01 / Timeline" title="Evolution of AI">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              { year: "1950s–1980s", title: "Symbolic AI", desc: "Rule-based reasoning systems focused on logic and expert systems.", icon: Code },
              { year: "1990s–2010s", title: "Machine Learning", desc: "Statistical learning from structured datasets using SVMs and Neural Networks.", icon: Layers },
              { year: "2012–Present", title: "Deep Learning", desc: "Multi-layer neural architectures enabling breakthroughs in vision and NLP.", icon: BrainCircuit },
              { year: "2022–Present", title: "Generative AI", desc: "Foundation models capable of generating text, images, and multimodal intelligence.", icon: Zap },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative p-8 glass-panel group"
              >
                <div className="absolute -top-3 left-8 px-3 py-1 bg-accent text-black font-mono text-[10px] font-bold rounded shadow-lg">
                  {item.year}
                </div>
                <item.icon className="w-10 h-10 text-accent/50 mb-6 group-hover:text-accent transition-colors" />
                <h3 className="text-xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 p-8 glass-panel flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-lg font-display italic text-white/90">"AI has transitioned from programmed intelligence to learned intelligence."</p>
            <div className="h-px flex-1 bg-accent/20 hidden md:block" />
            <DataLabel className="text-accent">Paradigm Shift Complete</DataLabel>
          </div>
        </Section>

        {/* 02: PRESENT LANDSCAPE */}
        <Section id="section-02" subtitle="02 / Landscape" title="Present AI Systems">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="md:col-span-2">
              <TechCard 
                title="Large Language Models (LLMs)" 
                description="Modern AI systems built on large-scale foundation models trained on massive datasets. Capable of human-level conversational reasoning and complex problem solving."
                icon={Globe}
                tags={["NLP", "Transformer", "Reasoning"]}
              />
            </div>
            <TechCard 
              title="Computer Vision" 
              description="Advanced multi-modal understanding of visual data, from object detection to video synthesis."
              icon={Eye}
              tags={["Vision", "CNN"]}
            />
            <TechCard 
              title="Speech & Multimodal" 
              description="Unified understanding across text, image, video, sound, and sensor data."
              icon={Mic}
              tags={["Audio", "Fusion"]}
            />
            <div className="md:col-span-2">
              <TechCard 
                title="Autonomous Agents" 
                description="Self-directed systems capable of planning, reasoning, and executing multi-step tasks autonomously. Augmenting human capability rather than replacing it."
                icon={Bot}
                tags={["Agents", "Autonomy", "Planning"]}
              />
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Conversational Reasoning', 'Code Generation', 'Image Synthesis', 'Scientific Research', 'Decision Support'].map((cap, i) => (
              <div key={i} className="p-4 glass-panel text-center">
                <DataLabel className="block mb-2 text-accent/70">Capability {i+1}</DataLabel>
                <span className="text-xs font-bold text-white/90">{cap}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* 03: EVALUATION */}
        <Section id="section-03" subtitle="03 / Benchmarking" title="Evaluation of AI Systems">
          <div className="overflow-x-auto mt-12">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-left">
                  <th className="pb-4"><DataLabel>Dimension</DataLabel></th>
                  <th className="pb-4"><DataLabel>Metrics / Approach</DataLabel></th>
                  <th className="pb-4"><DataLabel>Objective</DataLabel></th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { dim: "Performance", metrics: "Accuracy, F1, BLEU, Perplexity", objective: "Measure raw output quality" },
                  { dim: "Robustness", metrics: "Adversarial, Out-of-distribution", objective: "Ensure reliability under stress" },
                  { dim: "Bias & Fairness", metrics: "Demographic Parity, Ethical Risk", objective: "Mitigate algorithmic prejudice" },
                  { dim: "Alignment", metrics: "RLHF, Value Integration", objective: "Synchronize with human values" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 group hover:bg-white/[0.02] transition-colors">
                    <td className="py-6 font-display font-bold text-accent">{row.dim}</td>
                    <td className="py-6 text-white/70 font-mono text-xs">{row.metrics}</td>
                    <td className="py-6 text-white/50 italic">{row.objective}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-12 p-8 glass-panel rounded-2xl border-l-4 border-accent">
            <h4 className="text-xl font-display font-bold mb-2">Trustworthy Systems</h4>
            <p className="text-white/60 text-sm">Evaluation transforms AI from experimental models into trustworthy systems that can be deployed in critical infrastructure.</p>
          </div>
        </Section>

        {/* 04: FUTURE */}
        <Section id="section-04" subtitle="04 / Frontier" title="The Future of AI" className="bg-accent/[0.02]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            <div className="space-y-12">
              {[
                { title: "Agentic AI", desc: "Self-directed systems capable of planning and executing tasks autonomously." },
                { title: "AGI", desc: "Systems that generalize knowledge across domains similar to human cognition." },
                { title: "Neuro-Symbolic", desc: "Combining deep learning with logical reasoning for robust intelligence." },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="flex gap-6 group"
                >
                  <div className="text-accent font-mono text-xl opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                  <div>
                    <h3 className="text-2xl font-display font-bold mb-2">{item.title}</h3>
                    <p className="text-white/50 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="relative">
              <div className="aspect-square glass-panel rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-accent/5 animate-pulse" />
                <div className="w-3/4 h-3/4 border border-accent/20 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="w-1/2 h-1/2 border border-accent/40 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <BrainCircuit className="w-24 h-24 text-accent glow-text" />
              </div>
              <div className="absolute -bottom-6 -right-6 p-6 glass-panel rounded-2xl max-w-[200px]">
                <DataLabel className="text-accent block mb-2">Status</DataLabel>
                <p className="text-xs font-mono">Self-improving loops active. Intelligence scaling...</p>
              </div>
            </div>
          </div>
        </Section>

        {/* 05: AUTOMATION */}
        <Section id="section-05" subtitle="05 / Execution" title="Intelligent Automation">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { title: "Process Automation", type: "Reactive", desc: "Task repetition using rule-based workflow systems." },
              { title: "Cognitive Automation", type: "Predictive", desc: "AI-powered document processing and classification." },
              { title: "Agent-Based Automation", type: "Proactive", desc: "Decision-making agents capable of optimization." },
            ].map((item, i) => (
              <div key={i} className="p-8 glass-panel relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4">
                  <span className={`text-[10px] font-mono px-2 py-1 rounded shadow-sm ${item.type === 'Proactive' ? 'bg-accent text-black' : 'bg-white/20 text-white'}`}>
                    {item.type}
                  </span>
                </div>
                <h3 className="text-xl font-display font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-white/70 text-sm mb-8">{item.desc}</p>
                <div className="flex items-center gap-2 text-accent text-xs font-mono group-hover:gap-4 transition-all cursor-pointer">
                  View Integration <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {['AI APIs', 'Cloud Infra', 'Event-Driven', 'Real-time Analytics'].map((tech, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1 h-1 bg-accent rounded-full" />
                <span className="text-xs font-mono opacity-60 uppercase tracking-widest">{tech}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* 06: SOCIETY & FOOTER */}
        <Section id="section-06" subtitle="06 / Impact" title="AI + Society">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
            {['Healthcare', 'Climate', 'Smart Cities', 'Finance', 'Creative', 'Space'].map((field, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                className="p-6 glass-panel text-center cursor-default"
              >
                <span className="text-sm font-display font-bold text-white/90">{field}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="max-w-xl">
              <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8">
                THE INTELLIGENCE <br />
                <span className="text-accent">HORIZON</span>
              </h2>
              <p className="text-white/40 leading-relaxed">
                We are entering a phase where machines reason, systems collaborate, and agents execute. Intelligence is no longer just a tool—it is infrastructure.
              </p>
            </div>
            <div className="flex flex-col items-end gap-4">
              <DataLabel>Terminal Access v1.0.4</DataLabel>
              <div className="flex gap-6 text-white/30 text-xs font-mono">
                <a href="#" className="hover:text-accent transition-colors">Privacy</a>
                <a href="#" className="hover:text-accent transition-colors">Security</a>
                <a href="#" className="hover:text-accent transition-colors">Ethics</a>
              </div>
              <p className="text-[10px] opacity-20 font-mono">© 2026 INTELLIGENCE HORIZON. ALL RIGHTS RESERVED.</p>
            </div>
          </div>
        </Section>
      </main>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed bottom-8 right-8 z-50 hidden md:block"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-accent"
              animate={{ 
                height: ["0%", "100%", "0%"],
                top: ["0%", "0%", "100%"]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest rotate-90 origin-center translate-y-4">Scroll</span>
        </div>
      </motion.div>
      </div>
    </div>
  );
}
