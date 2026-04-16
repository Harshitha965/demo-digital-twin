import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Edit3, 
  MessageSquare, 
  ChevronRight, 
  Search,
  User,
  Activity,
  Send,
  X,
  Clock,
  ChevronDown,
  ArrowUpCircle
} from 'lucide-react';
import { Badge, Button, Card } from '../components/ui';

const SUMMARY_DATA = [
  { 
    id: 'JAN-2026-010', 
    name: 'Aasha', 
    stage: 'critical', 
    summary: 'Patient reports persistent high-grade fever for 4 days with dry cough. AI Twin recommended paracetamol every 6 hours and increased hydration. Suggested clinic visit if temperature exceeds 103°F.',
    time: '4 min ago',
    status: 'Pending',
    transcript: [
      { sender: 'Patient', text: 'My fever is not going down, it has been 4 days now.', time: '09:00 AM' },
      { sender: 'AI Twin', text: 'I understand. Have you been taking the paracetamol as discussed? Also, please keep track of your temperature every 4 hours.', time: '09:02 AM' },
      { sender: 'Patient', text: 'Yes, but it stays around 102°F.', time: '09:05 AM' }
    ]
  },
  { 
    id: 'JAN-2026-011', 
    name: 'Ananya S.', 
    stage: 'critical', 
    summary: 'Patient reports chest pain radiating to left arm since 09:45. SpO2 at 94%. Possible cardiac event. Recommend immediate ECG and continuous vital monitoring. Escalate to Dr. Review if pain persists more than 5 mins.',
    time: 'Just now',
    status: 'CRITICAL',
    transcript: [
      { sender: 'Patient', text: 'My chest feels very tight...', time: '09:45 AM' },
      { sender: 'AI Twin', text: 'I am alerting the clinical team immediately. Please try to sit still and breathe slowly.', time: '09:47 AM' }
    ]
  },
  { 
    id: 'JAN-2026-012', 
    name: 'Shreya Goshal', 
    stage: 'normal', 
    summary: 'Follow-up regarding post-surgical dressing. Patient reports minor itching but no redness or discharge. AI Twin advised keeping dry.',
    time: '12 min ago',
    status: 'Pending',
    transcript: [
      { sender: 'Patient', text: 'The wound site is itching a bit. Is that normal?', time: '10:15 AM' },
      { sender: 'AI Twin', text: 'Itching can be a sign of healing. Is there any redness, swelling, or yellow discharge at the site?', time: '10:17 AM' },
      { sender: 'Patient', text: 'No, just some minor itching.', time: '10:20 AM' }
    ]
  },
  { 
    id: 'JAN-2026-013', 
    name: 'Arya', 
    stage: 'safe', 
    summary: 'Medication refill request for hypertension. AI Twin verified the last dosage and current blood pressure reading (120/80).',
    time: '25 min ago',
    status: 'Approved',
    transcript: [
      { sender: 'Patient', text: 'I need a refill for my blood pressure meds.', time: '11:00 AM' },
      { sender: 'AI Twin', text: 'Sure, Arya. Can you share your current BP reading if you have checked it today?', time: '11:02 AM' },
      { sender: 'Patient', text: 'It is 120/80.', time: '11:05 AM' }
    ]
  },
];

