import { motion } from "motion/react";

export default function Hiring() {
  return (
    <section className="bg-white/5 border border-primary/20 rounded-[24px] p-6 backdrop-blur-sm h-full flex flex-col gap-4">
      <h2 className="text-lg font-bold mb-2 uppercase tracking-tight">Contratação / RP</h2>
      
      <p className="text-sm text-white/70 leading-relaxed">
        Para convites de roleplay, inauguração de cidades, eventos ou presença em servidores FiveM.
      </p>
      
      <div className="bg-primary/10 border border-dashed border-primary p-5 rounded-2xl font-mono text-sm text-primary break-all text-center">
        maatheusrabelocontato@gmail.com
      </div>
      
      <div className="mt-auto pt-5 border-t border-primary/20">
        <p className="text-[13px] font-bold uppercase tracking-widest mb-4">Status Servidor:</p>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="opacity-70">Disponibilidade para RP</span>
            <span className="text-[#4cd137] font-black">DISPONÍVEL</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="opacity-70">Eventos / Marcas</span>
            <span className="text-[#4cd137] font-black">DISPONÍVEL</span>
          </div>
        </div>
      </div>
      
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-xs mt-6 shadow-[0_0_20px_rgba(145,70,255,0.3)]"
      >
        Falar com Assessoria
      </motion.button>
    </section>
  );
}
