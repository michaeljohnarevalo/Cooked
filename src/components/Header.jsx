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

{/*import React, { useState } from 'react';
import { Music, Flame, Sparkles, Share2, Download, Copy, Check, Lock } from 'lucide-react';

// Header Component
function Header() {
  return (
    <div className="text-center mb-8 md:mb-12">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Flame className="w-10 h-10 md:w-12 md:h-12 text-neutral-400" />
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Spotify Roast
        </h1>
        <Flame className="w-10 h-10 md:w-12 md:h-12 text-neutral-400" />
      </div>
      <p className="text-neutral-400 text-base md:text-lg">
        Your music taste, brutally honest. 🔥
      </p>
    </div>
  );
}

// Coming Soon Banner Component
function ComingSoonBanner() {
  return (
    <div className="mb-6 bg-neutral-900 rounded-xl p-4 border border-neutral-800">
      <div className="flex items-center gap-3">
        <Lock className="w-5 h-5 text-neutral-400 flex-shrink-0" />
        <p className="text-sm text-neutral-300">
          <strong className="text-white">Coming Soon:</strong> Login with Spotify for automatic playlist analysis, save your roasts, and more features!
        </p>
      </div>
    </div>
  );
}

// Instructions Component
function Instructions() {
  return (
    <div className="bg-neutral-900 rounded-2xl p-4 md:p-6 mb-6 md:mb-8 border border-neutral-800">
      <h2 className="text-lg md:text-xl font-semibold mb-3 flex items-center gap-2">
        <Music className="w-5 h-5" />
        How to Get Roasted:
      </h2>
      <ol className="space-y-2 text-sm md:text-base text-neutral-400 list-decimal list-inside">
        <li>Open Spotify and find any playlist, album, or track</li>
        <li>Click the "Share" button (three dots menu)</li>
        <li>Copy the link and paste it below</li>
        <li>Brace yourself for the truth 💀</li>
      </ol>
      <div className="mt-4 p-3 bg-neutral-800 border border-neutral-700 rounded-lg">
        <p className="text-xs md:text-sm text-neutral-400">
          <strong className="text-white">Example link:</strong> https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M
        </p>
      </div>
    </div>
  );
}

// Link Input Component
function LinkInput({ spotifyLink, setSpotifyLink }) {
  return (
    <div className="bg-neutral-900 rounded-2xl p-4 md:p-6 mb-6 md:mb-8 border border-neutral-800">
      <label className="block text-base md:text-lg font-semibold mb-3">
        Paste Your Spotify Link:
      </label>
      <div className="relative">
        <Music className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-500" />
        <input
          type="text"
          value={spotifyLink}
          onChange={(e) => setSpotifyLink(e.target.value)}
          placeholder="https://open.spotify.com/playlist/..."
          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-12 pr-4 py-4 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
        />
      </div>
    </div>
  );
}

// Roast Button Component
function RoastButton({ onClick, loading, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:cursor-not-allowed text-black disabled:text-neutral-600 font-bold text-lg md:text-xl py-4 rounded-xl transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg flex items-center justify-center gap-3"
    >
      {loading ? (
        <>
          <div className="w-6 h-6 border-3 border-neutral-600 border-t-black rounded-full animate-spin" />
          Preparing Your Roast...
        </>
      ) : (
        <>
          <Flame className="w-6 h-6" />
          Roast My Taste
          <Flame className="w-6 h-6" />
        </>
      )}
    </button>
  );
}

// Roast Display Component
function RoastDisplay({ roast, playlistInfo, onShareClick }) {
  if (!roast) return null;

  return (
    <div className="mt-8 animate-fade-in">
      <div className="bg-neutral-900 rounded-2xl p-6 md:p-8 border border-neutral-800">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-neutral-400" />
          <h2 className="text-xl md:text-2xl font-bold text-white">Your Roast:</h2>
        </div>
        {playlistInfo && (
          <div className="mb-4 text-sm text-neutral-500">
            Playlist: <span className="text-neutral-300 font-semibold">{playlistInfo.name}</span>
          </div>
        )}
        <p className="text-base md:text-lg leading-relaxed text-neutral-300 whitespace-pre-wrap mb-6">
          {roast}
        </p>
        <button
          onClick={onShareClick}
          className="w-full bg-white hover:bg-neutral-200 text-black font-bold py-3 
          px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center
           justify-center gap-2"
        >
          <Share2 className="w-5 h-5" />
          Share Your Roast
        </button>
      </div>
    </div>
  );
}

// Share Modal Component
function ShareModal({ isOpen, onClose, onShare, copied }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 max-w-md w-full">
        <h3 className="text-2xl font-bold mb-4 text-center">Share Your Roast</h3>
        
        <div className="mb-6 p-4 bg-neutral-800 border border-neutral-700 rounded-lg">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="text-white font-semibold mb-1">More Features Coming Soon!</p>
              <p className="text-neutral-400 text-xs">
                Authentication, roast history, custom share images, and more exciting features are on the way!
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => onShare('copy')}
            className="w-full bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-3"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </button>

          <button
            onClick={() => onShare('twitter')}
            className="w-full bg-white hover:bg-neutral-200 text-black py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            Share on X (Twitter)
          </button>

          <button
            onClick={() => onShare('download')}
            className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-3"
          >
            <Download className="w-5 h-5" />
            Download as Text
          </button>

          <button
            disabled
            className="w-full bg-neutral-900 cursor-not-allowed text-neutral-600 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-3 opacity-60"
          >
            <Sparkles className="w-5 h-5" />
            Generate Share Image (Coming Soon!)
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 py-2 px-4 rounded-xl transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <div className="mt-12 text-center text-neutral-600 text-xs md:text-sm">
      <p>All roasts are AI-generated and meant to be fun. Don't take it personally! 💚</p>
      <p className="mt-2">Not affiliated with Spotify AB</p>
    </div>
  );
}

// Main App Component
export default function SpotifyRoast() {
  const [spotifyLink, setSpotifyLink] = useState('');
  const [roast, setRoast] = useState('');
  const [loading, setLoading] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [playlistInfo, setPlaylistInfo] = useState(null);

  const extractPlaylistInfo = (link) => {
    const mockPlaylists = {
      'default': {
        name: 'My Playlist',
        tracks: [
          'Blinding Lights - The Weeknd',
          'Save Your Tears - The Weeknd',
          'Levitating - Dua Lipa',
          'Good 4 U - Olivia Rodrigo',
          'Shivers - Ed Sheeran',
          'Heat Waves - Glass Animals',
          'Stay - The Kid LAROI & Justin Bieber',
          'Ghost - Justin Bieber',
          'Easy On Me - Adele',
          'Industry Baby - Lil Nas X'
        ]
      }
    };

    if (link.includes('spotify.com') || link.includes('open.spotify')) {
      return mockPlaylists.default;
    }
    return null;
  };

  const generateRoast = async () => {
    if (!spotifyLink.trim()) {
      alert('Please paste your Spotify link first!');
      return;
    }

    const info = extractPlaylistInfo(spotifyLink);
    if (!info) {
      alert('Invalid Spotify link! Please use a valid playlist, album, or track link.');
      return;
    }

    setPlaylistInfo(info);
    setLoading(true);
    setRoast('');

    const tracksText = info.tracks.join('\n');

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `You are a witty, sarcastic music critic with a sharp tongue. Roast this person's music taste based on their Spotify playlist "${info.name}". Be funny, creative, and savage but not genuinely mean-spirited. Focus on:
- Genre choices and combinations
- Artist selections and any contradictions
- Overall vibe and what it says about them
- Any embarrassing guilty pleasures
- Pretentious or basic choices

Keep the roast entertaining, around 150-200 words. Make it feel personal and specific to their actual music taste.

Here are the tracks:
${tracksText}

Deliver the roast directly without any preamble.`
            }
          ]
        })
      });

      const data = await response.json();
      const roastText = data.content
        .filter(block => block.type === 'text')
        .map(block => block.text)
        .join('\n');
      
      setRoast(roastText);
    } catch (error) {
      setRoast('Oops! Even our roast generator could not handle your music taste. Try again!');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const shareRoast = async (method) => {
    const shareText = `🔥 My Spotify Roast 🔥\n\n${roast}\n\nGet roasted at: spotify-roast.com`;
    
    if (method === 'copy') {
      navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else if (method === 'twitter') {
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
      window.open(twitterUrl, '_blank');
    } else if (method === 'download') {
      const blob = new Blob([shareText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'my-spotify-roast.txt';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <ComingSoonBanner />
        <Instructions />
        <LinkInput spotifyLink={spotifyLink} setSpotifyLink={setSpotifyLink} />
        <RoastButton 
          onClick={generateRoast} 
          loading={loading} 
          disabled={loading || !spotifyLink.trim()} 
        />
        <RoastDisplay 
          roast={roast} 
          playlistInfo={playlistInfo} 
          onShareClick={() => setShowShareModal(true)} 
        />
        <ShareModal 
          isOpen={showShareModal} 
          onClose={() => setShowShareModal(false)} 
          onShare={shareRoast}
          copied={copied}
        />
        <Footer />
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

const response = await fetch(
  'https://api-inference.huggingface.co/models/meta-llama/Meta-Llama-3.1-70B-Instruct',
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${HUGGINGFACE_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      inputs: `<|begin_of_text|><|start_header_id|>system<|end_header_id|>

You are a witty, sarcastic music critic who roasts playlists with humor and creativity.<|eot_id|><|start_header_id|>user<|end_header_id|>

Roast this playlist in 150-200 words. Be funny and savage but not mean-spirited:

${tracks}

<|eot_id|><|start_header_id|>assistant<|end_header_id|>`,
      parameters: {
        max_new_tokens: 500,
        temperature: 0.85,
        top_p: 0.9,
        return_full_text: false
      }
    })
  }
);

const data = await response.json();
const roast = data[0].generated_text;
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

const HF_TOKEN = 'hf_YOUR_TOKEN_HERE'; // Replace with your token
  const HF_MODEL = 'Qwen/Qwen2.5-72B-Instruct';
  const HF_API_URL = `https://api-inference.huggingface.co/models/${HF_MODEL}`;
*/}