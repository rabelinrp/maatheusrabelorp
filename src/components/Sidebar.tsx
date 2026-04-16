import { motion } from "motion/react";
import { Home, Info, Video, Mail, Heart, ShieldCheck } from "lucide-react";

interface SidebarProps {
  isStaff: boolean;
  onStaffClick: () => void;
}

export default function Sidebar({ isStaff, onStaffClick }: SidebarProps) {
  const navItems = [
    { name: "Início", icon: Home, href: "#home" },
    { name: "Quem Sou Eu", icon: Info, href: "#about" },
    { name: "Destaques", icon: Video, href: "#highlights" },
    { name: "Apoiar", icon: Heart, href: "#support" },
    { name: "Contato", icon: Mail, href: "#hiring" },
  ];

  return (
    <aside className="h-screen w-[320px] bg-black/50 border-r border-white/5 p-10 flex flex-col items-center backdrop-blur-xl fixed left-0 top-0 z-50">
      <div className="relative group mb-8">
        <div className="absolute inset-0 bg-primary blur-[30px] opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
        <motion.img 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          src="https://media.discordapp.net/attachments/1195254428043849848/1494223882574368858/Preto_e_Roxo_Ilustracao_E-Sports_Gaming_Logotipo_1.png" 
          alt="Matheus Rabelo Logo" 
          className="w-40 h-40 rounded-full border-4 border-primary shadow-[0_0_30px_rgba(145,70,255,0.3)] object-cover bg-black relative z-10"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <h1 className="text-3xl font-heading font-black tracking-tighter mb-2 text-center italic">RABELINHO</h1>
      <p className="text-primary text-[10px] font-mono font-bold uppercase tracking-[0.3em] mb-8 text-center">Streamer / Creator</p>
      
      {/* Followers Breakdown */}
      <div className="w-full mb-8 space-y-2 bg-white/5 p-4 rounded-2xl border border-white/10">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-bold text-white/40">TikTok</span>
          <span className="text-xs font-black text-primary">28.9K</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-bold text-white/40">Instagram</span>
          <span className="text-xs font-black text-primary">1.702</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-bold text-white/40">Twitch</span>
          <span className="text-xs font-black text-primary">181</span>
        </div>
        <div className="pt-2 mt-2 border-t border-white/10 flex justify-between items-center">
          <span className="text-[10px] uppercase font-bold text-white">Total</span>
          <span className="text-xs font-black text-white">~30.8K</span>
        </div>
      </div>
      
      <nav className="w-full space-y-3 flex-1">
        {navItems.map((item, index) => (
          <motion.a
            key={item.name}
            href={item.href}
            initial={{ x: -20, opacity: 0, backgroundColor: "rgba(255, 255, 255, 0.05)", borderColor: "rgba(255, 255, 255, 0)" }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ x: 5, backgroundColor: "rgba(145, 70, 255, 0.1)", borderColor: "rgba(145, 70, 255, 0.4)" }}
            className="flex items-center gap-3 p-4 border rounded-xl text-sm font-medium transition-all"
          >
            <item.icon size={18} className="text-primary" />
            {item.name}
          </motion.a>
        ))}
      </nav>

      <div className="w-full pt-6 border-t border-white/5">
        <button
          onClick={onStaffClick}
          className={`w-full flex items-center justify-center gap-2 p-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
            isStaff 
              ? "bg-green-500/20 text-green-500 border border-green-500/30 hover:bg-green-500 hover:text-white" 
              : "bg-white/5 text-white/40 border border-transparent hover:bg-white/10 hover:text-white"
          }`}
        >
          <ShieldCheck size={16} />
          {isStaff ? "Painel Staff" : "Login Staff"}
        </button>
      </div>
    </aside>
  );
}
