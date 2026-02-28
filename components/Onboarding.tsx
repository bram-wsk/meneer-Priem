
import React, { useState } from 'react';
import { UserInfo, Classroom, Teacher, Student } from '../types';
import { AvatarCoach } from './AvatarCoach';

interface OnboardingProps {
  onComplete: (info: UserInfo) => void;
  classrooms: Classroom[];
  teachers: Teacher[];
  students: Student[];
}

type OnboardingStep = 'choice' | 'student-login' | 'teacher-choice' | 'teacher-login' | 'admin-login';

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, classrooms, teachers, students }) => {
  const [step, setStep] = useState<OnboardingStep>('choice');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const MASTER_ADMIN_PIN = "2024";

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedUsername = username.trim().toLowerCase();
    const foundStudent = students.find(s => 
       (s.firstName.toLowerCase() + s.lastInitial.toLowerCase()) === normalizedUsername && 
       s.password === password
    );

    if (foundStudent) {
        const studentClass = classrooms.find(c => c.id === foundStudent.classId);
        onComplete({ 
            firstName: foundStudent.firstName, 
            className: studentClass?.name || 'Onbekende Klas', 
            role: 'student' 
        });
    } else {
        showError("Hmm, dat klopt niet helemaal. Probeer opnieuw.");
    }
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTeacher && pin === selectedTeacher.pin) {
      onComplete({ 
        firstName: selectedTeacher.name, 
        className: 'Leerkrachten', 
        role: 'teacher',
        assignedClassIds: selectedTeacher.classIds
      });
    } else {
      showError("De pincode is onjuist.");
      setPin('');
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === MASTER_ADMIN_PIN) {
      onComplete({ firstName: 'Beheerder', className: 'Systeem', role: 'admin' });
    } else {
      showError("Beheerder toegang geweigerd.");
      setPin('');
    }
  };

  const showError = (msg: string) => {
      setError(msg);
      setTimeout(() => setError(''), 3000);
  };

  const getGreetingMessage = () => {
    if (error) return error;
    if (step === 'teacher-choice' || step === 'teacher-login' || step === 'admin-login') {
      return "Halt! Vanaf hier is het enkel bedoelt voor leerkrachten. Keer terug als je geen leerkracht bent.";
    }
    return "Welkom het leerplatform wiskunde. Ik ben meneer Priem. Wie ben jij?";
  };

  return (
    <div className="fixed inset-0 z-[100] bg-blue-50/30 flex items-center justify-center p-6 overflow-y-auto">
      <AvatarCoach 
        message={getGreetingMessage()} 
        type={error ? 'error' : 'info'}
      />
      
      <div className="max-w-md w-full animate-in fade-in zoom-in-95 duration-500">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-blue-50 text-center space-y-8 relative">
          <header className="space-y-4">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-xl"><i className="fa-solid fa-graduation-cap text-3xl"></i></div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">meneer <span className="text-blue-600">Priem</span></h2>
          </header>

          {step === 'choice' && (
            <div className="grid grid-cols-1 gap-4">
               <button onClick={() => setStep('student-login')} className="group p-6 bg-white border-2 border-blue-50 rounded-[2rem] hover:border-blue-500 hover:bg-blue-50/30 transition-all flex items-center gap-6 cursor-pointer border-none text-left">
                  <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><i className="fa-solid fa-user-graduate text-xl"></i></div>
                  <div><h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">Ik ben een leerling</h3><p className="text-slate-400 text-[9px] font-bold mt-1">Inloggen met je gegevens</p></div>
               </button>
               
               <button onClick={() => setStep('teacher-choice')} className="group p-6 bg-slate-900 text-white rounded-[2rem] hover:bg-slate-800 transition-all flex items-center gap-6 cursor-pointer border-none text-left">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform"><i className="fa-solid fa-briefcase text-xl"></i></div>
                  <div><h3 className="font-black uppercase tracking-widest text-xs">Ik ben een leerkracht</h3><p className="text-white/40 text-[9px] font-bold mt-1">Bekijk resultaten & beheer</p></div>
               </button>
            </div>
          )}

          {step === 'student-login' && (
            <form onSubmit={handleStudentLogin} className="space-y-5 text-left">
              <div>
                <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Gebruikersnaam</label>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="bv. JanP" required className="w-full px-6 py-4 bg-blue-50/20 border-2 border-blue-50 rounded-2xl focus:border-blue-500 transition-all outline-none font-bold" />
                <p className="text-[9px] text-slate-400 font-bold ml-2 mt-1">Je voornaam + eerste letter achternaam</p>
              </div>
              <div>
                <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest ml-1">Wachtwoord</label>
                <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="•••••••" required className="w-full px-6 py-4 bg-blue-50/20 border-2 border-blue-50 rounded-2xl focus:border-blue-500 transition-all outline-none font-bold font-mono" />
              </div>
              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setStep('choice')} className="flex-1 bg-slate-100 text-slate-500 font-black py-4 rounded-xl text-[10px] uppercase tracking-widest border-none cursor-pointer">Terug</button>
                <button type="submit" className="flex-[2] bg-blue-600 text-white font-black py-4 rounded-xl shadow-lg text-[10px] uppercase tracking-widest hover:bg-blue-700 border-none cursor-pointer">Inloggen</button>
              </div>
            </form>
          )}

          {step === 'teacher-choice' && (
             <div className="space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Selecteer type account</p>
                <button onClick={() => setStep('teacher-login')} className="w-full p-6 bg-emerald-50 text-emerald-900 rounded-[2rem] border-2 border-emerald-100 hover:border-emerald-500 transition-all flex items-center gap-6 cursor-pointer border-none text-left">
                   <div className="w-12 h-12 bg-emerald-500 text-white rounded-xl flex items-center justify-center"><i className="fa-solid fa-chalkboard-user"></i></div>
                   <h3 className="font-black uppercase tracking-widest text-xs">Leerkracht</h3>
                </button>
                <button onClick={() => setStep('admin-login')} className="w-full p-6 bg-slate-100 text-slate-900 rounded-[2rem] border-2 border-slate-200 hover:border-slate-900 transition-all flex items-center gap-6 cursor-pointer border-none text-left">
                   <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center"><i className="fa-solid fa-user-shield"></i></div>
                   <h3 className="font-black uppercase tracking-widest text-xs">Beheerder</h3>
                </button>
                <button onClick={() => setStep('choice')} className="text-[10px] font-black text-slate-400 uppercase tracking-widest pt-4 block w-full border-none bg-transparent cursor-pointer">Annuleren</button>
             </div>
          )}

          {step === 'teacher-login' && (
             <form onSubmit={handleTeacherLogin} className="space-y-5 text-left">
                <div>
                   <label className="text-[10px] font-black text-emerald-500 uppercase tracking-widest ml-1">Naam Leerkracht</label>
                   <select value={selectedTeacher?.id || ''} onChange={(e) => setSelectedTeacher(teachers.find(t => t.id === e.target.value) || null)} required className="w-full px-6 py-4 bg-emerald-50/20 border-2 border-emerald-100 rounded-2xl focus:border-emerald-500 transition-all outline-none font-bold">
                      <option value="">Kies jouw naam...</option>
                      {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black text-emerald-500 uppercase tracking-widest ml-1">Persoonlijke PIN</label>
                   <input type="password" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} placeholder="••••" required className="w-full text-center text-4xl tracking-[0.5em] py-4 bg-emerald-50/20 border-2 border-emerald-100 rounded-2xl focus:border-emerald-500 transition-all outline-none font-black" />
                </div>
                <div className="flex gap-3">
                   <button type="button" onClick={() => setStep('teacher-choice')} className="flex-1 bg-slate-100 text-slate-500 font-black py-4 rounded-xl text-[10px] uppercase tracking-widest border-none cursor-pointer">Terug</button>
                   <button type="submit" className="flex-[2] bg-emerald-600 text-white font-black py-4 rounded-xl shadow-lg text-[10px] uppercase tracking-widest border-none cursor-pointer">Inloggen</button>
                </div>
             </form>
          )}

          {step === 'admin-login' && (
             <form onSubmit={handleAdminLogin} className="space-y-6">
                <div>
                   <p className="text-xs font-bold text-slate-400 uppercase mb-4">Master Beheerder Login</p>
                   <input type="password" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} placeholder="••••" required autoFocus className="w-full text-center text-5xl tracking-[0.5em] py-6 bg-slate-50 border-2 border-slate-200 rounded-3xl outline-none font-black focus:border-slate-900 transition-all" />
                </div>
                <div className="flex gap-3">
                   <button type="button" onClick={() => setStep('teacher-choice')} className="flex-1 bg-slate-100 text-slate-500 font-black py-4 rounded-xl text-[10px] uppercase tracking-widest border-none cursor-pointer">Terug</button>
                   <button type="submit" className="flex-[2] bg-slate-900 text-white font-black py-4 rounded-xl shadow-lg text-[10px] uppercase tracking-widest border-none cursor-pointer">Verifieer</button>
                </div>
             </form>
          )}
        </div>
      </div>
    </div>
  );
};
