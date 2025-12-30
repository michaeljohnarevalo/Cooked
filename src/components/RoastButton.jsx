import React from "react";
import { Flame } from "lucide-react";

export default function RoastButton({onClick,loading, disabled}){

    return(
        <button
        onClick={onClick}
        disabled={disabled}
        className="w-full bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:cursor-not-allowed text-black disabled:text-neutral-600 font-bold text-lg md:text-xl py-4 rounded-xl transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg flex items-center justify-center gap-3"
        >
        {loading ? (
            <>
            <div className="w-6 h-6 border-3 border-neutral-600 border-t-black rounded-full animate-spin"/>
                Prepairing your Roast....
            </>
            ):(
            <>
            <Flame className="w-6 h-6"/>
            Roast My Taste 
            <Flame className="w-6 h-6"/>
            </>
        )}
        </button>
    )
}