/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopHeader from "./components/TopHeader";
import AboutMe from "./components/AboutMe";
import Socials from "./components/Socials";
import Highlights from "./components/Highlights";
import Support from "./components/Support";
import Hiring from "./components/Hiring";
import ChatWidget from "./components/ChatWidget";
import StaffLogin from "./components/StaffLogin";
import StaffDashboard from "./components/StaffDashboard";
import { useStaffStore } from "./lib/staffStore";

export default function App() {
  const { 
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
    sendGreeting
  } = useStaffStore();

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  const handleOpenStaff = () => {
    if (isStaff) {
      setIsDashboardOpen(true);
    } else {
      setIsLoginOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar isStaff={isStaff} onStaffClick={handleOpenStaff} />
      
      <div className="flex-1 ml-[320px] flex flex-col">
        <TopHeader />
        
        <main className="p-10 pt-5 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
          <div className="space-y-6">
            <AboutMe />
            <Socials />
          </div>
          
          <div className="space-y-6">
            <Highlights 
              isStaff={isStaff} 
              highlights={highlights}
              onAdd={addHighlight}
              onDelete={deleteHighlight}
            />
            <Support />
            <Hiring />
          </div>
        </main>
      </div>

      <ChatWidget 
        onAddProposal={addProposal} 
        onOpenStaff={handleOpenStaff}
        isStaff={isStaff}
        proposals={proposals}
      />

      <StaffLogin 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={login}
      />

      <StaffDashboard 
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        proposals={proposals}
        onDelete={deleteProposal}
        onRespond={markResponded}
        onReply={addReply}
        onSendGreeting={sendGreeting}
        onLogout={() => {
          logout();
          setIsDashboardOpen(false);
        }}
      />
    </div>
  );
}
