import React, { useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward} from 'lucide-react';
import './Image.css';
import { useEffect } from 'react';

function Image({ image, title, music, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, Setprogress] = useState(0);



  const toggleAudio = () => {
    const audio = audioRef.current;
    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if(!audio) return;

    const percent = (audio.currentTime / audio.duration) * 100;
    Setprogress(percent);
  }

//   Stops old song
// When card goes away.
    useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
         audioRef.current.currentTime = 0;
      }
      
    };
  }, []);

//   Starts new song
// When card comes in.
  useEffect(() => {
  const audio = audioRef.current;
  if (audio) {
    audio.play();
    setIsPlaying(true);
  }
}, [music]);

  return (
    <div className='card'>
      <h2 style={{fontFamily:'poppins', fontSize:'1.5rem'}}>{title}</h2>
      <div className='image'>
        <div className='image-container'>
          <img className='app-image' src={image} alt={title} />
        </div>
      </div>

      <div className="progress-container"style={{width: '85%'}}>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        <div className="progress-thumb" style={{ left: `${progress}%` }}></div>
      </div>
    </div>

    <div className='app-button'>
        <button className='skip-btn' onClick={onNext}><SkipBack color='blueviolet' size={22} /></button>

        <button className='cute-play-btn' onClick={toggleAudio}>
          {isPlaying ? <Pause size={28} color="white" /> : <Play size={28} color="white" />}
        </button>

        <button className='skip-btn' onClick={onPrev}><SkipForward color='blueviolet' size={22} /></button>
      </div>
      <audio ref={audioRef} src={music} onTimeUpdate={handleTimeUpdate} onEnded={()=>{
        Setprogress(0)
        setIsPlaying(false)
        audioRef.current.currentTime = 0
      }}></audio>
    </div>
  );
}

export default Image;
