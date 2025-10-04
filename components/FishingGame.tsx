
import React, { useState, useEffect, useRef } from 'react';

interface FishingGameProps {
  onResult: (result: 'success' | 'failure') => void;
}

const FishingGame: React.FC<FishingGameProps> = ({ onResult }) => {
  const [status, setStatus] = useState<'IDLE' | 'CASTING' | 'WAITING' | 'BITE' | 'DONE'>('IDLE');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startFishing = () => {
    setStatus('CASTING');
    timerRef.current = setTimeout(() => {
      setStatus('WAITING');
      const waitTime = Math.random() * 4000 + 2000; // 2-6 seconds
      timerRef.current = setTimeout(() => {
        setStatus('BITE');
        // Player has 1.5 seconds to react
        timerRef.current = setTimeout(() => {
          if (status !== 'DONE') { // Check to ensure we haven't already succeeded
            setStatus('DONE');
            onResult('failure');
          }
        }, 1500);
      }, waitTime);
    }, 1000);
  };

  const reelIn = () => {
    if (status === 'BITE') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setStatus('DONE');
      onResult('success');
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'IDLE':
        return 'Ready to fish!';
      case 'CASTING':
        return 'Casting your line...';
      case 'WAITING':
        return 'Waiting for a bite... patience...';
      case 'BITE':
        return 'A BITE! REEL IT IN!';
      case 'DONE':
        return 'The water is calm again.';
      default:
        return '';
    }
  };

  return (
    <div className="bg-blue-900/50 border-2 border-blue-400 p-4 rounded-lg shadow-inner w-full flex flex-col items-center animate-fade-in">
      <h3 className="text-lg mb-4 text-cyan-300">Fishing Minigame</h3>
      <p className="text-center text-sm h-10">{getStatusMessage()}</p>
      <div className="h-20 flex items-center">
        {status === 'IDLE' && (
          <button onClick={startFishing} className="bg-green-600 text-white px-6 py-3 rounded-md border-b-4 border-green-800 hover:bg-green-500">
            Cast Line
          </button>
        )}
        {status === 'BITE' && (
          <button onClick={reelIn} className="bg-red-600 text-white px-8 py-4 rounded-full border-b-4 border-red-800 hover:bg-red-500 animate-pulse text-xl">
            REEL IN!
          </button>
        )}
      </div>
    </div>
  );
};

export default FishingGame;
