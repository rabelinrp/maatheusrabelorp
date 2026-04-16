import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Lock, User, LogIn } from "lucide-react";
import { Input } from "./ui/input";

interface StaffLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: string, pass: string) => boolean;
}

export default function StaffLogin({ isOpen, onClose, onLogin }: StaffLoginProps) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (onLogin(user, pass)) {
      onClose();
      setUser("");
      setPass("");
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-md glass p-8 rounded-3xl border-primary/20 relative"
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-white/60 hover:text-white">
              <X size={24} />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lock className="text-primary" />
              </div>
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Acesso Staff</h2>
              <p className="text-muted-foreground text-sm uppercase tracking-widest mt-1">Área Restrita</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <User size={14} /> Usuário
                </label>
                <Input 
                  required 
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  placeholder="Seu login" 
                  className="bg-white/5 border-white/10" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Lock size={14} /> Senha
                </label>
                <Input 
                  required 
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="Sua senha" 
                  className="bg-white/5 border-white/10" 
                />
              </div>

              {error && (
                <p className="text-red-500 text-xs font-bold uppercase text-center">Credenciais Inválidas</p>
              )}

              <button 
                type="submit"
                className="w-full py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest hover:bg-primary/80 transition-colors flex items-center justify-center gap-2 mt-4"
              >
                <LogIn size={18} />
                Entrar no Painel
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
