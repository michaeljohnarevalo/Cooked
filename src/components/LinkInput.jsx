import React from "react";
import { Music } from "lucide-react";


export default function LinkInput({spotifyLink, setSpotifyLink}){
    return(
        <div className="bg-neutral-900 rounded-2xl p-4 md:p-6 mb-6 md:mb-8 border border-neutral-800"> 
            <label className="block text-base md:text-lg font-semibold mb-3">
                Paste your Spotify Link:
            </label>
            <div className="relative">
                <Music className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-500"/>
                <input 
                type="text"
                value={spotifyLink}
                onChange={(e)=>setSpotifyLink(e.target.value)}
                placeholder="https://open.spotify.com/playlist/..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-12 pr-4 py-4 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                />
            </div>
        </div>
    )
}