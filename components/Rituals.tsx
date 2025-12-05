import React from 'react';
import { DailyRituals, RitualItem } from '../types';
import { Sun, Moon, Check } from 'lucide-react';

interface RitualsProps {
  data: DailyRituals;
  setData: (d: DailyRituals) => void;
}

export const Rituals: React.FC<RitualsProps> = ({ data, setData }) => {

  const toggleRitual = (id: string, type: 'morning' | 'evening') => {
    const updatedList = data[type].map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setData({ ...data, [type]: updatedList });
  };

  const RitualSection = ({ 
    title, 
    items, 
    type, 
    icon: Icon 
  }: { title: string, items: RitualItem[], type: 'morning' | 'evening', icon: any }) => (
    <div className="bg-surface rounded-2xl p-6 shadow-soft border border-charcoal/5 h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-full ${type === 'morning' ? 'bg-amber-100 text-amber-600' : 'bg-indigo-100 text-indigo-600'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-serif text-xl italic text-charcoal">{title}</h3>
      </div>
      
      <div className="space-y-4">
        {items.map((item) => (
          <div 
            key={item.id}
            onClick={() => toggleRitual(item.id, type)}
            className={`
              group cursor-pointer flex items-center justify-between p-4 rounded-xl border transition-all duration-300
              ${item.completed 
                ? 'bg-sand/30 border-terra/30' 
                : 'bg-white border-transparent hover:shadow-md hover:border-sage/20'}
            `}
          >
            <div className="flex flex-col">
               <span className={`font-medium transition-colors ${item.completed ? 'text-charcoal/50 line-through' : 'text-charcoal'}`}>
                 {item.label}
               </span>
               <span className="text-[10px] uppercase tracking-wide text-sage">{item.sub}</span>
            </div>

            <div className={`
              w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300
              ${item.completed ? 'bg-terra border-terra text-white' : 'border-sage/30'}
            `}>
              {item.completed && <Check className="w-3.5 h-3.5" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="font-serif text-3xl italic text-charcoal">Daily Rhythm</h2>
        <p className="text-xs uppercase tracking-widest text-sage mt-2">Structure Creates Freedom</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RitualSection title="Morning Activation" items={data.morning} type="morning" icon={Sun} />
        <RitualSection title="Evening Restoration" items={data.evening} type="evening" icon={Moon} />
      </div>
    </div>
  );
};