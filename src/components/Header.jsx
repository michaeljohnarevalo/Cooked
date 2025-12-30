import React from "react";
import { Music, Flame, Sparkles, Share2, Download, Copy, Check, Lock } from 'lucide-react';
export default function Header(){

return(
    <div className="text-center mb-8 md:mb-12">
      <div className="flex items-center justify-center gap-1 mb-4">
        <Flame className="w-10 h-10 md:w-12 md:h-12 text-neutral-400" />
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          COOKED
        </h1>
        <Flame className="w-10 h-10 md:w-12 md:h-12 text-neutral-400" />
      </div>
      <p className="text-neutral-400 text-base md:text-lg">
        Your music taste, brutally honest. 🔥
      </p>
    </div>
)

}

