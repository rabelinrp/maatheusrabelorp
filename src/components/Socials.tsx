import { motion } from "motion/react";

const socialLinks = [
  { name: "Twitch", handle: "@matheusrabelof", color: "border-b-[#9146ff]", url: "https://www.twitch.tv/matheusrabelof" },
  { name: "TikTok", handle: "@maatheusrabelo", color: "border-b-[#ff0050]", url: "https://www.tiktok.com/@maatheusrabelo" },
  { name: "Instagram", handle: "@maatheusrabelo", color: "border-b-[#f09433]", url: "https://www.instagram.com/maatheusrabelo/" },
];

const LOGO_URL = "https://media.discordapp.net/attachments/1195254428043849848/1494223882574368858/Preto_e_Roxo_Ilustracao_E-Sports_Gaming_Logotipo_1.png?ex=69e1d3ee&is=69e0826e&hm=a412c0c3fd5ee13fb3922492d15362dc1e986181590891966dca1c5aa592a024&=&format=webp&quality=lossless&width=648&height=648";

export default function Socials() {
  return (
    <section className="bg-white/5 border border-primary/20 rounded-[24px] p-6 backdrop-blur-sm">
      <h2 className="text-lg font-bold mb-4 uppercase tracking-tight">Minhas Redes</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {socialLinks.map((social) => (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            className={`bg-[#1a1a1a] border border-white/10 rounded-2xl p-4 text-center flex flex-col items-center gap-2 transition-all ${social.color} border-b-4 relative overflow-hidden group`}
          >
            <img 
              src={LOGO_URL} 
              alt="Logo" 
              className="absolute -top-2 -right-2 w-8 h-8 opacity-10 group-hover:opacity-30 transition-opacity grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="" className="w-5 h-5 rounded-full" referrerPolicy="no-referrer" />
              <span className="font-bold text-sm">{social.name}</span>
            </div>
            <span className="text-[11px] opacity-60 font-mono">{social.handle}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
