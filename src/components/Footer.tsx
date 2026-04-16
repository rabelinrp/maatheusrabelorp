import { Instagram, Twitch, Video } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-black/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <img 
            src="https://media.discordapp.net/attachments/1195254428043849848/1494223882574368858/Preto_e_Roxo_Ilustracao_E-Sports_Gaming_Logotipo_1.png?ex=69e1d3ee&is=69e0826e&hm=a412c0c3fd5ee13fb3922492d15362dc1e986181590891966dca1c5aa592a024&=&format=webp&quality=lossless&width=648&height=648" 
            alt="Logo" 
            className="w-10 h-10 object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="font-bold tracking-tighter">MATHEUS RABELO</p>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">© 2024 Todos os direitos reservados</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://www.instagram.com/maatheusrabelo/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors">
            <Instagram size={20} />
          </a>
          <a href="https://www.twitch.tv/matheusrabelof" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors">
            <Twitch size={20} />
          </a>
          <a href="https://www.tiktok.com/@maatheusrabelo" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors">
            <Video size={20} />
          </a>
        </div>

        <div className="text-xs text-muted-foreground uppercase tracking-widest font-mono">
          Desenvolvido com ❤️ para a comunidade RP
        </div>
      </div>
    </footer>
  );
}
