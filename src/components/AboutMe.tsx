import { motion } from "motion/react";

export default function AboutMe() {
  return (
    <section id="about" className="bg-surface border border-primary/20 rounded-[24px] p-8 backdrop-blur-sm overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] group-hover:bg-primary/10 transition-colors"></div>
      <div className="flex flex-col md:flex-row gap-10 items-center">
        <div className="flex-1 space-y-6">
          <div className="relative inline-block">
            <span className="absolute -top-4 -left-4 font-mono text-primary text-[10px] uppercase font-bold bg-primary/10 px-2 py-1 border border-primary/20">Identity Check</span>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter uppercase leading-[0.85] italic">
              QUEM É MATHEUS <br /> <span className="text-primary neon-purple">RABELO</span>, <br /> NÃO CONHEÇO?
            </h2>
          </div>
          
          <div className="space-y-4 text-white/80 leading-relaxed text-lg">
            <p>
              Eu sou <span className="text-white font-bold">Matheus Rabelo</span>, de Fortaleza, Ceará, do Pirambu, uma das maiores favelas do Brasil.
            </p>
            <p>
              Vim de onde muita gente não acredita que pode sair coisa boa, mas eu tô aqui pra mostrar o contrário.
            </p>
            <p>
              A favela não é só o que a mídia mostra. Aqui também tem talento, tem sonho, tem atleta, tem criador.
            </p>
            <p>
              Hoje eu uso a internet, o FiveM e a criação de conteúdo pra mostrar minha realidade e conquistar meu espaço.
            </p>
            <p>
              Isso aqui não é só jogo. É oportunidade. É visão. É mudança de vida.
            </p>
            <p>
              Também sou maior fã do <span className="text-white font-bold">Paulinho o Loko</span>, que me inspira e me traz alegria todos os dias.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-white/5 px-6 py-4 rounded-2xl border border-white/10">
                <p className="text-2xl font-black text-primary">2+</p>
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Anos de Roleplay</p>
              </div>
              <div className="bg-white/5 px-6 py-4 rounded-2xl border border-white/10">
                <p className="text-2xl font-black text-primary">Sempre</p>
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Lives todos os dias</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full md:w-[300px] aspect-square rounded-3xl overflow-hidden border-2 border-primary/30 shadow-[0_0_30px_rgba(145,70,255,0.2)]"
        >
          <img 
            src="https://media.discordapp.net/attachments/1195254428043849848/1494223882574368858/Preto_e_Roxo_Ilustracao_E-Sports_Gaming_Logotipo_1.png?ex=69e1d3ee&is=69e0826e&hm=a412c0c3fd5ee13fb3922492d15362dc1e986181590891966dca1c5aa592a024&=&format=webp&quality=lossless&width=648&height=648" 
            alt="Matheus Rabelo Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
}
