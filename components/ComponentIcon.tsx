import React from 'react';
import { ComponentType } from '../types';
import { Zap, Lightbulb, Battery, ToggleLeft, ToggleRight, Minus, Disc, Fan } from 'lucide-react';

interface Props {
  type: ComponentType;
  isActive?: boolean;
  className?: string;
}

const ComponentIcon: React.FC<Props> = ({ type, isActive, className = "" }) => {
  switch (type) {
    case ComponentType.BATTERY:
      return <div className={`flex flex-col items-center ${className}`}>
        <Battery className="w-12 h-12 text-green-600 rotate-90" fill={isActive ? "#4ade80" : "none"} />
        <span className="text-xs font-bold text-green-700">+ 1.5V -</span>
      </div>;
    case ComponentType.BULB:
      return <div className={`flex flex-col items-center ${className}`}>
        <Lightbulb 
          className={`w-12 h-12 transition-all duration-300 ${isActive ? 'text-yellow-500 fill-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]' : 'text-slate-400'}`} 
        />
      </div>;
    case ComponentType.SWITCH_OPEN:
      return <div className={`flex flex-col items-center ${className}`}>
        <ToggleLeft className="w-12 h-12 text-red-500" />
        <span className="text-xs text-red-600">Abierto</span>
      </div>;
    case ComponentType.SWITCH_CLOSED:
      return <div className={`flex flex-col items-center ${className}`}>
        <ToggleRight className="w-12 h-12 text-green-600" />
        <span className="text-xs text-green-600">Cerrado</span>
      </div>;
    case ComponentType.WIRE:
      return <Minus className={`w-16 h-4 stroke-[4px] ${isActive ? 'text-yellow-600' : 'text-slate-400'} ${className}`} />;
    case ComponentType.RESISTOR:
      return <div className={`w-12 h-6 bg-amber-200 border-2 border-amber-700 rounded-full flex items-center justify-center space-x-1 ${className}`}>
         <div className="w-1 h-full bg-red-500"></div>
         <div className="w-1 h-full bg-blue-500"></div>
         <div className="w-1 h-full bg-yellow-500"></div>
      </div>;
    case ComponentType.FAN:
       return <Fan className={`w-12 h-12 text-cyan-500 ${isActive ? 'animate-spin' : ''} ${className}`} />;
    case ComponentType.EMPTY:
    default:
      return <div className={`w-12 h-12 border-2 border-dashed border-slate-300 rounded-full flex items-center justify-center text-slate-300 ${className}`}>
        <Disc size={20} />
      </div>;
  }
};

export default ComponentIcon;
