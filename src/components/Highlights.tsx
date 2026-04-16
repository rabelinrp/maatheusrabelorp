import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, PlayCircle, Trash2, Plus, Link as LinkIcon, X, Upload } from "lucide-react";
import { Highlight } from "../lib/staffStore";
import { Input } from "./ui/input";

interface HighlightsProps {
  isStaff: boolean;
  highlights: Highlight[];
  onAdd: (title: string, url: string, thumbnail?: string, duration?: string) => void;
  onDelete: (id: string) => void;
}

export default function Highlights({ isStaff, highlights, onAdd, onDelete }: HighlightsProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [activeVideo, setActiveVideo] = useState<Highlight | null>(null);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (uploadFile) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        onAdd(newTitle || uploadFile.name, dataUrl, "", "Local");
        setNewTitle("");
        setUploadFile(null);
        setShowAdd(false);
      };
      reader.readAsDataURL(uploadFile);
    } else if (newTitle && newUrl) {
      onAdd(newTitle, newUrl);
      setNewTitle("");
      setNewUrl("");
      setShowAdd(false);
    }
  };

  return (
    <section id="highlights" className="bg-white/5 border border-primary/20 rounded-[24px] p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2 uppercase tracking-tight">
          <PlayCircle className="text-primary" />
          Galeria de Destaques
        </h2>
        {isStaff && (
          <button 
            onClick={() => setShowAdd(!showAdd)}
            className="p-2 bg-primary/20 text-primary rounded-lg hover:bg-primary hover:text-white transition-all"
          >
            <Plus size={20} />
          </button>
        )}
      </div>

      {showAdd && (
        <motion.form 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleAdd}
          className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-xl space-y-3"
        >
          <Input 
            placeholder="Título do Clipe" 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="bg-white/5 border-white/10 text-xs"
          />
          
          <div className="space-y-2">
            <p className="text-[10px] uppercase font-bold text-white/40">Opção 1: Link da Twitch</p>
            <Input 
              placeholder="Link da Twitch (Ex: https://www.twitch.tv/videos/12345)" 
              value={newUrl}
              onChange={(e) => {
                setNewUrl(e.target.value);
                if (e.target.value) setUploadFile(null);
              }}
              className="bg-white/5 border-white/10 text-xs"
            />
          </div>

          <div className="space-y-2">
            <p className="text-[10px] uppercase font-bold text-white/40">Opção 2: Upload do Computador</p>
            <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:bg-white/5 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-6 h-6 text-white/40 mb-2" />
                <p className="text-[10px] text-white/40 uppercase font-bold">
                  {uploadFile ? uploadFile.name : "Clique para selecionar vídeo"}
                </p>
              </div>
              <input 
                type="file" 
                className="hidden" 
                accept="video/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setUploadFile(file);
                    setNewUrl("");
                  }
                }}
              />
            </label>
          </div>

          <button 
            type="submit"
            className="w-full py-2 bg-primary text-white rounded-lg text-xs font-bold uppercase tracking-widest"
          >
            Adicionar Clipe
          </button>
        </motion.form>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {highlights.map((clip) => (
          <motion.div
            key={clip.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => setActiveVideo(clip)}
            className="group relative aspect-video rounded-xl overflow-hidden border border-white/10 cursor-pointer"
          >
            {clip.url.startsWith("data:video") ? (
              <video 
                src={clip.url} 
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
              />
            ) : (
              <img 
                src={clip.thumbnail} 
                alt={clip.title} 
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${clip.id}/400/225`;
                }}
              />
            )}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <Play fill="white" size={20} className="text-white ml-1" />
              </div>
            </div>

            {isStaff && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(clip.id);
                }}
                className="absolute top-2 right-2 p-2 bg-red-500 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 z-10"
              >
                <Trash2 size={14} />
              </button>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-xs font-bold text-white uppercase truncate">{clip.title}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-white/60 font-mono">{clip.duration}</span>
                <LinkIcon size={10} className="text-white/40" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden relative shadow-2xl border border-white/10"
            >
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-primary transition-colors z-20"
              >
                <X size={24} />
              </button>
              
              {activeVideo.url.includes("twitch.tv") ? (
                <iframe
                  src={activeVideo.url}
                  className="w-full h-full"
                  allowFullScreen
                />
              ) : activeVideo.url.startsWith("data:video") ? (
                <video 
                  src={activeVideo.url} 
                  className="w-full h-full" 
                  controls 
                  autoPlay
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/40">
                  <p className="uppercase font-bold tracking-widest">Link de vídeo inválido ou não suportado</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      <button className="w-full mt-6 py-3 border border-primary/30 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-primary/10 transition-colors">
        Ver todos os clipes
      </button>
    </section>
  );
}
