import { useState, useEffect } from "react";

export interface Proposal {
  id: string;
  name: string;
  message: string;
  date: string;
  responded: boolean;
  replies?: { text: string; date: string; isStaff: boolean }[];
}

export interface Highlight {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration: string;
}

const DEFAULT_HIGHLIGHTS: Highlight[] = [
  { id: "1", title: "Melhor Fuga do RP", url: "https://twitch.tv/videos/1", thumbnail: "https://picsum.photos/seed/gtarp1/400/225", duration: "0:45" },
  { id: "2", title: "Resenha na Favela", url: "https://twitch.tv/videos/2", thumbnail: "https://picsum.photos/seed/gtarp2/400/225", duration: "1:20" },
  { id: "3", title: "Capoeira no Game", url: "https://twitch.tv/videos/3", thumbnail: "https://picsum.photos/seed/gtarp3/400/225", duration: "0:30" },
  { id: "4", title: "Momento Paulinho Loko", url: "https://twitch.tv/videos/4", thumbnail: "https://picsum.photos/seed/gtarp4/400/225", duration: "1:05" },
];

export const useStaffStore = () => {
  const [isStaff, setIsStaff] = useState(false);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [highlights, setHighlights] = useState<Highlight[]>([]);

  useEffect(() => {
    // Check login session
    const session = localStorage.getItem("rabelo_staff_session");
    if (session === "true") setIsStaff(true);

    // Load proposals
    const savedProposals = localStorage.getItem("rabelo_proposals");
    if (savedProposals) setProposals(JSON.parse(savedProposals));

    // Load highlights
    const savedHighlights = localStorage.getItem("rabelo_highlights");
    if (savedHighlights) {
      setHighlights(JSON.parse(savedHighlights));
    } else {
      setHighlights(DEFAULT_HIGHLIGHTS);
    }
  }, []);

  const login = (user: string, pass: string) => {
    if (user === "rabelo" && pass === "86500950") {
      setIsStaff(true);
      localStorage.setItem("rabelo_staff_session", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsStaff(false);
    localStorage.removeItem("rabelo_staff_session");
  };

  const addProposal = (name: string, message: string) => {
    const newProposal: Proposal = {
      id: Date.now().toString(),
      name,
      message,
      date: new Date().toLocaleString(),
      responded: false,
    };
    const updated = [newProposal, ...proposals];
    setProposals(updated);
    localStorage.setItem("rabelo_proposals", JSON.stringify(updated));
  };

  const deleteProposal = (id: string) => {
    const updated = proposals.filter((p) => p.id !== id);
    setProposals(updated);
    localStorage.setItem("rabelo_proposals", JSON.stringify(updated));
  };

  const markResponded = (id: string) => {
    const updated = proposals.map((p) => 
      p.id === id ? { ...p, responded: true } : p
    );
    setProposals(updated);
    localStorage.setItem("rabelo_proposals", JSON.stringify(updated));
  };

  const addHighlight = (title: string, url: string, thumbnail?: string, duration?: string) => {
    // Extract Twitch video ID
    let videoId = "";
    if (url.includes("twitch.tv/videos/")) {
      videoId = url.split("twitch.tv/videos/")[1].split("?")[0];
    } else if (url.includes("twitch.tv/")) {
      videoId = url.split("/").pop()?.split("?")[0] || "";
    }

    const newHighlight: Highlight = {
      id: Date.now().toString(),
      title,
      url: videoId ? `https://player.twitch.tv/?video=${videoId}&parent=${window.location.hostname}&parent=aistudio.google.com&parent=localhost&autoplay=false` : url,
      thumbnail: thumbnail || (videoId 
        ? `https://static-cdn.jtvnw.net/cf_vods/d2n9z9210tdasv/${videoId}/thumb/thumb0-400x225.jpg` 
        : `https://picsum.photos/seed/${Date.now()}/400/225`),
      duration: duration || "Vídeo",
    };
    const updated = [newHighlight, ...highlights];
    setHighlights(updated);
    localStorage.setItem("rabelo_highlights", JSON.stringify(updated));
  };

  const deleteHighlight = (id: string) => {
    const updated = highlights.filter((h) => h.id !== id);
    setHighlights(updated);
    localStorage.setItem("rabelo_highlights", JSON.stringify(updated));
  };

  const addReply = (id: string, text: string) => {
    const updated = proposals.map((p) => 
      p.id === id ? { 
        ...p, 
        replies: [...(p.replies || []), { text, date: new Date().toLocaleString(), isStaff: true }],
        responded: true 
      } : p
    );
    setProposals(updated);
    localStorage.setItem("rabelo_proposals", JSON.stringify(updated));
  };

  const sendGreeting = (id: string) => {
    const greeting = "Olá! @ Somos a equipe de gerenciamento e assessoria do Matheus Rabelo. Iremos analisar a sua proposta com atenção.";
    addReply(id, greeting);
  };

  return {
    isStaff,
    proposals,
    highlights,
    login,
    logout,
    addProposal,
    deleteProposal,
    markResponded,
    addHighlight,
    deleteHighlight,
    addReply,
    sendGreeting,
  };
};
