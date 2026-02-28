
import React, { useState } from 'react';
import { AvatarCoach } from './AvatarCoach';

interface TeacherAuthProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const TeacherAuth: React.FC<TeacherAuthProps> = ({ onSuccess, onCancel }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const CORRECT_CODE = "2024"; // De standaard toegangscode

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === CORRECT_CODE) {
      onSuccess();
    } else {
      setError(true);
      setCode('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-6">
      <AvatarCoach 
        message={error 
          ? "Oeps! Die code klopt niet. Ben je wel echt de leerkracht? 😉" 
          : "Halt! Dit gedeelte is enkel voor de leerkracht. Voer de geheime toegangscode in om verder te gaan."} 
        type={error ? 'error' : 'info'}
        title="Beveiligde Toegang"
      />
      
      <div className="max-w-sm w-full animate-in zoom-in-95 duration-300">
        <div className={`bg-white p-10 rounded-[3rem] shadow-2xl border-4 transition-all duration-300 ${error ? 'border-rose-400 shake-horizontal' : 'border-indigo-100'}`}>
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white mx-auto shadow-xl">
              <i className="fa-solid fa-lock text-2xl"></i>
            </div>
            
            <div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Leerkracht Login</h2>
              <p className="text-slate-400 text-xs font-bold mt-1 uppercase tracking-widest">Voer de 4-cijferige pincode in</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input 
                type="password"
                maxLength={4}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full text-center text-4xl tracking-[0.5em] py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 transition-all outline-none font-black text-slate-800 placeholder:text-slate-200"
                autoFocus
              />
              
              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={onCancel}
                  className="flex-1 bg-slate-100 text-slate-500 font-black py-4 rounded-xl hover:bg-slate-200 transition-all text-[10px] uppercase tracking-widest"
                >
                  Annuleren
                </button>
                <button 
                  type="submit"
                  className="flex-[2] bg-indigo-600 text-white font-black py-4 rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all text-[10px] uppercase tracking-widest"
                >
                  Verifieer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .shake-horizontal {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </div>
  );
};
