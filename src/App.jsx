import React, { useState } from 'react'
import Header from './components/Header';
import ComingSoon from './components/ComingSoon';
import Instructions from './components/Instructions';
import LinkInput from './components/LinkInput';
import RoastButton from './components/RoastButton';
import RoastDisplay from './components/RoastDisplay';
import Footer from './components/Footer';
import ShareModal from './components/ShareModal';


function App() {
const [spotifyLink, setSpotifyLink] = useState('');
const [isLoading, setIsLoading] = useState(false);
const [playlistInfo, setPlaylistInfo]=useState(null);
const [roast, setRoast] = useState('');
const [showwShareModal, setShowShareModal] = useState(false);
const [copied,setCopied]= useState(false);
const [lastRoastTime, setLastRoastTime] = useState('')

const cooldown = 30_000;


//const HF_token =import.meta.env.HF_TOKEN;
//const HF_model = 'Qwen/Qwen2.5-72B-Instruct';
const GROQ_api = import.meta.env.VITE_GROQ_API_KEY;
const RAPID_api = import.meta.env.VITE_RAPIDAPI_KEY;


const mockPlaylist  ={
  name: 'My Playlist',
      tracks:[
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
const extractPlaylistInfo = async (link) =>{
  if(!link || link.trim().length === 0 ) return null;
  
  if(link.includes('spotify.com/playlist/') || link.includes('open.spotify.com/playlist/')){
    const playlistIdMatch = link.match(/playlist\/([a-zA-Z0-9]+)(\?|$)/);

    if(playlistIdMatch){
      const playlistId= playlistIdMatch ? playlistIdMatch[1] : null;

      if(!RAPID_api){
        console.warn('Rapid API not found');
        return mockPlaylist;
      }

      try{
        const response =  await fetch(`https://spotify-scraper.p.rapidapi.com/v1/playlist/metadata?playlistId=${playlistId}`,{
          method:'GET',
          headers:{
            'x-rapidapi-key': RAPID_api,
            'x-rapidapi-host': 'spotify-scraper.p.rapidapi.com'
          }
        });

        {/*if(!response.ok){
          throw new Error('Failed to fetch playlitst');
        }*/}

        const data = await response.json();
        console.log('Playlist data:', data); 

        //const playlistData = data.playlists?.[0];

          const playlistData = data;

        const tracks = (playlistData.tracks?.items || []).map(item =>{
          const track = item.track;
          const songName = track.name;
          const artists = track.artists.map((a) => a.name).join(', ');
          return `${songName} - ${artists}`;
        }).slice(0,30);

        return{
          name:  playlistData.name || 'Your Playlist',
          tracks: tracks
        };
      } catch(error){
        //console.error('Error fetching playlist', error);
        console.log('Falling back to mock playlist');
        return mockPlaylist;
      }
    }
  }
};
{/*
dating api dekken gthb = 9cf0d92120msh401a42247ff6df5p1a60a4jsn92b38d026c40
  
const extractPlaylistInfo = (link) =>{
  const mockPlaylist ={
    'default':{
      name: 'My Playlist',
      tracks:[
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


  if(link.includes ('spotify.com') || link.includes('open.spotify')){
    return mockPlaylist.default 
  };
return null;
};
*/}

const generateRoast = async () =>{
 if(!spotifyLink.trim()){
  alert('Please paste your Spotify Playlist link')
 }



const info = await extractPlaylistInfo(spotifyLink);
if(!info){
  alert ('Invalid spotify link! Please use a valid Spotify Link');
  return;
}

const now = Date.now();
if(now - lastRoastTime < cooldown){
  const secondsLeft =  Math.ceil(
    (cooldown - (now - lastRoastTime))/1000
  );
  alert (`slow ddown try again in ${secondsLeft}`);
  return;
}

setLastRoastTime(now);

setPlaylistInfo(info);
 if (isLoading) return;  //  prevcentt?
setIsLoading(true);
setRoast('');




const tracksText = info.tracks.join('\n');
try{
const response = await fetch('https://api.groq.com/openai/v1/chat/completions',
  {
    method: 'POST',
    headers:{
      Authorization: `Bearer ${GROQ_api}`,
      'Content-Type': 'application/json',
    },
			
			body: JSON.stringify({
        model:'llama-3.1-8b-instant',
        messages:[
          {
            role:'system',
            content:'You are a witty music critic who roasts playlists.'
          },
          {
            role: 'user',
            content: `Roast this playlist called "${info.name}" (150-200 words):\n${tracksText}` 
          }
        ],
        max_tokens:400,
        temperature:0.7,
      })
  }
  
)
	const result = await response.json();
	{/*const roastText = result.content
  .filter(block => block.type ===  'text')
  .map(block=> block.text)
  .join('\n')*/}

  setRoast(result.choices[0].message.content);
}catch(error){
setRoast('OOPS!');
//console.error('Error:', error);
}finally{
  setIsLoading(false)
}
};

const shareRoast = async(method)=>{
 const shareText = `My Spotify Roast \n\n ${roast}\n\n Get Cooked at: cooked.vercel.app`;

 if(method === 'copy'){
  navigator.clipboard.writeText(shareText);
  setCopied(true);
  setTimeout(()=> setCopied(false),2000);
 }else if(method === 'download'){
  const blob = new Blob([shareText], {type: 'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href= url;
  a.download = 'got-roasted.txt';
  a.click();
  URL.revokeObjectURL(url);
 }
}

 return (
  <div className='min-h-screen bg-neutral-950 text-white p-4 md:p-8'>
    <div className='max-w-4xl mx-auto'>
      <Header/>
      <ComingSoon/>
      <Instructions/>
      <LinkInput spotifyLink={spotifyLink} setSpotifyLink={setSpotifyLink}/>
      <RoastButton 
      disabled={isLoading || !spotifyLink.trim()}
      loading={isLoading}
      onClick={generateRoast}
      />
      <RoastDisplay roast={roast} playlistInfo={playlistInfo} onShareClick={()=> setShowShareModal(true)}/>
    <ShareModal
    isOpen={showwShareModal}
    onClose={()=> setShowShareModal(false)}
    onShare={shareRoast}
    copied={copied}
    />
    <Footer/>
    </div>
    {/*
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
      `}</style>*/}
  </div>
  )
}

export default App
