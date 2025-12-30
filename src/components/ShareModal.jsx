import React from "react";
import { Lock,Copy,Check, Download } from "lucide-react";

export default function ShareModal({isOpen, onClose, onShare, copied}){
if (!isOpen) return null;

    return(
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 max-w-md w-full">
                <h3 className="text-2xl font-bold mb-4 text-center">Share Your Roast</h3>

                <div className="mb-4 p-4 bg-neutral-800 border border-neutral-700 rounded-lg">
                    <div className="flex -items-start gap-3">
                        <Lock className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5"/>
                        <div className="text-sm">
                            <p className="text-white font-semibold px-14 py-1">More Features Coming Soon</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4 mb-6">
                    <button
                    onClick={()=> onShare('copy')}
                    className="w-full bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-3"
                    >
                        {copied ? <Check className="w-5 h-5"/> : <Copy className="w-5 h-5"/>}
                        {copied ? 'Copied' : 'Copy to Clipboard'}
                    </button>
                    <button 
                    onClick={()=> onShare('download')}
                    className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-3">
                        <Download className="w-5 h-5"/>
                        Download as Text
                    </button>
                    <button
                    onClick={onClose}
                    className="w-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-2 px-4 rounded-xl transition-all"
                    >CLose</button>
                </div>
            </div>
        </div>
    )
}