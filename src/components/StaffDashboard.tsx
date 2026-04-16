import { useState } from "react";
import { motion } from "motion/react";
import { X, CheckCircle, Trash2, MessageSquare, Clock, Send, Handshake } from "lucide-react";
import { Proposal } from "../lib/staffStore";

interface StaffDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  proposals: Proposal[];
  onDelete: (id: string) => void;
  onRespond: (id: string) => void;
  onReply: (id: string, text: string) => void;
  onSendGreeting: (id: string) => void;
  onLogout: () => void;
}

export default function StaffDashboard({ 
  isOpen, 
  onClose, 
  proposals, 
  onDelete, 
  onRespond,
  onReply,
  onSendGreeting,
  onLogout 
}: StaffDashboardProps) {
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const handleReply = (id: string) => {
    if (replyText[id]?.trim()) {
      onReply(id, replyText[id]);
      setReplyText({ ...replyText, [id]: "" });
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl h-[80vh] glass rounded-3xl border-primary/20 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-8 border-b border-white/10 flex items-center justify-between bg-primary/10">
          <div>
            <h2 className="text-2xl font-black tracking-tighter uppercase">Painel de Propostas</h2>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Gerencie convites e contatos</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onLogout}
              className="px-4 py-2 bg-red-500/20 text-red-500 rounded-lg text-xs font-bold uppercase hover:bg-red-500 hover:text-white transition-all"
            >
              Sair
            </button>
            <button onClick={onClose} className="text-white/60 hover:text-white">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-4">
          {proposals.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
              <MessageSquare size={48} className="mb-4" />
              <p className="uppercase font-bold tracking-widest">Nenhuma proposta recebida</p>
            </div>
          ) : (
            proposals.map((proposal) => (
              <div 
                key={proposal.id} 
                className={`p-6 rounded-2xl border transition-all ${
                  proposal.responded ? "bg-white/5 border-white/5 opacity-60" : "bg-primary/5 border-primary/20"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{proposal.name}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase font-bold mt-1">
                      <Clock size={12} /> {proposal.date}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => onSendGreeting(proposal.id)}
                      className="flex items-center gap-2 px-3 py-2 bg-primary/20 text-primary rounded-lg text-[10px] font-bold uppercase hover:bg-primary hover:text-white transition-all"
                    >
                      <Handshake size={14} />
                      Enviar Saudações
                    </button>
                    {!proposal.responded && (
                      <button 
                        onClick={() => onRespond(proposal.id)}
                        className="p-2 bg-green-500/20 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-all"
                        title="Marcar como Respondido"
                      >
                        <CheckCircle size={18} />
                      </button>
                    )}
                    <button 
                      onClick={() => onDelete(proposal.id)}
                      className="p-2 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <p className="text-sm text-white/80 leading-relaxed bg-black/20 p-4 rounded-xl border border-white/5">
                    {proposal.message}
                  </p>

                  {/* Replies */}
                  {proposal.replies && proposal.replies.length > 0 && (
                    <div className="space-y-2 pl-4 border-l-2 border-primary/30">
                      {proposal.replies.map((reply, idx) => (
                        <div key={idx} className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                          <p className="text-xs text-white/70">{reply.text}</p>
                          <span className="text-[9px] text-muted-foreground uppercase mt-1 block">{reply.date}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Input */}
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Escreva uma resposta..."
                      value={replyText[proposal.id] || ""}
                      onChange={(e) => setReplyText({ ...replyText, [proposal.id]: e.target.value })}
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs focus:border-primary outline-none"
                    />
                    <button 
                      onClick={() => handleReply(proposal.id)}
                      className="p-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
