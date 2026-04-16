import { Users } from "lucide-react";

export default function TopHeader() {
  return (
    <header className="h-20 border-b border-primary/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 bg-background/80 backdrop-blur-md z-30">
      <div className="flex items-center gap-4">
        {/* Logo for Mobile/Tablet */}
        <img src="https://media.discordapp.net/attachments/1195254428043849848/1494223882574368858/Preto_e_Roxo_Ilustracao_E-Sports_Gaming_Logotipo_1.png" 
             alt="Logo" className="w-10 h-10 rounded-full border border-primary lg:hidden object-cover shadow-[0_0_15px_rgba(145,70,255,0.3)]" referrerPolicy="no-referrer" />
        
        <div className="flex items-center gap-2 bg-red-500/10 px-3 py-1.5 rounded-full border border-red-500/20">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(255,0,0,0.5)]" />
          <span className="text-[10px] font-black uppercase tracking-widest text-red-500">Offline</span>
        </div>
        <div className="hidden sm:block h-4 w-[1px] bg-white/10" />
        <p className="hidden sm:block text-xs font-bold text-white/40 uppercase tracking-[0.2em]">Última live: Ontem às 20:00</p>
      </div>
      
      <div className="flex items-center gap-4 lg:gap-6">
        <div className="hidden md:flex items-center gap-2 group relative cursor-help">
          <Users size={16} className="text-primary" />
          <span className="text-xs font-black tracking-tight">~30.8K Seguidores</span>
          {/* Tooltip with breakdown */}
          <div className="absolute top-full right-0 mt-3 w-48 bg-black/90 border border-primary/20 rounded-2xl p-4 opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 backdrop-blur-xl shadow-2xl">
            <p className="text-[10px] uppercase font-mono font-bold text-primary mb-3 border-b border-primary/20 pb-2">Reach Data</p>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] items-center">
                <span className="text-white/60 font-medium">TikTok:</span>
                <span className="text-white font-black">28.9K</span>
              </div>
              <div className="flex justify-between text-[10px] items-center">
                <span className="text-white/60 font-medium">Instagram:</span>
                <span className="text-white font-black">1.702</span>
              </div>
              <div className="flex justify-between text-[10px] items-center">
                <span className="text-white/60 font-medium">Twitch:</span>
                <span className="text-white font-black">181</span>
              </div>
            </div>
          </div>
        </div>
        <a href="https://twitch.tv/matheusrabelof" target="_blank" rel="noreferrer" className="bg-primary hover:opacity-80 text-white px-4 lg:px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(145,70,255,0.3)]">
          Assistir Agora
        </a>
      </div>
    </header>
  );
}
