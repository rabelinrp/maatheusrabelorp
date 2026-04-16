import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -z-10" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8"
      >
        <img 
          src="https://media.discordapp.net/attachments/1195254428043849848/1494210909525114921/image-Photoroom_1.png" 
          alt="Matheus Rabelo" 
          className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-[0_0_30px_rgba(147,51,234,0.5)]"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-5xl md:text-8xl font-black tracking-tighter mb-4 text-gradient"
      >
        MATHEUS RABELO
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-lg md:text-2xl text-muted-foreground max-w-2xl font-light tracking-wide uppercase"
      >
        Streamer <span className="text-primary mx-2">/</span> Criador de Conteúdo <span className="text-primary mx-2">/</span> RP FiveM
      </motion.p>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 flex gap-4"
      >
        <a 
          href="#live" 
          className="px-8 py-4 bg-primary text-white rounded-full font-bold uppercase tracking-widest hover:bg-primary/80 transition-all hover:scale-105 neon-border"
        >
          Ver Live Agora
        </a>
        <a 
          href="#hiring" 
          className="px-8 py-4 glass text-white rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all hover:scale-105"
        >
          Contratar
        </a>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