const PatientSummaries = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(SUMMARY_DATA[0]);
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const filteredPatients = SUMMARY_DATA.filter(p => {
    const stageMap = { 'red': 'critical', 'yellow': 'normal' };
    const matchesFilter = activeFilter === 'ALL' || p.stage === stageMap[activeFilter.toLowerCase()] || (activeFilter === 'YELLOW' && p.stage === 'normal');
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSelect = (patient) => {
    setSelectedPatient(patient);
    setIsTranscriptOpen(false);
  };

  const handleApprove = () => {
    setToast(`Summary approved and sent to ${selectedPatient.name}`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-6 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl z-50 flex items-center gap-2 animate-in slide-in-from-right">
          <CheckCircle2 size={18} className="text-emerald-400" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Patient Summaries</h1>
        <p className="text-sm text-text-secondary mt-1">Review and manage AI Twin responses for your patients</p>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Left: Patient List */}
        <div className="w-[320px] shrink-0 flex flex-col gap-4 overflow-hidden border-r border-border-color pr-4">
          <div className="flex items-center gap-3 px-4 h-12 bg-white border border-slate-200 rounded-2xl shadow-sm focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/5 transition-all group">
            <Search size={18} className="text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search patients..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-[14px] text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <div className="flex border-b border-border-color gap-6 mt-2">
            {['ALL', 'RED', 'YELLOW'].map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`pb-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                  activeFilter === f
                    ? 'text-primary border-primary'
                    : 'text-text-secondary border-transparent hover:text-text-primary'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pb-4">
            {filteredPatients.map((p) => (
              <div 
                key={p.id}
                onClick={() => handleSelect(p)}
                className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                  selectedPatient?.id === p.id 
                    ? 'bg-white border-primary shadow-md ring-1 ring-primary/20' 
                    : 'bg-white border-border-color hover:border-slate-300 shadow-sm'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-[14px] group-hover:text-primary transition-colors">{p.name}</h4>
                  <Badge 
                    variant={p.stage === 'critical' ? 'critical' : 'moderate'} 
                    className="text-[9px] py-0.5 uppercase tracking-widest font-black flex items-center gap-1"
                  >
                    {p.stage === 'critical' ? (
                      <><div className="w-1 h-1 rounded-full bg-red-500 animate-pulse" /> CRITICAL</>
                    ) : (
                      <><div className="w-1 h-1 rounded-full bg-yellow-500" /> MODERATE</>
                    )}
                  </Badge>
                </div>
                <p className="text-[13px] text-text-secondary line-clamp-1 leading-relaxed mb-3">"{p.summary}"</p>
                <div className="flex items-center gap-4 text-[10px] font-bold text-text-secondary uppercase">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{p.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Activity size={12} />
                    <span>Status: {p.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Detail & Transcript Container */}
        <div className="flex-1 flex gap-6 overflow-hidden">
          <div className="flex-1 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
            <Card className="flex-1 flex flex-col border border-slate-100 rounded-[28px] p-10 overflow-hidden bg-white shadow-sm">
              {/* Header */}
              <div className="flex items-start justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-black text-[#0F172A] tracking-tight leading-none mb-3">{selectedPatient.name}</h2>
                  <p className="text-[12px] font-bold text-slate-400 uppercase tracking-[0.2em]">PATIENT ID: {selectedPatient.id}</p>
                </div>
                <Badge 
                  variant={selectedPatient.stage === 'critical' ? 'critical' : 'moderate'} 
                  className="text-[10px] font-black tracking-widest px-4 py-1.5 rounded-full uppercase"
                >
                  {selectedPatient.stage === 'critical' ? 'CRITICAL' : 'NORMAL'}
                </Badge>
              </div>

              {/* AI Expert Note Box (Flat Design) */}
              <div className="bg-[#F0F7FF] border border-[#E1EEFF] rounded-[24px] p-8 mb-8">
                <div className="mb-5">
                  <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.15em]">AI EXPERT NOTE</span>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                    <Activity size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[16px] leading-relaxed text-[#1E293B] font-medium italic mb-6">
                      "{selectedPatient.summary}"
                    </p>
                    <div className="flex items-center gap-6 text-[11px] font-black text-primary uppercase tracking-[0.1em]">
                      <span className="opacity-80">CONFIDENCE: 95%</span>
                      <span className="opacity-80">SOURCE: SYMPTOM CHECKER AI</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slim WhatsApp Transcript Bar */}
              <button 
                onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
                className={`w-full flex items-center justify-between px-6 py-4 bg-white border border-slate-200 rounded-2xl mb-8 hover:bg-slate-50 transition-all ${isTranscriptOpen ? 'border-primary ring-1 ring-primary/10' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <MessageSquare size={20} className="text-slate-400" />
                  <span className="text-[13px] font-black text-[#0F172A] uppercase tracking-wider">VIEW WHATSAPP TRANSCRIPT</span>
                </div>
                <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 ${isTranscriptOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Footer Actions (Flat Green & Precise Alignment) */}
              <div className="mt-auto">
                <div className="flex gap-6 mb-10">
                  <Button 
                    variant="success" 
                    icon={CheckCircle2} 
                    className="flex-1 h-14 text-[15px] font-bold rounded-2xl transition-all active:scale-[0.98]"
                    onClick={handleApprove}
                  >
                    Approve & Send to Patient
                  </Button>
                  <Button 
                    variant="outline" 
                    icon={ArrowUpCircle} 
                    className="flex-1 h-14 text-[15px] font-bold rounded-2xl transition-all"
                  >
                    Escalate to Doctor
                  </Button>
                </div>

              </div>
            </Card>
          </div>

          {/* Right: WhatsApp Transcript (Bifurcated) */}
          {isTranscriptOpen && (
            <div className="w-[450px] bg-white border border-border-color rounded-2xl flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-right duration-300">
              <div className="p-4 border-b border-border-color bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <MessageSquare size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-primary">WhatsApp Transcript</h3>
                    <p className="text-[10px] text-emerald-600 font-bold uppercase">Connected • Live</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsTranscriptOpen(false)}
                  className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <X size={18} className="text-text-secondary" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#e5ddd5]/30">
                {selectedPatient.transcript.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.sender === 'AI Twin' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl shadow-sm text-sm ${
                      msg.sender === 'AI Twin' 
                        ? 'bg-emerald-100 text-text-primary rounded-tr-none' 
                        : 'bg-white text-text-primary rounded-tl-none border border-slate-100'
                    }`}>
                      <p className="font-medium">{msg.text}</p>
                      <span className="text-[10px] text-text-secondary mt-1 block text-right">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-slate-50 border-t border-border-color">
                <div className="bg-white border border-border-color rounded-full h-10 px-4 flex items-center gap-2 opacity-50 cursor-not-allowed">
                  <p className="text-xs text-text-secondary italic">History only — use detail panel to respond</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientSummaries;
