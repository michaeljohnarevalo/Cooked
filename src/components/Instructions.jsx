import React from "react";
import { Music } from "lucide-react";

export default function Instructions(){
    return(
        <div className="bg-neutral-900 rounded-2xl p-4 md:p-6 mb-6 md:mb-8 border border-neutral-800">
            <h2 className="text-lg md:text-xl font-semibold mb-3 flex items-center gap-2">
                <Music className="w-5 h-5"/>
                How to get Cooked:
            </h2>
            <ol className="space-y-2 text-sm md:text-base text-neutral-400 list-decimal list-inside">
                <li>
                    Open Spotify and find any playlist,album, or track
                </li>
                <li>
                    Make sure that the playlist is on public and not privated.
                </li>
                <li>
                    Click the 'Share' button ( three dots menu)
                </li>
                <li>
                    Copy the link and paste it below
                </li>
                <li>
                    Brace yourself for the truth
                </li>
            </ol>
            <div className="mt-4 p-3 bg-neutral-800 border border-neutral-700 rounded-lg">
                <p className="text-xs md:text-sm text-neutral-400">
                    <strong className="text-white">Example link:</strong> https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M
                </p>
            </div>
        </div>
    )
}