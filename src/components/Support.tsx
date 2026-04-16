import { motion } from "motion/react";
import { Heart, CreditCard } from "lucide-react";

export default function Support() {
  return (
    <section id="support" className="bg-white/5 border border-primary/20 rounded-[24px] p-6 backdrop-blur-sm">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
          <Heart className="text-primary animate-pulse" />
        </div>
        
        <h2 className="text-xl font-bold uppercase tracking-tight">Apoie a Live</h2>
        <p className="text-sm text-white/60 leading-relaxed">
          Se você gosta do conteúdo e quer ajudar a manter as lives e o sonho vivo, considere fazer uma doação. Toda ajuda é bem-vinda!
        </p>

        <motion.a
          href="https://livepix.gg/rabelorp"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-3 w-full py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(145,70,255,0.3)]"
        >
          <CreditCard size={18} />
          Faça um Pix
        </motion.a>
        
        <p className="text-[10px] text-white/40 uppercase tracking-widest">
          Obrigado pelo apoio! ❤️
        </p>
      </div>
    </section>
  );
}
