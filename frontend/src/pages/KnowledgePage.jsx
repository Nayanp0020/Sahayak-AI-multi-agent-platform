import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { sampleDocText, sampleCsvText } from '../services/mockData';
import { AgentChatWidget } from '../components/AgentChatWidget';
import { 
  BookOpen, 
  FileText, 
  Table, 
  HelpCircle, 
  Sparkles, 
  Upload, 
  Copy, 
  Check, 
  Send, 
  BarChart2
} from 'lucide-react';

export const KnowledgePage = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('summarizer');

  // Tab 1: Summarizer State
  const [docText, setDocText] = useState('');
  const [docName, setDocName] = useState('Document');
  const [summaryType, setSummaryType] = useState('key_points');
  const [summaryOutput, setSummaryOutput] = useState(null);
  const [summarizing, setSummarizing] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Tab 2: CSV Analyzer State
  const [csvInput, setCsvInput] = useState('');
  const [csvFilename, setCsvFilename] = useState('crop_report.csv');
  const [csvResult, setCsvResult] = useState(null);
  const [analyzingCsv, setAnalyzingCsv] = useState(false);

  // Tab 3: Document Q&A State
  const [qaDocText, setQaDocText] = useState('');
  const [qaQuestion, setQaQuestion] = useState('');
  const [qaAnswer, setQaAnswer] = useState(null);
  const [askingQa, setAskingQa] = useState(false);

  // Summarize Handler
  const handleSummarize = async () => {
    if (!docText.trim()) {
      alert("Please paste document text or load a sample document.");
      return;
    }
    setSummarizing(true);
    try {
      const res = await api.summarizeDocument({
        text_content: docText,
        document_name: docName,
        summary_type: summaryType,
        language
      });
      setSummaryOutput(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setSummarizing(false);
    }
  };

  // CSV Analyze Handler
  const handleAnalyzeCsv = async () => {
    if (!csvInput.trim()) {
      alert("Please paste CSV data or load the sample CSV.");
      return;
    }
    setAnalyzingCsv(true);
    try {
      const res = await api.analyzeCsv(csvInput, csvFilename);
      setCsvResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzingCsv(false);
    }
  };

  // Document QA Handler
  const handleAskDoc = async (e) => {
    e.preventDefault();
    if (!qaDocText.trim() || !qaQuestion.trim()) return;
    setAskingQa(true);
    try {
      const res = await api.askDocument(qaDocText, qaQuestion, language);
      setQaAnswer(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setAskingQa(false);
    }
  };

  const handleFileUpload = (e, target) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (target === 'doc') {
        setDocText(event.target.result);
        setDocName(file.name);
      } else if (target === 'csv') {
        setCsvInput(event.target.result);
        setCsvFilename(file.name);
      } else if (target === 'qa') {
        setQaDocText(event.target.result);
      }
    };
    reader.readAsText(file);
  };

  const knowledgePrompts = language === 'hi'
    ? [
        "दस्तावेज़ में से महत्वपूर्ण तारीखें और आंकड़े निकालें",
        "इस सरकारी परिपत्र के मुख्य नियम क्या हैं?",
        "सीएसवी डेटा में उच्चतम उत्पादन वाले राज्य बताएं"
      ]
    : language === 'mr'
    ? [
        "या दस्तऐवजातील मुख्य कायदेशीर तरतुदी कोणत्या आहेत?",
        "सीएसवी फाईलमधील सरासरी आणि आकडेवारी स्पष्ट करा",
        "या अहवालातील प्रमुख शिफारशी मराठीत सांगा"
      ]
    : [
        "Summarize the key points and action items of this document",
        "What are the major statistical trends in this CSV spreadsheet?",
        "Extract all eligibility requirements and deadlines mentioned in the text"
      ];

  return (
    <div className="animate-fade-in" style={{ padding: '24px 0 48px 0' }}>
      <div className="app-container">
        
        {/* Header Banner */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'var(--knowledge-cyan)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff'
          }}>
            <BookOpen size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 className="font-heading" style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700' }}>
                {t('knowledgePageTitle')}
              </h1>
              <span className="badge badge-knowledge">Gyan AI</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.85rem' }}>
              {t('knowledgePageSubtitle')}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-list">
          <button 
            className={`tab-btn ${activeTab === 'summarizer' ? 'active' : ''}`}
            onClick={() => setActiveTab('summarizer')}
          >
            <FileText size={16} />
            <span>{t('tabSummarizer')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'csv' ? 'active' : ''}`}
            onClick={() => setActiveTab('csv')}
          >
            <Table size={16} />
            <span>{t('tabCsvAnalyzer')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'qa' ? 'active' : ''}`}
            onClick={() => setActiveTab('qa')}
          >
            <HelpCircle size={16} />
            <span>{t('tabDocQA')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <Sparkles size={16} />
            <span>{t('tabKnowledgeChat')}</span>
          </button>
        </div>

        {/* TAB 1: DOCUMENT SUMMARIZER */}
        {activeTab === 'summarizer' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 420px) 1fr', gap: '20px' }}>
            
            {/* Input Column */}
            <div className="card-container" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h3 className="font-heading" style={{ fontSize: '1.05rem', margin: 0 }}>
                  Source Document Text
                </h3>
                <button
                  onClick={() => { setDocText(sampleDocText); setDocName('National_Education_Policy.txt'); }}
                  className="btn-secondary"
                  style={{ fontSize: '0.72rem', padding: '3px 8px' }}
                >
                  Load Sample
                </button>
              </div>

              {/* Upload Input */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px dashed var(--border-color)',
                  background: 'var(--bg-card-subtle)',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)'
                }}>
                  <Upload size={14} style={{ color: 'var(--knowledge-cyan)' }} />
                  <span>Upload .txt, .pdf, or .md</span>
                  <input
                    type="file"
                    accept=".txt,.md,.pdf,.csv"
                    onChange={(e) => handleFileUpload(e, 'doc')}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              <textarea
                rows={11}
                value={docText}
                onChange={(e) => setDocText(e.target.value)}
                placeholder="Paste any article, government notice, or circular text here..."
                className="textarea-field"
                style={{ marginBottom: '12px', fontSize: '0.84rem' }}
              />

              <div style={{ marginBottom: '12px' }}>
                <select
                  value={summaryType}
                  onChange={(e) => setSummaryType(e.target.value)}
                  className="select-field"
                  style={{ fontSize: '0.84rem' }}
                >
                  <option value="key_points">Executive Summary & Key Points</option>
                  <option value="tldr">Brief TL;DR (3 Sentences)</option>
                  <option value="action_items">Action Items & Deadlines Only</option>
                </select>
              </div>

              <button
                onClick={handleSummarize}
                disabled={summarizing || !docText.trim()}
                className="btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  background: 'var(--knowledge-cyan)',
                  fontSize: '0.85rem'
                }}
              >
                <Sparkles size={15} />
                <span>{summarizing ? 'Summarizing...' : 'Summarize Document'}</span>
              </button>
            </div>

            {/* Output Column */}
            <div>
              {!summaryOutput ? (
                <div className="card-container" style={{ padding: '40px', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={40} style={{ color: 'var(--knowledge-cyan)', opacity: 0.4, marginBottom: '12px' }} />
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '6px' }}>
                    AI Summary Results
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '380px', fontSize: '0.85rem' }}>
                    Upload or paste text on the left and click <strong>"Summarize Document"</strong> to extract key points and action items.
                  </p>
                </div>
              ) : (
                <div className="card-container" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                    <div>
                      <span className="badge badge-knowledge" style={{ fontSize: '0.65rem' }}>
                        Summary Generated
                      </span>
                      <h4 className="font-heading" style={{ fontSize: '1.05rem', margin: '2px 0 0 0' }}>
                        {summaryOutput.document_name}
                      </h4>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Original: {summaryOutput.original_word_count} words
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(summaryOutput.summary);
                        setCopiedSummary(true);
                        setTimeout(() => setCopiedSummary(false), 2000);
                      }}
                      className="btn-secondary"
                      style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                    >
                      {copiedSummary ? <Check size={13} style={{ color: '#10B981' }} /> : <Copy size={13} />}
                      <span>{copiedSummary ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div style={{ fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>
                    {summaryOutput.summary}
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: CSV DATA ANALYZER */}
        {activeTab === 'csv' && (
          <div>
            <div className="card-container" style={{ padding: '20px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
                    CSV Data Profiler & Insights Engine
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                    Compute automated column statistics, averages, and trend insights from tabular data.
                  </p>
                </div>

                <button
                  onClick={() => { setCsvInput(sampleCsvText); setCsvFilename('crop_production_report.csv'); }}
                  className="btn-secondary"
                  style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                >
                  Load Sample Dataset
                </button>
              </div>

              {/* Upload Input */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px dashed var(--border-color)',
                  background: 'var(--bg-card-subtle)',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)'
                }}>
                  <Upload size={14} style={{ color: 'var(--knowledge-cyan)' }} />
                  <span>Upload .csv File</span>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={(e) => handleFileUpload(e, 'csv')}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              <textarea
                rows={5}
                value={csvInput}
                onChange={(e) => setCsvInput(e.target.value)}
                placeholder="Paste raw CSV content with header row..."
                className="textarea-field"
                style={{ fontFamily: 'monospace', fontSize: '0.78rem', marginBottom: '12px' }}
              />

              <button
                onClick={handleAnalyzeCsv}
                disabled={analyzingCsv || !csvInput.trim()}
                className="btn-primary"
                style={{
                  background: 'var(--knowledge-cyan)',
                  fontSize: '0.85rem'
                }}
              >
                <BarChart2 size={15} />
                <span>{analyzingCsv ? 'Computing...' : 'Analyze CSV Dataset'}</span>
              </button>
            </div>

            {/* CSV Results Breakdown */}
            {csvResult && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                {/* AI Story */}
                <div className="card-container" style={{ padding: '20px' }}>
                  <h4 className="font-heading" style={{ fontSize: '1rem', marginBottom: '10px', color: 'var(--knowledge-cyan)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Sparkles size={16} />
                    AI Findings & Analytical Summary
                  </h4>
                  <div style={{ fontSize: '0.88rem', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                    {csvResult.ai_insights}
                  </div>
                </div>

                {/* Numeric Columns Metrics */}
                {csvResult.numeric_metrics && Object.keys(csvResult.numeric_metrics).length > 0 && (
                  <div className="card-container" style={{ padding: '20px' }}>
                    <h4 className="font-heading" style={{ fontSize: '1rem', marginBottom: '12px' }}>
                      Calculated Column Metrics
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                      {Object.entries(csvResult.numeric_metrics).map(([colName, stats]) => (
                        <div key={colName} style={{
                          background: 'var(--bg-card-subtle)',
                          padding: '12px',
                          borderRadius: '8px',
                          border: '1px solid var(--border-color)'
                        }}>
                          <div style={{ fontWeight: '600', fontSize: '0.82rem', color: 'var(--knowledge-cyan)', marginBottom: '6px' }}>
                            {colName}
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', fontSize: '0.76rem' }}>
                            <div>Avg: <strong>{stats.avg.toLocaleString()}</strong></div>
                            <div>Total: <strong>{stats.total.toLocaleString()}</strong></div>
                            <div>Min: <strong>{stats.min.toLocaleString()}</strong></div>
                            <div>Max: <strong>{stats.max.toLocaleString()}</strong></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Table Data Preview */}
                <div className="card-container" style={{ padding: '20px', overflowX: 'auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h4 className="font-heading" style={{ fontSize: '1rem', margin: 0 }}>
                      Dataset Preview ({csvResult.total_rows} Rows)
                    </h4>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Showing top {csvResult.preview_rows?.length} records
                    </span>
                  </div>

                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ background: 'var(--bg-card-subtle)', borderBottom: '1px solid var(--border-color)' }}>
                        {csvResult.headers?.map((h) => (
                          <th key={h} style={{ padding: '8px 10px', fontWeight: '600', color: 'var(--text-primary)' }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {csvResult.preview_rows?.map((row, rIdx) => (
                        <tr key={rIdx} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          {csvResult.headers?.map((h) => (
                            <td key={h} style={{ padding: '6px 10px', color: 'var(--text-secondary)' }}>
                              {row[h]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

          </div>
        )}

        {/* TAB 3: DOCUMENT Q&A (RAG) */}
        {activeTab === 'qa' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 380px) 1fr', gap: '20px' }}>
            
            {/* Left Column */}
            <div className="card-container" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 className="font-heading" style={{ fontSize: '1.05rem', margin: 0 }}>
                  Grounding Context
                </h3>
                <button
                  onClick={() => setQaDocText(sampleDocText)}
                  className="btn-secondary"
                  style={{ fontSize: '0.72rem', padding: '3px 8px' }}
                >
                  Load Sample
                </button>
              </div>

              <textarea
                rows={14}
                value={qaDocText}
                onChange={(e) => setQaDocText(e.target.value)}
                placeholder="Paste the document or text against which you want to query..."
                className="textarea-field"
                style={{ fontSize: '0.82rem' }}
              />
            </div>

            {/* Right Column */}
            <div className="card-container" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 className="font-heading" style={{ fontSize: '1.1rem', marginBottom: '12px' }}>
                  Ask Questions with Grounded Citations
                </h3>

                {qaAnswer && (
                  <div style={{
                    padding: '14px',
                    borderRadius: '10px',
                    background: 'var(--bg-card-subtle)',
                    border: '1px solid var(--border-color)',
                    marginBottom: '16px'
                  }}>
                    <div style={{ fontWeight: '600', fontSize: '0.88rem', color: 'var(--knowledge-cyan)', marginBottom: '6px' }}>
                      Q: {qaAnswer.question}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)', lineHeight: 1.5, whiteSpace: 'pre-line' }}>
                      {qaAnswer.answer}
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Grounded via {qaAnswer.context_chunks_used} relevant document snippets
                    </div>
                  </div>
                )}
              </div>

              {/* Form */}
              <form onSubmit={handleAskDoc} style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <input
                  type="text"
                  value={qaQuestion}
                  onChange={(e) => setQaQuestion(e.target.value)}
                  placeholder="Ask a question about the document text..."
                  className="input-field"
                  style={{ flex: 1, fontSize: '0.85rem' }}
                />
                <button
                  type="submit"
                  disabled={askingQa || !qaDocText.trim() || !qaQuestion.trim()}
                  className="btn-primary"
                  style={{ background: 'var(--knowledge-cyan)', fontSize: '0.85rem' }}
                >
                  <Send size={14} />
                  <span>{askingQa ? 'Searching...' : 'Ask'}</span>
                </button>
              </form>

            </div>

          </div>
        )}

        {/* TAB 4: GYAN AI CHAT */}
        {activeTab === 'chat' && (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <AgentChatWidget
              agentId="knowledge"
              agentName="Gyan Sahayak"
              agentAvatar="📚"
              themeGradient="var(--knowledge-cyan)"
              suggestedPrompts={knowledgePrompts}
              placeholderText="Ask Gyan Sahayak to analyze documents, extract statistics, or summarize text..."
            />
          </div>
        )}

      </div>
    </div>
  );
};
