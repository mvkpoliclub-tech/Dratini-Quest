
import React, { useEffect, useRef } from 'react';

interface AdventureLogProps {
  log: string[];
}

const AdventureLog: React.FC<AdventureLogProps> = ({ log }) => {
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [log]);

  return (
    <div className="bg-slate-800 border-2 border-slate-600 p-4 rounded-lg shadow-inner w-full h-96 overflow-y-auto text-sm leading-relaxed">
      {log.map((entry, index) => (
        <p key={index} className="mb-4 text-gray-300 animate-fade-in">{`> ${entry}`}</p>
      ))}
      <div ref={logEndRef} />
    </div>
  );
};

export default AdventureLog;
