import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  MessageCircle, 
  Check, 
  CheckCheck, 
  MoreVertical, 
  Phone,
  Bot,
  Send
} from 'lucide-react';

const SEVERITY_CONFIG = {
  critical: { label: 'Critical', bg: '#fef2f2', color: '#dc2626', dot: '#ef4444' },
  moderate: { label: 'Moderate', bg: '#fffbeb', color: '#d97706', dot: '#f59e0b' },
  safe:     { label: 'Safe',     bg: '#f0fdf4', color: '#16a34a', dot: '#22c55e' },
};

const PATIENTS = [
  { 
    id: '1', 
    name: 'Aasha', 
    initials: 'AA',
    color: '#ef4444',
    stage: 'critical',
    lastMessage: 'AI Twin recommended paracetamol every 6 hours...', 
    time: '4 min ago', 
    status: 'received',
    messages: [
      { id: 1, sender: 'Patient', text: 'My fever is not going down, it has been 4 days now. I am feeling very weak and have a dry cough.', time: '09:00 AM' },
      { id: 2, sender: 'AI Twin', text: 'I understand how uncomfortable that must be. Since your fever has persisted for 4 days with a dry cough, I recommend taking Paracetamol 500mg every 6 hours and increasing your fluid intake. Monitor your temperature every 4 hours.', time: '09:02 AM' },
      { id: 3, sender: 'Patient', text: 'The temperature is around 102°F. Should I come to the clinic?', time: '09:05 AM' },
      { id: 4, sender: 'AI Twin', text: 'If the temperature exceeds 103°F or if you develop breathlessness, please visit the clinic immediately. I have flagged your case to the clinical team for review. Continue paracetamol and stay hydrated for now.', time: '09:06 AM' }
    ]
  },
  { 
    id: '2', 
    name: 'Ananya S.', 
    initials: 'AN',
    color: '#8b5cf6',
    stage: 'critical',
    lastMessage: 'I have alerted the clinical team immediately...', 
    time: 'Just now', 
    status: 'seen',
    messages: [
      { id: 1, sender: 'Patient', text: 'My chest feels very tight and the pain is going to my left arm. It started around 09:45.', time: '09:45 AM' },
      { id: 2, sender: 'AI Twin', text: 'This is urgent. I am alerting the clinical team immediately. Please sit still, breathe slowly, and do not exert yourself. Avoid eating or drinking anything right now.', time: '09:47 AM' },
      { id: 3, sender: 'Patient', text: 'Okay, I am sitting down. The pain is still there.', time: '09:50 AM' },
      { id: 4, sender: 'AI Twin', text: 'The doctor has been notified and is reviewing your case. Help is on the way. Your SpO2 reading of 94% has been logged. Stay calm and continue to breathe slowly.', time: '09:51 AM' }
    ]
  },
  { 
    id: '3', 
    name: 'Shreya Goshal', 
    initials: 'SG',
    color: '#f59e0b',
    stage: 'moderate',
    lastMessage: 'Itching can be a sign of healing...', 
    time: '12 min ago', 
    status: 'sent',
    messages: [
      { id: 1, sender: 'Patient', text: 'The wound site is itching a bit after the surgery. Is that normal?', time: '10:15 AM' },
      { id: 2, sender: 'AI Twin', text: 'Itching can be a normal sign of healing. Is there any redness, swelling, or yellow discharge at the wound site?', time: '10:17 AM' },
      { id: 3, sender: 'Patient', text: 'No, just some minor itching. Nothing else.', time: '10:20 AM' },
      { id: 4, sender: 'AI Twin', text: 'That is reassuring. Minor itching without redness or discharge is a good sign of recovery. Keep the site dry and avoid scratching. I have updated your post-surgical notes and the doctor will review at your next follow-up.', time: '10:21 AM' }
    ]
  },
  { 
    id: '4', 
    name: 'Arya', 
    initials: 'AR',
    color: '#10b981',
    stage: 'safe',
    lastMessage: 'BP is 120/80. Refill request confirmed.', 
    time: '25 min ago', 
    status: 'seen',
    messages: [
      { id: 1, sender: 'Patient', text: 'I need a refill for my blood pressure medication. Running low.', time: '11:00 AM' },
      { id: 2, sender: 'AI Twin', text: 'Sure Arya. Can you share your current blood pressure reading if you have checked it today?', time: '11:02 AM' },
      { id: 3, sender: 'Patient', text: 'It is 120/80.', time: '11:05 AM' },
      { id: 4, sender: 'AI Twin', text: 'Great — your BP reading of 120/80 is well within the healthy range. Your refill request has been confirmed and submitted to the pharmacy. You can collect it by 3 PM today. Keep monitoring your BP daily.', time: '11:06 AM' }
    ]
  }
];

