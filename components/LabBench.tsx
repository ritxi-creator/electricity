import React, { useState, useEffect } from 'react';
import { ComponentType, CircuitSlot } from '../types';
import ComponentIcon from './ComponentIcon';
import { explainCircuitState } from '../services/gemini';
import { Play, RotateCcw, MessageCircleQuestion } from 'lucide-react';

interface Props {
  onAskTutor: (message: string) => void;
}

const LabBench: React.FC<Props> = ({ onAskTutor }) => {
  // A simplified 4-slot series circuit loop: Battery -> Slot 1 -> Slot 2 -> Slot 3 -> Battery
  const [slots, setSlots] = useState<CircuitSlot[]>([
    { id: 0, type: ComponentType.BATTERY, label: "Fuente" }, // Fixed Battery for simplicity in level 1
    { id: 1, type: ComponentType.EMPTY, label: "Espacio A" },
    { id: 2, type: ComponentType.EMPTY, label: "Espacio B" },
    { id: 3, type: ComponentType.WIRE, label: "Cable de retorno" }, // Fixed return wire
  ]);

  const [isSimulationRunning, setIsSimulationRunning] = useState(false);
  const [circuitStatus, setCircuitStatus] = useState<'idle' | 'working' | 'broken' | 'short'>('idle');
  const [feedback, setFeedback] = useState<string>("");

  const availableComponents = [
    { type: ComponentType.WIRE, label: "Cable" },
    { type: ComponentType.BULB, label: "Bombilla" },
    { type: ComponentType.SWITCH_OPEN, label: "Interruptor (Abierto)" },
    { type: ComponentType.SWITCH_CLOSED, label: "Interruptor (Cerrado)" },
    { type: ComponentType.FAN, label: "Ventilador" },
    { type: ComponentType.EMPTY, label: "Quitar" },
  ];

  const handleSlotClick = (slotId: number, newType: ComponentType) => {
    if (slotId === 0 || slotId === 3) return; // Prevent changing fixed parts for Level 1
    
    setSlots(prev => prev.map(s => s.id === slotId ? { ...s, type: newType } : s));
    setCircuitStatus('idle');
    setIsSimulationRunning(false);
    setFeedback("");
  };

  const runSimulation = () => {
    setIsSimulationRunning(true);
    
    // Logic Check
    const hasPower = slots.some(s => s.type === ComponentType.BATTERY);
    const hasLoad = slots.some(s => s.type === ComponentType.BULB || s.type === ComponentType.FAN || s.type === ComponentType.RESISTOR);
    const isBroken = slots.some(s => s.type === ComponentType.SWITCH_OPEN || s.type === ComponentType.EMPTY);
    
    // Short circuit check: Power + only wires/switches(closed)
    const isShort = hasPower && !hasLoad && !isBroken;

    if (isShort) {
      setCircuitStatus('short');
      setFeedback("¡CUIDADO! ¡Cortocircuito! La energía no tiene dónde gastarse y calienta los cables.");
    } else if (isBroken) {
      setCircuitStatus('broken');
      setFeedback("El circuito está abierto. La electricidad no puede saltar huecos.");
    } else if (hasPower && hasLoad) {
      setCircuitStatus('working');
      setFeedback("¡Excelente! La corriente fluye y hace funcionar los componentes.");
    } else {
      setCircuitStatus('broken');
      setFeedback("Falta algo importante...");
    }
  };

  const handleAIAnalysis = async () => {
    setFeedback("El Profesor Voltio está pensando... 🤔");
    const types = slots.map(s => s.type);
    const result = await explainCircuitState(types, circuitStatus === 'working');
    setFeedback(result);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Toolbox */}
      <div className="lg:w-1/4 bg-white rounded-2xl p-4 shadow-lg border-2 border-slate-200">
        <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center">
          🧰 Caja de Herramientas
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {availableComponents.map((comp) => (
            <button
              key={comp.type}
              onClick={() => {
                 // Simple drag simulation: user clicks tool, then we indicate they should click a slot
                 // For this UI, let's keep it simple: Drag items isn't implemented, 
                 // instead we click slot to cycle or open menu.
                 // Actually, let's make this a legend/reference for now or a "selector" state
              }}
              className="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-100 hover:bg-sky-50 hover:border-sky-300 transition cursor-grab active:cursor-grabbing"
              draggable
              onDragStart={(e) => e.dataTransfer.setData("type", comp.type)}
            >
              <div className="scale-75">
                <ComponentIcon type={comp.type} />
              </div>
              <span className="text-xs text-center mt-1 font-medium">{comp.label}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-4 text-center">Arrastra los componentes a los huecos (Espacio A/B).</p>
      </div>

      {/* Workbench */}
      <div className="flex-1 bg-slate-800 rounded-2xl p-8 relative shadow-inner overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        {/* The Circuit Loop Visual */}
        <div className="relative w-full max-w-2xl h-64 border-4 border-slate-600 rounded-[3rem] flex items-center justify-between px-8 bg-slate-800/50 backdrop-blur-sm">
            {/* Connection Lines (Visual only, behind slots) */}
            <div className={`absolute inset-x-8 top-1/2 h-2 -translate-y-1/2 bg-slate-600 transition-colors duration-500 ${circuitStatus === 'working' ? 'bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]' : ''}`}></div>
            
             {/* Render Slots */}
            {slots.map((slot, idx) => (
              <div 
                key={slot.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const type = e.dataTransfer.getData("type") as ComponentType;
                  if(type) handleSlotClick(slot.id, type);
                }}
                onClick={() => {
                   // Cycle through basics if clicked directly without drag
                   if (slot.id !== 0 && slot.id !== 3) {
                     const types = [ComponentType.WIRE, ComponentType.BULB, ComponentType.SWITCH_OPEN, ComponentType.SWITCH_CLOSED, ComponentType.FAN];
                     const currentIdx = types.indexOf(slot.type);
                     const nextType = types[(currentIdx + 1) % types.length] || ComponentType.WIRE;
                     handleSlotClick(slot.id, nextType);
                   }
                }}
                className={`relative z-10 w-24 h-24 rounded-full bg-slate-700 border-4 ${slot.id === 0 || slot.id === 3 ? 'border-slate-500 cursor-not-allowed' : 'border-sky-400 cursor-pointer hover:scale-110 hover:border-sky-300'} flex items-center justify-center transition-all shadow-xl`}
              >
                  <ComponentIcon 
                    type={slot.type} 
                    isActive={circuitStatus === 'working' || (circuitStatus === 'short' && slot.type !== ComponentType.BATTERY)} 
                  />
                  {slot.id !== 0 && slot.id !== 3 && (
                    <div className="absolute -bottom-8 text-xs text-white bg-slate-600 px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity">
                      Clic para cambiar
                    </div>
                  )}
              </div>
            ))}
        </div>

        {/* Controls */}
        <div className="mt-12 flex gap-4 z-10">
          <button 
            onClick={runSimulation}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white shadow-lg transition-transform active:scale-95 ${circuitStatus === 'working' ? 'bg-green-500 hover:bg-green-400' : 'bg-blue-600 hover:bg-blue-500'}`}
          >
            <Play size={20} fill="currentColor" />
            {isSimulationRunning ? "Reiniciar Prueba" : "Probar Circuito"}
          </button>
          
          <button 
            onClick={() => {
              setSlots([
                { id: 0, type: ComponentType.BATTERY, label: "Fuente" },
                { id: 1, type: ComponentType.EMPTY, label: "Espacio A" },
                { id: 2, type: ComponentType.EMPTY, label: "Espacio B" },
                { id: 3, type: ComponentType.WIRE, label: "Cable" },
              ]);
              setCircuitStatus('idle');
              setFeedback("");
            }}
            className="flex items-center gap-2 px-4 py-3 rounded-full font-bold text-slate-300 bg-slate-700 hover:bg-slate-600 transition-colors"
          >
            <RotateCcw size={20} />
            Limpiar
          </button>

          <button
             onClick={handleAIAnalysis}
             className="flex items-center gap-2 px-4 py-3 rounded-full font-bold text-white bg-purple-600 hover:bg-purple-500 shadow-lg transition-transform active:scale-95"
          >
            <MessageCircleQuestion size={20} />
            Preguntar al Profe
          </button>
        </div>

        {/* Feedback Area */}
        {feedback && (
          <div className={`mt-6 p-4 rounded-xl max-w-xl text-center border-l-4 shadow-lg animate-fade-in z-10 ${circuitStatus === 'short' ? 'bg-red-100 border-red-500 text-red-800' : circuitStatus === 'working' ? 'bg-green-100 border-green-500 text-green-800' : 'bg-blue-100 border-blue-500 text-blue-800'}`}>
            <p className="font-fredoka text-lg">{feedback}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LabBench;
