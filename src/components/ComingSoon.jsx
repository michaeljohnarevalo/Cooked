import React from "react";
import { Lock } from 'lucide-react';
export default function ComingSoon(){
    return(
        <div className="mb-6 bg-neutral-900 rounded-xl p-5 border border-neutral-800">
            <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-neutral-400 flex-shrink-0"/>
                <p className="text-m text-neutral-300 text-white">
                    More Features to come!
                </p>
            </div>
        </div>
    )
}