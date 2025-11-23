"use client";

import React, { useState } from "react";
import Chatbot from "@/components/chatbox";

export default function ChatbotWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [open, setOpen] = useState(false);

  return (
    <div> 
      <Chatbot isOpen={open} onClose={() => setOpen(false)} onOpen={() => setOpen(true)} />
      {children}        
    </div>
  );
}