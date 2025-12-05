import React, { useState } from 'react';
import { OpenLoop } from '../types';
import { Plus, X, CheckCircle2, Circle } from 'lucide-react';

interface LoopsProps {
  loops: OpenLoop[];
  setLoops: (l: OpenLoop[]) => void;
}

export const Loops: React.FC<LoopsProps> = ({ loops, setLoops }) => {
  const [inputText, setInputText] = useState('');

  const addLoop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const newLoop: OpenLoop = {
      id: Date.now().toString(),
      text: inputText,
      createdAt: Date.now(),
      completed: false
    };
    setLoops([newLoop, ...loops]);
    setInputText('');
  };

  const toggleLoop = (id: string) => {
    // Determine if we are completing or uncompleting
    const loop = loops.find(l => l.id === id);
    if (loop && !loop.completed) {
        // Optimistic UI: Remove it after a delay or move to bottom
        const updated = loops.map(l => l.id === id ? { ...l, completed: true } : l);
        setLoops(updated);
    } else {
        const updated = loops.map(l => l.id === id ? { ...l, completed: false } : l);
        setLoops(updated);
    }
  };

  const deleteLoop = (id: string) => {
    setLoops(loops.filter(l => l.id !== id));
  };

  const activeLoops = loops.filter(l => !l.completed);
  const completedLoops = loops.filter(l => l.completed);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in h-full flex flex-col">
      <div className="text-center">
        <h2 className="font-serif text-3xl italic text-charcoal">Closing Loops</h2>
        <p className="text-xs uppercase tracking-widest text-sage mt-2">The Zeigarnik Breaker</p>
      </div>

      {/* Input */}
      <form onSubmit={addLoop} className="relative">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="What's taking up mental RAM?"
          className="w-full bg-surface p-4 pr-12 rounded-xl shadow-soft border border-charcoal/5 focus:outline-none focus:border-terra/50 transition-colors font-medium text-charcoal placeholder:text-sage/50"
        />
        <button 
          type="submit"
          className="absolute right-2 top-2 bottom-2 aspect-square bg-terra text-white rounded-lg flex items-center justify-center hover:bg-charcoal transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </form>

      {/* Active Loops */}
      <div className="space-y-3">
        {activeLoops.length === 0 && (
          <div className="text-center py-10 text-sage/60 italic font-serif">
            Mind is clear. Flow state active.
          </div>
        )}
        {activeLoops.map(loop => (
          <div key={loop.id} className="group bg-surface p-4 rounded-xl border border-charcoal/5 flex items-center justify-between shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3">
               <button onClick={() => toggleLoop(loop.id)} className="text-sage hover:text-terra transition-colors">
                  <Circle className="w-5 h-5" />
               </button>
               <span className="text-charcoal">{loop.text}</span>
            </div>
            <button onClick={() => deleteLoop(loop.id)} className="opacity-0 group-hover:opacity-100 text-sage/50 hover:text-red-400 transition-all">
                <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Completed (Collapsed) */}
      {completedLoops.length > 0 && (
        <div className="mt-8 pt-8 border-t border-sage/10">
            <h4 className="text-xs uppercase tracking-widest text-sage mb-4">Metabolized</h4>
            <div className="space-y-2 opacity-60">
                {completedLoops.map(loop => (
                <div key={loop.id} className="flex items-center gap-3 p-2">
                    <CheckCircle2 className="w-4 h-4 text-terra" />
                    <span className="text-sm line-through decoration-terra/50 text-sage">{loop.text}</span>
                    <button onClick={() => deleteLoop(loop.id)} className="ml-auto text-sage/50 hover:text-charcoal">
                        <X className="w-3 h-3" />
                    </button>
                </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};
