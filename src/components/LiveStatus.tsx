import { motion } from "motion/react";
import { Play } from "lucide-react";

export default function LiveStatus() {
  return (
    <section className="bg-white/5 border border-primary/20 rounded-[24px] p-6 backdrop-blur-sm">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2 uppercase tracking-tight">
        Live Stream Preview 
        <span className="bg-[#4cd137] text-black px-2 py-0.5 rounded text-[10px] font-black ml-2">LIVE</span>
      </h2>
      
      <div className="w-full aspect-video bg-black rounded-2xl flex items-center justify-center relative overflow-hidden group border border-white/10">
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" 
          alt="Live Preview" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <motion.div 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-primary rounded-full flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(145,70,255,0.3)] relative z-10"
        >
          <Play fill="white" className="text-white ml-1" />
        </motion.div>
      </div>
      
      <div className="mt-4 text-sm leading-relaxed text-white/70">
        Atualmente jogando <strong className="text-white">Grand Theft Auto V</strong>. Vem acompanhar a rotina no RP!
      </div>
    </section>
  );
}
