import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { 
  Send, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  RotateCcw, 
  Sparkles, 
  User,
  Bot
} from 'lucide-react';

export const AgentChatWidget = ({ 
  agentId, 
  agentName, 
  agentAvatar = '🤖', 
  themeGradient = 'var(--primary-saffron)',
  suggestedPrompts = [],
  placeholderText = null
}) => {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      role: 'assistant',
      content: `Hello! I am **${agentName}**. How can I help you today? You can ask in English, हिन्दी, or मराठी.`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (messageText = null) => {
    const query = messageText || input;
    if (!query.trim() || loading) return;

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: query
    };

    setMessages(prev => [...prev, userMsg]);
    if (!messageText) setInput('');
    setLoading(true);

    try {
      const historyPayload = messages.map(m => ({ role: m.role, content: m.content }));
      const res = await api.sendChatMessage(agentId, query, historyPayload, language);
      
      const assistantMsg = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: res.reply || "I am processing your request. Please check the details above.",
        suggested_actions: res.suggested_actions || []
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `I am here to assist you with ${agentName}. Please feel free to ask specific questions!`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeech = (msgId, text) => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }

    if (speakingId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*_#`[\]()]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    if (language === 'hi') utterance.lang = 'hi-IN';
    else if (language === 'mr') utterance.lang = 'mr-IN';
    else utterance.lang = 'en-IN';

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (msgId, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClear = () => {
    window.speechSynthesis?.cancel();
    setSpeakingId(null);
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Chat reset. I am **${agentName}**. How may I assist you now?`
      }
    ]);
  };

  const formatMarkdown = (content) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
      
      if (line.startsWith('### ')) {
        return <h4 key={idx} style={{ margin: '8px 0 3px', fontSize: '0.95rem', fontWeight: '600' }} dangerouslySetInnerHTML={{ __html: formatted.replace('### ', '') }} />;
      }
      if (line.startsWith('## ')) {
        return <h3 key={idx} style={{ margin: '10px 0 4px', fontSize: '1.05rem', fontWeight: '600' }} dangerouslySetInnerHTML={{ __html: formatted.replace('## ', '') }} />;
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <div key={idx} style={{ display: 'flex', gap: '6px', margin: '2px 0', paddingLeft: '6px' }}>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^[-*]\s+/, '') }} />
          </div>
        );
      }
      if (/^\d+\.\s/.test(line)) {
        return (
          <div key={idx} style={{ margin: '3px 0', paddingLeft: '6px' }}>
            <span dangerouslySetInnerHTML={{ __html: formatted }} />
          </div>
        );
      }
      if (line.trim() === '') {
        return <div key={idx} style={{ height: '4px' }} />;
      }
      return <p key={idx} style={{ margin: '3px 0' }} dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  };

  return (
    <div className="card-container" style={{ display: 'flex', flexDirection: 'column', height: '580px', overflow: 'hidden' }}>
      
      {/* Header */}
      <div style={{
        padding: '12px 18px',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--bg-card-subtle)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'var(--bg-card)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--border-color)',
            fontSize: '1rem'
          }}>
            {agentAvatar}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <h4 className="font-heading" style={{ fontSize: '0.95rem', margin: 0, fontWeight: '600' }}>
                {agentName}
              </h4>
              <span className="badge badge-saffron" style={{ fontSize: '0.62rem', padding: '1px 5px' }}>
                Online
              </span>
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              Multilingual (EN / HI / MR)
            </span>
          </div>
        </div>

        <button
          onClick={handleClear}
          title="Clear Conversation"
          style={{
            background: 'transparent',
            border: '1px solid var(--border-color)',
            borderRadius: '7px',
            padding: '5px 9px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem'
          }}
        >
          <RotateCcw size={12} />
          <span>{t('clear')}</span>
        </button>
      </div>

      {/* Message List */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        background: 'var(--bg-main)'
      }}>
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'flex-start',
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                maxWidth: isUser ? '82%' : '88%'
              }}
            >
              {!isUser && (
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '7px',
                  background: 'var(--bg-card)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.88rem',
                  flexShrink: 0,
                  border: '1px solid var(--border-color)',
                  marginTop: '2px'
                }}>
                  {agentAvatar}
                </div>
              )}

              <div style={{
                background: isUser ? 'var(--primary-saffron)' : 'var(--bg-card)',
                color: isUser ? '#FFFFFF' : 'var(--text-primary)',
                padding: '10px 14px',
                borderRadius: isUser ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                border: isUser ? 'none' : '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
                fontSize: '0.88rem',
                lineHeight: 1.5
              }}>
                <div>
                  {formatMarkdown(msg.content)}
                </div>

                {/* Assistant Message Actions */}
                {!isUser && (
                  <div style={{
                    marginTop: '6px',
                    paddingTop: '6px',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)'
                  }}>
                    <button
                      onClick={() => handleSpeech(msg.id, msg.content)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: speakingId === msg.id ? 'var(--primary-saffron)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px',
                        padding: 0
                      }}
                    >
                      {speakingId === msg.id ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      <span>{speakingId === msg.id ? t('speechStop') : t('speechPlay')}</span>
                    </button>

                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: copiedId === msg.id ? '#10B981' : 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px',
                        padding: 0
                      }}
                    >
                      {copiedId === msg.id ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedId === msg.id ? t('copied') : t('copy')}</span>
                    </button>
                  </div>
                )}
              </div>

              {isUser && (
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '7px',
                  background: 'var(--bg-card-subtle)',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  flexShrink: 0,
                  border: '1px solid var(--border-color)',
                  marginTop: '2px'
                }}>
                  <User size={15} />
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '7px',
              background: 'var(--bg-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border-color)'
            }}>
              {agentAvatar}
            </div>
            <div style={{
              background: 'var(--bg-card)',
              padding: '8px 14px',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)'
            }}>
              <Sparkles size={14} style={{ color: 'var(--primary-saffron)' }} />
              <span>{t('loading')}</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      {suggestedPrompts.length > 0 && (
        <div style={{
          padding: '6px 14px',
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          gap: '6px',
          overflowX: 'auto',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            Suggestions:
          </span>
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              disabled={loading}
              style={{
                background: 'var(--bg-card-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '3px 10px',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input Composer */}
      <form
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        style={{
          padding: '10px 14px',
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-card)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholderText || t('chatPlaceholder')}
          disabled={loading}
          className="input-field"
          style={{ flex: 1, padding: '8px 12px', fontSize: '0.88rem' }}
        />

        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="btn-primary"
          style={{
            padding: '8px 14px',
            opacity: (!input.trim() || loading) ? 0.5 : 1,
            cursor: (!input.trim() || loading) ? 'not-allowed' : 'pointer'
          }}
        >
          <Send size={14} />
          <span>{t('send')}</span>
        </button>
      </form>

    </div>
  );
};
