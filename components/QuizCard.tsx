import React, { useState, useEffect } from 'react';
import { generateDailyQuiz } from '../services/gemini';
import { QuizQuestion } from '../types';
import { CheckCircle, XCircle, RefreshCw, Trophy } from 'lucide-react';

const QuizCard: React.FC = () => {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);

  const loadQuestion = async () => {
    setLoading(true);
    setSelected(null);
    const q = await generateDailyQuiz();
    setQuestion(q);
    setLoading(false);
  };

  useEffect(() => {
    loadQuestion();
  }, []);

  const handleOptionClick = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === question?.correctAnswer) {
      setScore(s => s + 10);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border-b-4 border-yellow-400 overflow-hidden w-full max-w-2xl mx-auto">
      <div className="bg-yellow-400 p-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-yellow-900 flex items-center gap-2">
          <Trophy className="text-yellow-800" />
          Desafío de Energía
        </h2>
        <div className="bg-white/30 px-3 py-1 rounded-full text-yellow-900 font-bold text-sm">
          Puntos: {score}
        </div>
      </div>

      <div className="p-6">
        {loading || !question ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
            <p className="text-slate-500 animate-pulse">Generando pregunta con IA...</p>
          </div>
        ) : (
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-6">{question.question}</h3>
            
            <div className="grid gap-3">
              {question.options.map((opt, idx) => {
                let statusClass = "border-slate-200 hover:border-yellow-400 hover:bg-yellow-50";
                
                if (selected !== null) {
                  if (idx === question.correctAnswer) {
                    statusClass = "border-green-500 bg-green-50 text-green-700";
                  } else if (idx === selected) {
                    statusClass = "border-red-500 bg-red-50 text-red-700";
                  } else {
                    statusClass = "border-slate-100 opacity-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={selected !== null}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all font-medium flex items-center justify-between ${statusClass}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && idx === question.correctAnswer && <CheckCircle size={20} className="text-green-500" />}
                    {selected !== null && idx === selected && idx !== question.correctAnswer && <XCircle size={20} className="text-red-500" />}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-200 animate-fade-in">
                <p className="text-blue-800 text-sm">
                  <span className="font-bold">Explicación:</span> {question.explanation}
                </p>
                <button 
                  onClick={loadQuestion}
                  className="mt-4 w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-500 flex items-center justify-center gap-2"
                >
                  <RefreshCw size={18} />
                  Siguiente Pregunta
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
