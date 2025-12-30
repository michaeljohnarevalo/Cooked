import React from "react";
import { Sparkles, Share2, Share } from "lucide-react";

export default function RoastDisplay({roast, playlistInfo, onShareClick}){

    return(
        <div className="mt-8 animate-fade-in">
            <div className="bg-neutral-900 rounded-2xl p-6 md:p-8 border border-neutral-800">
                <div className=" flex items-center gap-2 mb-4">
                    <Sparkles className="w-6 h-6 text-neutral-400"/>
                    <h2 className="text-xl md:text-2xl font-bold text-white">Your Roast: </h2>
                </div>
                {playlistInfo && (
                    <div className="mb-4 text-sm text-neutral-500">
                        Playlist: <span className="text-neutral-300 font-semibold">{playlistInfo.name}</span>
                    </div>
                )}
                <p className="text-base md:text-lg leading-relaxed text-neutral-300 whitespace-pre-wrap mb-6">
                    {roast}
                </p>
                <button className="w-full bg-white hover:bg-neutral-200 text-black font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                onClick={onShareClick}
                >
                    <Share2 className="w-5 h-5"/>
                    Share your Roast
                </button>
            </div>
        </div>
    )
}