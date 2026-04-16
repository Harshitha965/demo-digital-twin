import React, { useState } from 'react';
import { 
  Activity, 
  ChevronRight, 
  MessageSquare, 
  MessageCircle,
  Clock,
  CheckCircle2,
  ArrowUpCircle,
  ChevronDown,
  Calendar as CalendarIcon,
  ChevronLeft,
  Plus
} from 'lucide-react';
import { Badge, Button, Card } from '../components/ui';

const TRIAGE_QUEUE = [
  { id: 1, name: 'Ananya S.', complaint: 'Chest pain, shortness of breath', severity: 'critical', time: '2 min ago' },
  { id: 2, name: 'Ravi K.', complaint: 'High fever, 103°F, 3 days', severity: 'moderate', time: '8 min ago' },
  { id: 3, name: 'Meena D.', complaint: 'Lab results flagged — HbA1c 9.2', severity: 'moderate', time: '15 min ago' },
  { id: 4, name: 'Rahul M.', complaint: 'Persistent cough, evening fever', severity: 'moderate', time: '30 min ago' },
  { id: 5, name: 'Sanjay V.', complaint: 'Trauma — Hand injury', severity: 'critical', time: '45 min ago' },
  { id: 6, name: 'Meera L.', complaint: 'Gestational checkup follow-up', severity: 'moderate', time: '1 hour ago' },
];

