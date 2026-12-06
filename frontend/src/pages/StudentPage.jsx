import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { AgentChatWidget } from '../components/AgentChatWidget';
import { 
  GraduationCap, 
  Search, 
  Calendar, 
  ExternalLink, 
  Clock, 
  Plus, 
  Trash2, 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw,
  FileText
} from 'lucide-react';

export const StudentPage = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('scholarships');

  // Tab 1: Scholarships State
  const [scholarships, setScholarships] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [eduFilter, setEduFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [loadingScholarships, setLoadingScholarships] = useState(false);
  const [selectedDocModal, setSelectedDocModal] = useState(null);

  // Tab 2: Timetable State
  const [studyHours, setStudyHours] = useState(4);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [subjects, setSubjects] = useState([
    { name: 'Mathematics / Calculus', difficulty: 'Hard', priority: 5 },
    { name: 'Data Structures & Algorithms', difficulty: 'Hard', priority: 5 },
    { name: 'Physics / Electronics', difficulty: 'Medium', priority: 3 },
    { name: 'Technical Communication', difficulty: 'Easy', priority: 2 }
  ]);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectDiff, setNewSubjectDiff] = useState('Medium');
  const [generatedTimetable, setGeneratedTimetable] = useState(null);
  const [generatingTimetable, setGeneratingTimetable] = useState(false);

  // Tab 3: Study Tasks & Pomodoro
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Complete Dynamic Programming Practice Problems', subject: 'DSA', priority: 'High', completed: false },
    { id: '2', title: 'Revise Integration Formulas & Practice Set 3', subject: 'Mathematics', priority: 'High', completed: true },
    { id: '3', title: 'Submit AICTE Pragati Scholarship Form on NSP', subject: 'Administration', priority: 'Medium', completed: false }
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskSubject, setNewTaskSubject] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('Medium');

  // Pomodoro Timer State
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoActive, setPomoActive] = useState(false);
  const [pomoMode, setPomoMode] = useState('study');

  useEffect(() => {
    let interval = null;
    if (pomoActive && pomoSeconds > 0) {
      interval = setInterval(() => setPomoSeconds(s => s - 1), 1000);
    } else if (pomoSeconds === 0) {
      setPomoActive(false);
      if (pomoMode === 'study') {
        alert("Focus session completed! Time for a 5-minute break.");
        setPomoMode('break');
        setPomoSeconds(5 * 60);
      } else {
        alert("Break is over! Ready to start the next session?");
        setPomoMode('study');
        setPomoSeconds(25 * 60);
      }
    }
    return () => clearInterval(interval);
  }, [pomoActive, pomoSeconds, pomoMode]);

  // Load Scholarships
  useEffect(() => {
    fetchScholarships();
  }, [eduFilter, genderFilter, searchQuery]);

  const fetchScholarships = async () => {
    setLoadingScholarships(true);
    try {
      const res = await api.getScholarships({
        education_level: eduFilter,
        gender: genderFilter,
        search_query: searchQuery
      });
      setScholarships(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingScholarships(false);
    }
  };

  const handleGenerateTimetable = async () => {
    if (subjects.length === 0) {
      alert("Please add at least one subject to generate your timetable.");
      return;
    }
    setGeneratingTimetable(true);
    try {
      const res = await api.generateTimetable({
        daily_study_hours: studyHours,
        days_per_week: daysPerWeek,
        subjects
      });
      setGeneratedTimetable(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingTimetable(false);
    }
  };

  const addSubject = () => {
    if (!newSubjectName.trim()) return;
    setSubjects(prev => [...prev, { name: newSubjectName.trim(), difficulty: newSubjectDiff, priority: 3 }]);
    setNewSubjectName('');
  };

  const removeSubject = (idx) => {
    setSubjects(prev => prev.filter((_, i) => i !== idx));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        title: newTaskTitle.trim(),
        subject: newTaskSubject.trim() || 'General',
        priority: newTaskPriority,
        completed: false
      }
    ]);
    setNewTaskTitle('');
    setNewTaskSubject('');
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const formatPomoTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const studentPrompts = language === 'hi'
    ? [
        "इंजीनियरिंग के लिए AICTE प्रगति छात्रवृत्ति के नियम क्या हैं?",
        "कठिन गणितीय विषयों को जल्दी याद करने के वैज्ञानिक तरीके",
        "गेट (GATE) और कॉलेज परीक्षाओं को साथ में कैसे मैनेज करें?"
      ]
    : language === 'mr'
    ? [
        "महाडीबीटी (MahaDBT) वर EBC शिष्यवृत्तीसाठी अर्ज कसा करावा?",
        "इंजिनिअरिंगच्या विद्यार्थ्यांसाठी अभ्यासाचे प्रभावी वेळापत्रक",
        "परीक्षेचा ताण कमी करण्यासाठी महत्त्वाच्या टिप्स"
      ]
    : [
        "Which scholarships are available for B.Tech students?",
        "How does the AICTE Pragati Scholarship for girls work?",
        "Best method to prepare for exams using active recall",
        "What documents do I need for National Scholarship Portal (NSP)?"
      ];

  return (
    <div className="animate-fade-in" style={{ padding: '24px 0 48px 0' }}>
      <div className="app-container">
        
        {/* Header Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'var(--student-indigo)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff'
          }}>
            <GraduationCap size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 className="font-heading" style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700' }}>
                {t('studentPageTitle')}
              </h1>
              <span className="badge badge-student">Vidya AI</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.85rem' }}>
              {t('studentPageSubtitle')}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="tab-list">
          <button 
            className={`tab-btn ${activeTab === 'scholarships' ? 'active' : ''}`}
            onClick={() => setActiveTab('scholarships')}
          >
            <GraduationCap size={16} />
            <span>{t('tabScholarships')}</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>({scholarships.length})</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'timetable' ? 'active' : ''}`}
            onClick={() => setActiveTab('timetable')}
          >
            <Calendar size={16} />
            <span>{t('tabTimetable')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'planner' ? 'active' : ''}`}
            onClick={() => setActiveTab('planner')}
          >
            <Clock size={16} />
            <span>{t('tabStudyPlanner')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <Sparkles size={16} />
            <span>{t('tabStudentChat')}</span>
          </button>
        </div>

        {/* TAB 1: SCHOLARSHIP FINDER */}
        {activeTab === 'scholarships' && (
          <div>
            {/* Search & Filter Toolbar */}
            <div className="card-container" style={{ padding: '14px', marginBottom: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', alignItems: 'center' }}>
                
                {/* Search Bar */}
                <div style={{ position: 'relative', gridColumn: 'span 2' }}>
                  <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by scholarship name, field (e.g. Engineering, B.Sc)..."
                    className="input-field"
                    style={{ paddingLeft: '34px', fontSize: '0.88rem' }}
                  />
                </div>

                {/* Education Filter */}
                <div>
                  <select 
                    value={eduFilter} 
                    onChange={(e) => setEduFilter(e.target.value)}
                    className="select-field"
                    style={{ fontSize: '0.85rem' }}
                  >
                    <option value="all">All Education Levels</option>
                    <option value="Engineering">Engineering / B.Tech</option>
                    <option value="Medical">Medical / MBBS</option>
                    <option value="Graduation">Graduation (B.A/B.Sc/B.Com)</option>
                    <option value="Diploma">Diploma / Polytechnic</option>
                    <option value="Class 11">Class 11 & 12</option>
                  </select>
                </div>

                {/* Gender Filter */}
                <div>
                  <select 
                    value={genderFilter} 
                    onChange={(e) => setGenderFilter(e.target.value)}
                    className="select-field"
                    style={{ fontSize: '0.85rem' }}
                  >
                    <option value="all">All Genders</option>
                    <option value="Female">Girls Only Scholarships</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Scholarships Grid */}
            <div className="grid-cols-2" style={{ gap: '16px' }}>
              {scholarships.map((s) => (
                <div 
                  key={s.id}
                  className="card-container"
                  style={{
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                      <div>
                        <span className="badge badge-student" style={{ fontSize: '0.68rem', marginBottom: '4px' }}>
                          {s.category}
                        </span>
                        <h3 className="font-heading" style={{ fontSize: '1.05rem', margin: 0, fontWeight: '600' }}>
                          {s.name}
                        </h3>
                      </div>
                      <span style={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        color: 'var(--farmer-emerald)',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontWeight: '600',
                        fontSize: '0.8rem',
                        whiteSpace: 'nowrap'
                      }}>
                        {s.amount}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                      {s.provider}
                    </p>

                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.5 }}>
                      {s.description}
                    </p>

                    {/* Eligibility Highlights */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '14px' }}>
                      <span className="badge" style={{ background: 'var(--bg-card-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
                        Income: ≤ ₹{(s.income_limit / 100000).toFixed(1)}L/yr
                      </span>
                      <span className="badge" style={{ background: 'var(--bg-card-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
                        State: {s.state}
                      </span>
                      <span className="badge" style={{ background: 'var(--bg-card-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
                        Deadline: {s.deadline}
                      </span>
                    </div>
                  </div>

                  <div style={{
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <button
                      onClick={() => setSelectedDocModal(s)}
                      className="btn-secondary"
                      style={{ fontSize: '0.78rem', padding: '5px 10px' }}
                    >
                      <FileText size={13} />
                      <span>{t('requiredDocs')}</span>
                    </button>

                    <a
                      href={s.portal_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{
                        color: 'var(--student-indigo)',
                        borderColor: 'var(--student-indigo-light)',
                        padding: '5px 12px',
                        fontSize: '0.78rem',
                        fontWeight: '600'
                      }}
                    >
                      <span>{t('applyNow')}</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Document Checklist Modal */}
            {selectedDocModal && (
              <div style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 100,
                padding: '16px'
              }}>
                <div className="card-container" style={{ maxWidth: '480px', width: '100%', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 className="font-heading" style={{ fontSize: '1.1rem', margin: 0 }}>
                      Required Documents Checklist
                    </h3>
                    <button onClick={() => setSelectedDocModal(null)} className="btn-secondary" style={{ padding: '2px 6px', fontSize: '0.8rem' }}>
                      ✕
                    </button>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                    Ensure you have digital copies before applying for <strong>{selectedDocModal.name}</strong>:
                  </p>
                  <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '18px' }}>
                    {selectedDocModal.documents_required?.map((doc, idx) => (
                      <li key={idx} style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                        {doc}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                    <button onClick={() => setSelectedDocModal(null)} className="btn-secondary" style={{ fontSize: '0.82rem' }}>
                      Close
                    </button>
                    <a href={selectedDocModal.portal_url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: '0.82rem' }}>
                      Official Portal
                    </a>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: TIMETABLE GENERATOR */}
        {activeTab === 'timetable' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 360px) 1fr', gap: '20px' }}>
              
              {/* Left Column: Parameters */}
              <div className="card-container" style={{ padding: '20px', height: 'fit-content' }}>
                <h3 className="font-heading" style={{ fontSize: '1.1rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={18} style={{ color: 'var(--student-indigo)' }} />
                  Timetable Parameters
                </h3>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', marginBottom: '4px' }}>
                    Daily Study Target: <span style={{ color: 'var(--student-indigo)' }}>{studyHours} Hours/Day</span>
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="8"
                    step="1"
                    value={studyHours}
                    onChange={(e) => setStudyHours(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--student-indigo)' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    <span>2 hrs</span>
                    <span>4 hrs (Balanced)</span>
                    <span>8 hrs</span>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', marginBottom: '4px' }}>
                    Days per Week:
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => setDaysPerWeek(6)}
                      className={daysPerWeek === 6 ? 'btn-primary' : 'btn-secondary'}
                      style={{ flex: 1, fontSize: '0.8rem', padding: '5px 8px', background: daysPerWeek === 6 ? 'var(--student-indigo)' : undefined }}
                    >
                      6 Days
                    </button>
                    <button
                      onClick={() => setDaysPerWeek(7)}
                      className={daysPerWeek === 7 ? 'btn-primary' : 'btn-secondary'}
                      style={{ flex: 1, fontSize: '0.8rem', padding: '5px 8px', background: daysPerWeek === 7 ? 'var(--student-indigo)' : undefined }}
                    >
                      7 Days
                    </button>
                  </div>
                </div>

                {/* Add Subject Section */}
                <div style={{ marginBottom: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', marginBottom: '6px' }}>
                    Your Subjects:
                  </label>
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                    <input
                      type="text"
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                      placeholder="e.g. Physics..."
                      className="input-field"
                      style={{ flex: 1, fontSize: '0.82rem', padding: '6px 10px' }}
                    />
                    <select
                      value={newSubjectDiff}
                      onChange={(e) => setNewSubjectDiff(e.target.value)}
                      className="select-field"
                      style={{ width: '90px', fontSize: '0.8rem', padding: '6px 6px' }}
                    >
                      <option value="Hard">Hard</option>
                      <option value="Medium">Med</option>
                      <option value="Easy">Easy</option>
                    </select>
                    <button onClick={addSubject} className="btn-secondary" style={{ padding: '6px 10px' }}>
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Subject List Chips */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '160px', overflowY: 'auto' }}>
                    {subjects.map((sub, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'var(--bg-card-subtle)',
                        padding: '5px 8px',
                        borderRadius: '6px',
                        fontSize: '0.78rem'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: sub.difficulty === 'Hard' ? '#EF4444' : sub.difficulty === 'Medium' ? '#F59E0B' : '#10B981'
                          }} />
                          <span style={{ fontWeight: '500' }}>{sub.name}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{sub.difficulty}</span>
                          <button onClick={() => removeSubject(i)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: 0 }}>
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleGenerateTimetable}
                  disabled={generatingTimetable}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    background: 'var(--student-indigo)',
                    fontSize: '0.85rem'
                  }}
                >
                  <Sparkles size={15} />
                  <span>{generatingTimetable ? 'Generating...' : 'Generate Timetable'}</span>
                </button>
              </div>

              {/* Right Column: Output */}
              <div>
                {!generatedTimetable ? (
                  <div className="card-container" style={{ padding: '40px', textAlign: 'center' }}>
                    <Calendar size={40} style={{ color: 'var(--student-indigo)', opacity: 0.4, marginBottom: '12px' }} />
                    <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '6px' }}>
                      Ready to Build Your Schedule
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 16px auto', fontSize: '0.86rem' }}>
                      Set your subjects on the left and click <strong>"Generate Timetable"</strong> for a balanced schedule.
                    </p>
                    <button onClick={handleGenerateTimetable} className="btn-secondary" style={{ fontSize: '0.84rem' }}>
                      <Sparkles size={14} />
                      <span>Generate Now</span>
                    </button>
                  </div>
                ) : (
                  <div className="card-container" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <h3 className="font-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
                          Your Weekly Schedule
                        </h3>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {generatedTimetable.daily_study_hours} hrs/day • {generatedTimetable.total_weekly_hours} total hours/week
                        </span>
                      </div>
                      <button onClick={() => window.print()} className="btn-secondary" style={{ fontSize: '0.78rem', padding: '4px 10px' }}>
                        Print / PDF
                      </button>
                    </div>

                    {/* Schedule Grid */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {Object.entries(generatedTimetable.schedule || {}).map(([day, slots]) => (
                        <div key={day} style={{
                          background: 'var(--bg-card-subtle)',
                          borderRadius: '10px',
                          padding: '12px',
                          border: '1px solid var(--border-color)'
                        }}>
                          <div style={{ fontWeight: '600', fontSize: '0.88rem', color: 'var(--student-indigo)', marginBottom: '6px' }}>
                            {day}
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                            {slots.map((slot, sIdx) => (
                              <div key={sIdx} style={{
                                background: 'var(--bg-card)',
                                padding: '8px 10px',
                                borderRadius: '6px',
                                borderLeft: `3px solid ${slot.difficulty === 'Hard' ? '#EF4444' : slot.difficulty === 'Medium' ? '#F59E0B' : '#10B981'}`,
                                boxShadow: 'var(--shadow-sm)'
                              }}>
                                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                  {slot.time}
                                </div>
                                <div style={{ fontWeight: '600', fontSize: '0.82rem', color: 'var(--text-primary)', margin: '2px 0' }}>
                                  {slot.subject}
                                </div>
                                <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                                  {slot.recommended_activity}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Guidelines */}
                    <div style={{ marginTop: '18px', padding: '12px 14px', background: 'var(--student-indigo-light)', borderRadius: '10px' }}>
                      <h4 className="font-heading" style={{ fontSize: '0.85rem', color: 'var(--student-indigo)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Sparkles size={14} />
                        Study Guidelines:
                      </h4>
                      <ul style={{ paddingLeft: '16px', fontSize: '0.8rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {generatedTimetable.study_tips?.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>

                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: STUDY PLANNER & TASKS */}
        {activeTab === 'planner' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '20px' }}>
              
              {/* Pomodoro Timer */}
              <div className="card-container" style={{ padding: '20px', textAlign: 'center', height: 'fit-content' }}>
                <span className="badge badge-student" style={{ marginBottom: '8px' }}>
                  {pomoMode === 'study' ? 'Focus Session' : 'Break'}
                </span>
                
                <div style={{
                  fontSize: '3rem',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: '700',
                  color: pomoMode === 'study' ? 'var(--student-indigo)' : 'var(--farmer-emerald)',
                  margin: '12px 0',
                  letterSpacing: '-0.02em'
                }}>
                  {formatPomoTime(pomoSeconds)}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
                  <button
                    onClick={() => setPomoActive(!pomoActive)}
                    className="btn-primary"
                    style={{
                      background: pomoActive ? '#EF4444' : 'var(--student-indigo)',
                      padding: '8px 18px',
                      fontSize: '0.88rem'
                    }}
                  >
                    {pomoActive ? <Pause size={15} /> : <Play size={15} />}
                    <span>{pomoActive ? 'Pause' : 'Start'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setPomoActive(false);
                      setPomoSeconds(pomoMode === 'study' ? 25 * 60 : 5 * 60);
                    }}
                    className="btn-secondary"
                    style={{ padding: '8px 10px' }}
                    title="Reset Timer"
                  >
                    <RotateCcw size={15} />
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                  <button
                    onClick={() => { setPomoMode('study'); setPomoSeconds(25 * 60); setPomoActive(false); }}
                    className="btn-secondary"
                    style={{ fontSize: '0.74rem', padding: '3px 8px', opacity: pomoMode === 'study' ? 1 : 0.6 }}
                  >
                    25m Focus
                  </button>
                  <button
                    onClick={() => { setPomoMode('break'); setPomoSeconds(5 * 60); setPomoActive(false); }}
                    className="btn-secondary"
                    style={{ fontSize: '0.74rem', padding: '3px 8px', opacity: pomoMode === 'break' ? 1 : 0.6 }}
                  >
                    5m Break
                  </button>
                </div>
              </div>

              {/* Task Checklist Manager */}
              <div className="card-container" style={{ padding: '20px' }}>
                <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '14px' }}>
                  Milestones & Tasks
                </h3>

                {/* Add Task Form */}
                <form onSubmit={addTask} style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add academic task or milestone..."
                    className="input-field"
                    style={{ flex: 1, minWidth: '180px', fontSize: '0.85rem' }}
                  />
                  <input
                    type="text"
                    value={newTaskSubject}
                    onChange={(e) => setNewTaskSubject(e.target.value)}
                    placeholder="Subject"
                    className="input-field"
                    style={{ width: '120px', fontSize: '0.85rem' }}
                  />
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value)}
                    className="select-field"
                    style={{ width: '90px', fontSize: '0.85rem' }}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Med</option>
                    <option value="Low">Low</option>
                  </select>
                  <button type="submit" className="btn-primary" style={{ background: 'var(--student-indigo)', fontSize: '0.85rem' }}>
                    <Plus size={15} />
                    <span>Add</span>
                  </button>
                </form>

                {/* Task List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {tasks.map((task) => (
                    <div 
                      key={task.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        background: 'var(--bg-card-subtle)',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color)',
                        opacity: task.completed ? 0.6 : 1
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleTask(task.id)}
                          style={{ width: '16px', height: '16px', accentColor: 'var(--student-indigo)', cursor: 'pointer' }}
                        />
                        <div>
                          <div style={{
                            fontSize: '0.88rem',
                            fontWeight: '500',
                            textDecoration: task.completed ? 'line-through' : 'none',
                            color: 'var(--text-primary)'
                          }}>
                            {task.title}
                          </div>
                          <div style={{ display: 'flex', gap: '6px', marginTop: '1px' }}>
                            <span style={{ fontSize: '0.7rem', color: 'var(--student-indigo)', fontWeight: '500' }}>
                              {task.subject}
                            </span>
                            <span style={{
                              fontSize: '0.68rem',
                              color: task.priority === 'High' ? '#EF4444' : '#F59E0B',
                              fontWeight: '500'
                            }}>
                              • {task.priority}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => deleteTask(task.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          padding: '4px'
                        }}
                        title="Delete Task"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>
        )}

        {/* TAB 4: VIDYA AI CHAT */}
        {activeTab === 'chat' && (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <AgentChatWidget
              agentId="student"
              agentName="Vidya Sahayak"
              agentAvatar="🎓"
              themeGradient="var(--student-indigo)"
              suggestedPrompts={studentPrompts}
              placeholderText="Ask Vidya Sahayak about scholarships, timetables, or study strategies..."
            />
          </div>
        )}

      </div>
    </div>
  );
};