const Messaging = () => {
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [twinActive, setTwinActive] = useState(true);
  const [doctorMessage, setDoctorMessage] = useState('');
  const [conversations, setConversations] = useState(
    Object.fromEntries(PATIENTS.map(p => [p.id, p.messages]))
  );

  const selectedPatient = selectedId ? PATIENTS.find(p => p.id === selectedId) : null;
  const currentMessages = selectedId ? (conversations[selectedId] || []) : [];

  const filteredPatients = PATIENTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPatient = (id) => {
    setSelectedId(id);
    setTwinActive(true);
    setDoctorMessage('');
  };

  const handleSendDoctorMessage = () => {
    if (!doctorMessage.trim() || !selectedId) return;
    const newMsg = {
      id: Date.now(),
      sender: 'Doctor',
      text: doctorMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setConversations(prev => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] || []), newMsg]
    }));
    setDoctorMessage('');
  };

  return (
    <div
      style={{
        display: 'flex',
        height: 'calc(100vh - 136px)',
        minHeight: '400px',
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 4px 24px 0 rgba(0,0,0,0.06)'
      }}
    >
      {/* ── LEFT SIDEBAR ── */}
      <div
        style={{
          width: '320px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid #e2e8f0',
          background: '#F8FAFC'
        }}
      >
        {/* Header */}
        <div style={{ padding: '24px 20px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>
              Communications
            </span>
            <button
              style={{
                width: '36px', height: '36px',
                background: '#0ea5e9',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
                boxShadow: '0 2px 8px rgba(14,165,233,0.3)'
              }}
            >
              <Plus size={18} />
            </button>
          </div>

          {/* Search */}
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }} />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                background: '#F1F5F9',
                border: 'none',
                borderRadius: '10px',
                height: '40px',
                paddingLeft: '38px',
                paddingRight: '12px',
                fontSize: '13px',
                fontWeight: 500,
                outline: 'none',
                color: '#334155'
              }}
            />
          </div>
        </div>

        {/* Patient List */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filteredPatients.map(p => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPatient(p.id)}
              style={{
                display: 'flex',
                width: '100%',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 20px',
                background: selectedId === p.id ? '#ffffff' : 'transparent',
                border: 'none',
                borderLeft: selectedId === p.id ? '3px solid #0ea5e9' : '3px solid transparent',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background 0.15s'
              }}
              onMouseEnter={e => { if (selectedId !== p.id) e.currentTarget.style.background = '#F1F5F9'; }}
              onMouseLeave={e => { if (selectedId !== p.id) e.currentTarget.style.background = 'transparent'; }}
            >
              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{
                  width: '46px', height: '46px',
                  borderRadius: '50%',
                  background: p.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '14px'
                }}>
                  {p.initials}
                </div>
              </div>

              {/* Text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px', color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '130px' }}>
                    {p.name}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', flexShrink: 0, marginLeft: '6px' }}>
                    {p.time}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    paddingLeft: '7px',
                    paddingRight: '7px',
                    paddingTop: '2px',
                    paddingBottom: '2px',
                    borderRadius: '999px',
                    background: SEVERITY_CONFIG[p.stage].bg,
                    color: SEVERITY_CONFIG[p.stage].color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    flexShrink: 0
                  }}>
                    {SEVERITY_CONFIG[p.stage].label}
                  </span>
                  {p.status === 'seen' && <CheckCheck size={12} color="#0ea5e9" />}
                  {p.status === 'received' && <CheckCheck size={12} color="#94a3b8" />}
                  {p.status === 'sent' && <Check size={12} color="#94a3b8" />}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── RIGHT CHAT WINDOW ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#ffffff', minWidth: 0 }}>
        {selectedPatient ? (
          <>
            {/* Chat Header */}
            <div style={{
              padding: '14px 24px',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#fff',
              flexShrink: 0
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px',
                  borderRadius: '50%',
                  background: selectedPatient.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontWeight: 700, fontSize: '13px'
                }}>
                  {selectedPatient.initials}
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A', lineHeight: 1.2 }}>
                    {selectedPatient.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      paddingLeft: '8px',
                      paddingRight: '8px',
                      paddingTop: '2px',
                      paddingBottom: '2px',
                      borderRadius: '999px',
                      background: SEVERITY_CONFIG[selectedPatient.stage].bg,
                      color: SEVERITY_CONFIG[selectedPatient.stage].color,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em'
                    }}>
                      ● {SEVERITY_CONFIG[selectedPatient.stage].label}
                    </span>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600 }}>WhatsApp • {twinActive ? 'AI Active' : 'Doctor Override'}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {/* Twin Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: twinActive ? '#eff6ff' : '#fef2f2', border: `1px solid ${twinActive ? '#bfdbfe' : '#fecaca'}`, borderRadius: '10px', padding: '5px 10px', cursor: 'pointer' }}
                  onClick={() => setTwinActive(v => !v)}
                >
                  <Bot size={15} color={twinActive ? '#3b82f6' : '#94a3b8'} />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: twinActive ? '#3b82f6' : '#ef4444', letterSpacing: '0.04em', userSelect: 'none' }}>TWIN</span>
                  {/* Toggle pill */}
                  <div style={{ width: '32px', height: '18px', borderRadius: '999px', background: twinActive ? '#3b82f6' : '#d1d5db', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
                    <div style={{ position: 'absolute', top: '2px', left: twinActive ? '16px' : '2px', width: '14px', height: '14px', borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.2s' }} />
                  </div>
                </div>
                <button style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '8px', color: '#94a3b8', display: 'flex', alignItems: 'center' }}><Phone size={18} /></button>
                <button style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '8px', color: '#94a3b8', display: 'flex', alignItems: 'center' }}><MoreVertical size={18} /></button>
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '28px 32px', background: '#F8FAFC' }}>
              {currentMessages.map(msg => {
                const isAI = msg.sender === 'AI Twin';
                const isDoctor = msg.sender === 'Doctor';
                return (
                  <div
                    key={msg.id}
                    style={{
                      display: 'flex',
                      justifyContent: (isAI || isDoctor) ? 'flex-end' : 'flex-start',
                      marginBottom: '20px'
                    }}
                  >
                    <div style={{ maxWidth: '68%' }}>
                      {/* Sender label */}
                      <div style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        marginBottom: '6px',
                        textAlign: (isAI || isDoctor) ? 'right' : 'left',
                        color: isDoctor ? '#7c3aed' : isAI ? '#0ea5e9' : '#94a3b8'
                      }}>
                        {isDoctor ? 'Dr. Response' : isAI ? 'AI Twin' : 'Patient'}
                      </div>
                      {/* Bubble */}
                      <div style={{
                        padding: '14px 18px',
                        borderRadius: (isAI || isDoctor) ? '20px 4px 20px 20px' : '4px 20px 20px 20px',
                        background: isDoctor ? '#7c3aed' : isAI ? '#0ea5e9' : '#ffffff',
                        color: (isAI || isDoctor) ? '#ffffff' : '#1e293b',
                        fontSize: '14px',
                        lineHeight: '1.65',
                        fontWeight: 500,
                        boxShadow: isDoctor ? '0 2px 8px rgba(124,58,237,0.25)' : isAI ? '0 2px 8px rgba(14,165,233,0.25)' : '0 1px 4px rgba(0,0,0,0.07)',
                        border: (isAI || isDoctor) ? 'none' : '1px solid #e2e8f0'
                      }}>
                        {msg.text}
                        <div style={{
                          fontSize: '10px',
                          marginTop: '8px',
                          textAlign: 'right',
                          color: (isAI || isDoctor) ? 'rgba(255,255,255,0.65)' : '#94a3b8',
                          fontWeight: 600
                        }}>
                          {msg.time}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input Bar */}
            <div style={{ padding: '14px 24px', borderTop: '1px solid #e2e8f0', background: '#fff', flexShrink: 0 }}>
              {twinActive ? (
                /* Twin is ON — locked read-only bar */
                <div style={{
                  display: 'flex', alignItems: 'center',
                  background: '#F8FAFC',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  opacity: 0.55,
                  cursor: 'not-allowed'
                }}>
                  <Bot size={16} color="#94a3b8" style={{ marginRight: '10px', flexShrink: 0 }} />
                  <span style={{ flex: 1, fontSize: '14px', color: '#94a3b8', fontStyle: 'italic' }}>
                    AI Twin is managing this conversation...
                  </span>
                </div>
              ) : (
                /* Twin is OFF — doctor can type */
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', flex: 1,
                    background: '#ffffff',
                    border: '2px solid #7c3aed',
                    borderRadius: '12px',
                    padding: '10px 16px',
                    boxShadow: '0 0 0 3px rgba(124,58,237,0.08)'
                  }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#7c3aed', marginRight: '10px', flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Dr</span>
                    <input
                      type="text"
                      placeholder="Type your response to the patient..."
                      value={doctorMessage}
                      onChange={e => setDoctorMessage(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSendDoctorMessage()}
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        fontSize: '14px',
                        color: '#1e293b',
                        background: 'transparent',
                        fontWeight: 500
                      }}
                      autoFocus
                    />
                  </div>
                  <button
                    onClick={handleSendDoctorMessage}
                    style={{
                      width: '44px', height: '44px',
                      borderRadius: '12px',
                      background: doctorMessage.trim() ? '#7c3aed' : '#e2e8f0',
                      border: 'none',
                      cursor: doctorMessage.trim() ? 'pointer' : 'default',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff',
                      transition: 'background 0.2s',
                      flexShrink: 0
                    }}
                  >
                    <Send size={18} />
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Empty State */
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
            <div style={{
              width: '100px', height: '100px',
              background: '#F1F5F9',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '24px'
            }}>
              <MessageCircle size={48} color="#CBD5E1" />
            </div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: '#0F172A', marginBottom: '10px', letterSpacing: '-0.02em' }}>
              Select a conversation
            </div>
            <p style={{ maxWidth: '280px', textAlign: 'center', color: '#64748b', fontSize: '14px', lineHeight: '1.6' }}>
              Choose a conversation from the list to start messaging
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messaging;