const MiniCalendar = () => {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const dates = Array.from({ length: 30 }, (_, i) => i + 1);
  
  return (
    <Card title="Mini Calendar" className="w-full">
      <div className="flex items-center justify-between mb-4">
        <button className="p-1 hover:bg-slate-100 rounded"><ChevronLeft size={16} /></button>
        <span className="text-sm font-bold">April 2026</span>
        <button className="p-1 hover:bg-slate-100 rounded"><ChevronRight size={16} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {days.map(d => <span key={d} className="text-[10px] font-bold text-text-secondary">{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {/* Placeholder for offset */}
        <span className="h-6"></span>
        <span className="h-6"></span>
        <span className="h-6"></span>
        {dates.map(d => (
          <span 
            key={d} 
            className={`h-6 flex items-center justify-center text-[11px] font-medium rounded-full cursor-pointer transition-colors ${d === 16 ? 'bg-primary text-white shadow-sm' : 'hover:bg-slate-100 text-text-primary'}`}
          >
            {d}
          </span>
        ))}
      </div>
    </Card>
  );
};

const MainCalendar = () => {
  const weekDays = [
    { name: 'SUN', date: 12 },
    { name: 'MON', date: 13 },
    { name: 'TUE', date: 14 },
    { name: 'WED', date: 15 },
    { name: 'THU', date: 16, active: true },
    { name: 'FRI', date: 17 },
    { name: 'SAT', date: 18 },
  ];

  const timeSlots = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM'];

  return (
    <div className="flex-1 bg-white border border-border-color rounded-xl overflow-hidden shadow-sm flex flex-col">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border-color bg-slate-50/50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"><ChevronLeft size={18} /></button>
            <h3 className="font-bold text-lg">April 2026</h3>
            <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            {['Day', 'Week', 'Month'].map(v => (
              <button key={v} className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${v === 'Week' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}>
                {v}
              </button>
            ))}
          </div>
          <Button variant="primary" icon={Plus} className="scale-90">+ Book</Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="grid grid-cols-[80px_repeat(7,1fr)] border-b border-border-color sticky top-0 bg-white z-10">
          <div className="p-4 text-[10px] font-bold text-text-secondary flex items-center justify-center border-r border-border-color">TIME</div>
          {weekDays.map(d => (
            <div key={d.name} className={`p-3 text-center border-r border-border-color ${d.active ? 'bg-primary-light/30' : ''}`}>
              <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">{d.name}</p>
              <p className={`text-xl font-black mt-1 ${d.active ? 'text-primary' : 'text-text-primary'}`}>{d.date}</p>
              {d.active && <div className="h-1 w-6 bg-primary mx-auto mt-1 rounded-full"></div>}
            </div>
          ))}
        </div>

        {timeSlots.map(time => (
          <div key={time} className="grid grid-cols-[80px_repeat(7,1fr)] h-24 border-b border-border-color group">
            <div className="p-4 text-[11px] font-bold text-text-secondary border-r border-border-color flex items-start justify-center pt-4 italic uppercase tracking-tighter">
              {time}
            </div>
            {weekDays.map((_, i) => (
              <div key={i} className="border-r border-border-color hover:bg-slate-50/50 transition-colors cursor-pointer relative">
                {/* Dummy Appointment */}
                {time === '10 AM' && i === 4 && (
                  <div className="absolute inset-2 bg-primary/10 border-l-4 border-primary rounded-md p-2 shadow-sm animate-in fade-in zoom-in duration-300">
                    <p className="text-[10px] font-bold text-primary truncate leading-tight">Patient: Rahul M.</p>
                    <p className="text-[9px] text-primary/70 font-medium">Monthly Checkup</p>
                  </div>
                )}
                {time === '1 PM' && i === 2 && (
                  <div className="absolute inset-2 bg-amber-50 border-l-4 border-amber-500 rounded-md p-2 shadow-sm">
                    <p className="text-[10px] font-bold text-amber-700 truncate leading-tight">Patient: Ravi K.</p>
                    <p className="text-[9px] text-amber-600/70 font-medium">Follow-up</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const Nurse = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedPatient, setSelectedPatient] = useState(null);
  
  const filteredPatients = TRIAGE_QUEUE.filter(p => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'RED') return p.severity === 'critical';
    if (activeFilter === 'YELLOW') return p.severity === 'moderate';
    return true;
  });

  const [toast, setToast] = useState(null);
  
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-140px)]">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-6 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl z-50 flex items-center gap-2 animate-in slide-in-from-right">
          <CheckCircle2 size={18} className="text-success-green" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Left Triage Queue */}
      <div className="w-[320px] shrink-0 flex flex-col gap-5 overflow-y-auto pr-2 custom-scrollbar">
        <div className="flex items-center justify-between sticky top-0 bg-bg-page py-1 z-10">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-lg text-text-primary uppercase tracking-tighter">Triage Queue</h2>
            <div className="w-2 h-2 rounded-full bg-success-green pulse-green" />
          </div>
        </div>

        <div className="flex border-b border-border-color gap-6">
          {['ALL', 'RED', 'YELLOW'].map(filter => (
            <button 
              key={filter} 
              onClick={() => setActiveFilter(filter)}
              className={`pb-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                activeFilter === filter 
                  ? 'text-primary border-primary' 
                  : 'text-text-secondary border-transparent hover:text-text-primary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredPatients.map((patient) => (
            <div 
              key={patient.id}
              onClick={() => setSelectedPatient(patient)}
              className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                selectedPatient?.id === patient.id 
                  ? 'bg-white border-primary shadow-md ring-1 ring-primary/20' 
                  : 'bg-white border-border-color hover:border-slate-300 shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-[14px] group-hover:text-primary transition-colors">{patient.name}</h4>
                <Badge variant={patient.severity} className="text-[10px] py-0.5">
                  {patient.severity === 'critical' ? 'CRITICAL' : 'MODERATE'}
                </Badge>
              </div>
              <p className="text-[13px] text-text-secondary line-clamp-1 leading-relaxed mb-3">"{patient.complaint}"</p>
              <div className="flex items-center gap-4 text-[10px] font-bold text-text-secondary uppercase">
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>{patient.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Activity size={12} />
                  <span>Status: Pending</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Middle/Right: Calendar Integration */}
      <div className="flex-1 flex gap-6 min-w-0">
        <div className="w-[280px] shrink-0">
          <MiniCalendar />
        </div>
        <MainCalendar />
      </div>
    </div>
  );
};

export default Nurse;
