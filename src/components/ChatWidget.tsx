import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, ShieldCheck } from "lucide-react";
import { Proposal } from "../lib/staffStore";

interface ChatWidgetProps {
  onAddProposal: (name: string, message: string) => void;
  onOpenStaff: () => void;
  isStaff: boolean;
  proposals: Proposal[];
}

export default function ChatWidget({ onAddProposal, onOpenStaff, isStaff, proposals }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Find the last proposal from this user (simulated by name)
  const userProposals = proposals.filter(p => p.name === name || (sent && p.name === name));
  const lastProposal = userProposals[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAddProposal(name, message);
    setSent(true);
    // We don't clear name immediately so we can show replies
    setMessage("");
    setTimeout(() => {
      // setSent(false); // Keep sent state to show conversation
    }, 3000);
  };

  return (
    <div className="fixed bottom-[30px] right-[30px] z-[100] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-[320px] bg-[#1a1525] border border-primary/20 rounded-[20px] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col max-h-[500px]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm uppercase tracking-widest">Chat de Contato</h3>
              <button type="button" onClick={onOpenStaff} className="flex items-center gap-1 text-[10px] font-bold uppercase text-white/20 hover:text-primary transition-colors">
                <ShieldCheck size={12} />
                Staff
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
              {sent && lastProposal ? (
                <>
                  <div className="bg-primary/10 p-3 rounded-2xl rounded-tr-none self-end ml-8 border border-primary/20">
                    <p className="text-xs text-white/90">{lastProposal.message}</p>
                    <span className="text-[9px] opacity-40 mt-1 block uppercase">Você • {lastProposal.date}</span>
                  </div>
                  
                  {lastProposal.replies?.map((reply, idx) => (
                    <div key={idx} className="bg-white/5 p-3 rounded-2xl rounded-tl-none mr-8 border border-white/10">
                      <p className="text-xs text-primary font-bold mb-1 uppercase tracking-tighter text-[10px]">Equipe Rabelo</p>
                      <p className="text-xs text-white/80">{reply.text}</p>
                      <span className="text-[9px] opacity-40 mt-1 block uppercase">{reply.date}</span>
                    </div>
                  ))}

                  {!lastProposal.replies && (
                    <div className="text-center py-4 opacity-40 italic text-[10px]">
                      Aguardando resposta da equipe...
                    </div>
                  )}
                </>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu Nome" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs focus:border-primary outline-none transition-colors"
                  />
                  <textarea 
                    required 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Sua Proposta" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs min-h-[100px] focus:border-primary outline-none transition-colors"
                  />
                  <button 
                    type="submit"
                    className="w-full py-3 bg-primary text-white rounded-lg font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Send size={14} />
                    Enviar Proposta
                  </button>
                </form>
              )}
            </div>

            {sent && (
              <button 
                onClick={() => { setSent(false); setName(""); }}
                className="text-[10px] uppercase font-bold text-white/20 hover:text-white transition-colors text-center"
              >
                Enviar outra mensagem
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        {isStaff && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={onOpenStaff}
            className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all"
            title="Painel Staff"
          >
            <ShieldCheck size={20} />
          </motion.button>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="bg-primary text-white px-6 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(145,70,255,0.3)] flex items-center gap-2.5 text-sm uppercase tracking-tight"
        >
          {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
          Contratar / Chamar para RP
        </motion.button>
      </div>
    </div>
  );
}
