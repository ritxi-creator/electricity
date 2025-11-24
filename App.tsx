import React, { useState } from 'react';
import LabBench from './components/LabBench';
import ProfessorVoltio from './components/ProfessorVoltio';
import QuizCard from './components/QuizCard';
import { Zap, BookOpen, GraduationCap, Info } from 'lucide-react';

enum View {
  LAB = 'LAB',
  LEARN = 'LEARN',
  QUIZ = 'QUIZ'
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LAB);
  const [isTutorOpen, setTutorOpen] = useState(false);
  const [tutorQuery, setTutorQuery] = useState<string | undefined>(undefined);

  const askTutor = (query: string) => {
    setTutorQuery(query);
    setTutorOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-sky-50">
      
      {/* Header */}
      <header className="bg-white border-b border-sky-100 shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-400 p-2 rounded-lg text-white transform rotate-3 shadow-sm">
              <Zap size={28} strokeWidth={3} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-sky-900 leading-none tracking-tight">ElectroKids</h1>
              <span className="text-xs text-sky-500 font-semibold tracking-wide uppercase">Academy</span>
            </div>
          </div>

          <nav className="hidden md:flex bg-sky-100 p-1 rounded-full">
             <button 
                onClick={() => setCurrentView(View.LAB)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all ${currentView === View.LAB ? 'bg-white text-sky-700 shadow-sm' : 'text-sky-500 hover:text-sky-700'}`}
             >
                <Zap size={18} /> Laboratorio
             </button>
             <button 
                onClick={() => setCurrentView(View.LEARN)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all ${currentView === View.LEARN ? 'bg-white text-sky-700 shadow-sm' : 'text-sky-500 hover:text-sky-700'}`}
             >
                <BookOpen size={18} /> Lecciones
             </button>
             <button 
                onClick={() => setCurrentView(View.QUIZ)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all ${currentView === View.QUIZ ? 'bg-white text-sky-700 shadow-sm' : 'text-sky-500 hover:text-sky-700'}`}
             >
                <GraduationCap size={18} /> Quiz
             </button>
          </nav>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className="md:hidden bg-white border-b p-2 flex justify-around">
           <button onClick={() => setCurrentView(View.LAB)} className={`p-2 rounded-lg ${currentView === View.LAB ? 'bg-sky-100 text-sky-700' : 'text-slate-400'}`}><Zap /></button>
           <button onClick={() => setCurrentView(View.LEARN)} className={`p-2 rounded-lg ${currentView === View.LEARN ? 'bg-sky-100 text-sky-700' : 'text-slate-400'}`}><BookOpen /></button>
           <button onClick={() => setCurrentView(View.QUIZ)} className={`p-2 rounded-lg ${currentView === View.QUIZ ? 'bg-sky-100 text-sky-700' : 'text-slate-400'}`}><GraduationCap /></button>
      </div>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        
        {currentView === View.LAB && (
          <div className="animate-fade-in space-y-4">
             <div className="flex justify-between items-end mb-4">
                <div>
                   <h2 className="text-3xl font-bold text-slate-800">Laboratorio Virtual</h2>
                   <p className="text-slate-500">Construye un circuito arrastrando componentes.</p>
                </div>
             </div>
             <LabBench onAskTutor={askTutor} />
             
             <div className="mt-8 bg-orange-50 border border-orange-200 rounded-xl p-4 flex gap-4 items-start">
               <Info className="text-orange-500 shrink-0 mt-1" />
               <div>
                 <h4 className="font-bold text-orange-800">Regla de Seguridad #1</h4>
                 <p className="text-sm text-orange-700">Nunca experimentes con los enchufes de pared de tu casa. Tienen mucha potencia y son peligrosos. Aquí en la app usamos pilas virtuales seguras.</p>
               </div>
             </div>
          </div>
        )}

        {currentView === View.LEARN && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
             {/* Lesson Cards */}
             {[
               { title: "¿Qué es la Electricidad?", icon: "⚡", text: "Imagina que la electricidad es como un río de partículas diminutas llamadas electrones. Cuando se mueven juntas, ¡tienen energía!" },
               { title: "El Circuito", icon: "⭕", text: "Para que la electricidad funcione, necesita un camino cerrado, como una pista de carreras circular. Si el camino se rompe, los electrones se detienen." },
               { title: "Conductores vs Aislantes", icon: "🧱", text: "Los conductores (como el cobre) dejan pasar la electricidad. Los aislantes (como el plástico) la detienen para protegernos." },
               { title: "La Batería", icon: "🔋", text: "La batería es la bomba que empuja a los electrones para que empiecen a correr por el cable." }
             ].map((lesson, i) => (
               <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:border-sky-300 transition hover:-translate-y-1">
                 <div className="text-4xl mb-4">{lesson.icon}</div>
                 <h3 className="text-xl font-bold text-slate-800 mb-2">{lesson.title}</h3>
                 <p className="text-slate-600 leading-relaxed">{lesson.text}</p>
                 <button 
                    onClick={() => askTutor(`Explícame más sobre: ${lesson.title}`)}
                    className="mt-4 text-sky-600 font-bold text-sm hover:underline"
                 >
                   Preguntar al Profe Voltio &rarr;
                 </button>
               </div>
             ))}
          </div>
        )}

        {currentView === View.QUIZ && (
          <div className="animate-fade-in">
             <div className="text-center mb-8">
               <h2 className="text-3xl font-bold text-slate-800">¡Hora del Quiz!</h2>
               <p className="text-slate-500">Pon a prueba tus conocimientos con el Profesor Voltio.</p>
             </div>
             <QuizCard />
          </div>
        )}

      </main>

      {/* Floating Action Button for Tutor */}
      {!isTutorOpen && (
        <button 
          onClick={() => setTutorOpen(true)}
          className="fixed bottom-6 right-6 bg-purple-600 text-white p-4 rounded-full shadow-2xl hover:bg-purple-500 transition-all hover:scale-110 z-30 flex items-center gap-2 group"
        >
          <div className="relative">
             <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-purple-600"></div>
             <Zap fill="currentColor" />
          </div>
          <span className="font-bold pr-2 max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">Ayuda IA</span>
        </button>
      )}

      {/* Chat Overlay */}
      <ProfessorVoltio 
        isOpen={isTutorOpen} 
        onClose={() => setTutorOpen(false)} 
        initialQuery={tutorQuery}
      />

    </div>
  );
};

export default App;
