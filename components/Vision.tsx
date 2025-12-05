import React, { useState } from 'react';
import { VisionEntry } from '../types';
import { Save } from 'lucide-react';

interface VisionProps {
  entry: VisionEntry;
  setEntry: (e: VisionEntry) => void;
}

export const Vision: React.FC<VisionProps> = ({ entry, setEntry }) => {
  const [text, setText] = useState(entry.text);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setEntry({
        text,
        lastUpdated: new Date().toISOString()
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto h-full flex flex-col space-y-6 animate-fade-in">
        
        <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl italic text-charcoal">10x Vision</h2>
            <p className="text-xs uppercase tracking-widest text-sage">Recontextualize the Present</p>
        </div>

        <div className="bg-white/50 p-6 rounded-2xl border border-charcoal/5 italic text-center font-serif text-charcoal/80">
            "What would you do if you had 10x energy? Not just more caffeine—but true, overflow virility?"
        </div>

        <div className="flex-1 relative">
            <textarea 
                className="w-full h-[400px] bg-surface rounded-2xl p-8 shadow-inner border border-charcoal/5 focus:outline-none focus:border-terra/30 text-lg leading-relaxed text-charcoal font-serif resize-none"
                placeholder="Start writing..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            
            <button 
                onClick={handleSave}
                className={`
                    absolute bottom-6 right-6 px-6 py-3 rounded-full flex items-center gap-2 font-medium shadow-lg transition-all duration-300
                    ${isSaved ? 'bg-green-600 text-white' : 'bg-charcoal text-white hover:bg-terra'}
                `}
            >
                <Save className="w-4 h-4" />
                {isSaved ? 'Saved' : 'Save Vision'}
            </button>
        </div>
    </div>
  );
};
