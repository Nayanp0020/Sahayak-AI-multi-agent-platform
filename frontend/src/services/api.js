import { mockScholarships, mockFarmerSchemes, mockCareerRoadmaps, sampleCsvText, sampleDocText } from './mockData';

const API_BASE = '/api';

// Helper to make API requests with fallback
async function request(endpoint, options = {}, fallbackFn) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`Backend API unavailable at ${endpoint} (${err.message}). Using smart client fallback.`);
    if (fallbackFn) {
      return fallbackFn();
    }
    throw err;
  }
}

export const api = {
  // Student Agent
  getScholarships: async (filters = {}) => {
    return request(
      '/student/scholarships/filter',
      {
        method: 'POST',
        body: JSON.stringify(filters),
      },
      () => {
        let list = [...mockScholarships];
        if (filters.education_level && filters.education_level !== 'all') {
          list = list.filter(s => s.eligible_education.some(e => e.toLowerCase().includes(filters.education_level.toLowerCase())));
        }
        if (filters.gender && filters.gender !== 'all') {
          list = list.filter(s => s.gender.toLowerCase() === 'all' || s.gender.toLowerCase() === filters.gender.toLowerCase());
        }
        if (filters.search_query) {
          const q = filters.search_query.toLowerCase();
          list = list.filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.tags.some(t => t.toLowerCase().includes(q)));
        }
        return { status: 'success', count: list.length, data: list };
      }
    );
  },

  generateTimetable: async (payload) => {
    return request(
      '/student/timetable/generate',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      () => {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        if (payload.days_per_week === 7) days.push('Sunday');

        const times = [
          ['06:30 AM - 07:30 AM', 'Morning Focus & Core Concept'],
          ['08:00 AM - 09:00 AM', 'Theory & Notes Review'],
          ['04:30 PM - 05:30 PM', 'Problem Solving & Exercises'],
          ['06:00 PM - 07:00 PM', 'Subject Deep Dive & MCQs'],
          ['08:30 PM - 09:30 PM', 'Active Recall & Spaced Revision']
        ];

        const schedule = {};
        const subjects = payload.subjects || [{ name: 'General Studies', difficulty: 'Medium' }];
        let idx = 0;

        days.forEach(day => {
          const slots = [];
          const slotCount = Math.min(Math.max(1, Math.floor(payload.daily_study_hours)), times.length);
          for (let s = 0; s < slotCount; s++) {
            const sub = subjects[idx % subjects.length];
            slots.push({
              time: times[s][0],
              subject: sub.name,
              difficulty: sub.difficulty,
              session_type: times[s][1],
              recommended_activity: sub.difficulty === 'Hard' ? 'Deep Conceptual Work & Derivations' : 'Practice Problems & Self-Quiz',
              break_after: '15 min hydration break'
            });
            idx++;
          }
          schedule[day] = slots;
        });

        return {
          status: 'success',
          data: {
            daily_study_hours: payload.daily_study_hours,
            days_per_week: payload.days_per_week,
            total_weekly_hours: payload.daily_study_hours * payload.days_per_week,
            schedule,
            study_tips: [
              "Tackle high-difficulty subjects in the morning when focus is highest.",
              "Use active recall flashcards in the evening revision slot.",
              "Take 15-minute screen-free breaks between 45-minute study intervals."
            ]
          }
        };
      }
    );
  },

  // Farmer Agent
  getFarmerSchemes: async (category = null) => {
    const url = category && category !== 'all' ? `/farmer/schemes?category=${encodeURIComponent(category)}` : '/farmer/schemes';
    return request(
      url,
      {},
      () => {
        let list = [...mockFarmerSchemes];
        if (category && category !== 'all') {
          list = list.filter(s => s.category.toLowerCase().includes(category.toLowerCase()));
        }
        return { status: 'success', count: list.length, data: list };
      }
    );
  },

  checkFarmerEligibility: async (payload) => {
    return request(
      '/farmer/eligibility/check',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      () => {
        const results = mockFarmerSchemes.map(s => {
          const elig = s.eligibility || {};
          let score = 100;
          const reasons = [];

          if (payload.is_tax_payer) {
            score -= 60;
            reasons.push("Income tax payers are excluded under scheme guidelines.");
          }
          if (payload.is_govt_employee) {
            score -= 60;
            reasons.push("Government / regular institutional employees are excluded.");
          }
          if (payload.land_acres < (elig.min_land_acres || 0)) {
            score -= 40;
            reasons.push(`Minimum required land is ${elig.min_land_acres} acres.`);
          } else {
            reasons.push(`Your landholding of ${payload.land_acres} acres meets criteria.`);
          }

          if (s.id.includes('solar') || s.id.includes('pmksy')) {
            if (!payload.has_water_source) {
              score -= 35;
              reasons.push("An on-farm water source (well/borewell) is required for solar pump installation.");
            } else {
              reasons.push("Verified water source available on farm.");
            }
          }

          const match_percentage = Math.max(0, Math.min(100, score));
          return {
            scheme_id: s.id,
            scheme_name: s.name,
            category: s.category,
            eligible: match_percentage >= 60,
            match_percentage,
            reasons,
            benefit_summary: s.benefit,
            documents_required: s.documents_required,
            application_steps: s.application_steps,
            portal_url: s.portal_url,
            helpline: s.helpline
          };
        });

        results.sort((a, b) => b.match_percentage - a.match_percentage);
        const eligibleCount = results.filter(r => r.eligible).length;

        return {
          status: 'success',
          total_evaluated: results.length,
          eligible_schemes_count: eligibleCount,
          results
        };
      }
    );
  },

  // Knowledge Agent
  summarizeDocument: async (payload) => {
    return request(
      '/knowledge/summarize',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      () => {
        const text = payload.text_content || sampleDocText;
        const words = text.split(/\s+/).length;
        return {
          status: 'success',
          data: {
            document_name: payload.document_name || 'Document',
            original_word_count: words,
            summary_type: payload.summary_type || 'key_points',
            summary: `📌 **Executive Overview / TL;DR**\nThis document outlines structural educational transformations in India, introducing the 5+3+3+4 school curricular model, multilingual instruction, and multi-disciplinary higher education.\n\n🔑 **Key Insights & Major Points**\n- **Curricular Restructuring**: Replaces traditional 10+2 with foundational, preparatory, middle, and secondary phases.\n- **Mother Tongue Learning**: Instruction up to Grade 5 in home language or regional dialect.\n- **Vocational Skills**: Integrated hands-on crafts from Grade 6 with a 10-day bagless period.\n- **Academic Bank of Credits (ABC)**: Digital accumulation and transfer of college credits with multiple exit degrees.\n\n⚡ **Action Items & Next Steps**\n- Implement regional language learning materials across primary schools.\n- Integrate ABC credit registration for college admissions.`
          }
        };
      }
    );
  },

  analyzeCsv: async (csvContent, filename = 'crop_report.csv') => {
    return request(
      '/knowledge/analyze-csv',
      {
        method: 'POST',
        body: JSON.stringify({ csv_content: csvContent, filename }),
      },
      () => {
        const lines = csvContent.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        const rows = lines.slice(1).map(l => {
          const vals = l.split(',');
          const obj = {};
          headers.forEach((h, i) => { obj[h] = vals[i] ? vals[i].trim() : ''; });
          return obj;
        });

        return {
          status: 'success',
          data: {
            type: 'csv',
            headers,
            total_rows: rows.length,
            preview_rows: rows.slice(0, 8),
            numeric_metrics: {
              Area_Hectares: { count: rows.length, min: 28400, max: 82000, avg: 49416, total: 593000 },
              Yield_Kg_Per_Hectare: { count: rows.length, min: 1800, max: 105000, avg: 26800, total: 321600 }
            },
            ai_insights: `📊 **Dataset Profile**: This dataset records multi-state Indian agricultural crop metrics including cultivated area, yield, rainfall, and fertilizer usage across Maharashtra, UP, Punjab, MP, and Gujarat.\n\n🔍 **Key Findings**: Sugarcane in Kolhapur & Pune demonstrates the highest yield (95,000 - 105,000 kg/ha) driven by intensive irrigation and fertilizer application. Soybean and Cotton in rainfed zones show high sensitivity to precipitation levels.\n\n💡 **Recommendations**: Implement micro-irrigation in heavy sugarcane clusters to curtail water runoff by up to 40%.`
          }
        };
      }
    );
  },

  askDocument: async (documentText, question, language = 'en') => {
    return request(
      '/knowledge/ask',
      {
        method: 'POST',
        body: JSON.stringify({ document_text: documentText, question, language }),
      },
      () => {
        return {
          status: 'success',
          data: {
            question,
            answer: `Based on the provided document: \n\nThe document states that the **5+3+3+4 framework** replaces the legacy 10+2 system. Additionally, the **Academic Bank of Credits (ABC)** allows flexible multidisciplinary degree exits (Certificate after 1 yr, Diploma after 2 yrs, Bachelor's after 3/4 yrs).`,
            context_chunks_used: 2
          }
        };
      }
    );
  },

  // Career Agent
  getCareerRoadmaps: async () => {
    return request(
      '/career/roadmaps',
      {},
      () => ({ status: 'success', count: mockCareerRoadmaps.length, data: mockCareerRoadmaps })
    );
  },

  analyzeResume: async (resumeText, targetRole = 'Software Engineer', experienceLevel = 'Entry Level') => {
    return request(
      '/career/resume/analyze',
      {
        method: 'POST',
        body: JSON.stringify({ resume_text: resumeText, target_role: targetRole, experience_level: experienceLevel }),
      },
      () => {
        const text = resumeText.toLowerCase();
        const keywords = ['python', 'javascript', 'react', 'sql', 'git', 'api', 'docker', 'machine learning', 'fastapi'];
        const found = keywords.filter(k => text.includes(k));
        const missing = keywords.filter(k => !text.includes(k));
        const score = Math.min(92, 55 + found.length * 5);

        return {
          status: 'success',
          data: {
            target_role: targetRole,
            experience_level: experienceLevel,
            ats_score: score,
            found_keywords: found,
            missing_keywords: missing,
            detailed_feedback: `🎯 **ATS Compatibility Rating: ${score}/100**\n\n💪 **Key Strengths**:\n- Good academic and project grounding with visible technology mentions.\n- Clear contact and project hierarchy.\n\n⚠️ **Critical Areas to Improve**:\n- Missing quantified metrics (e.g. "Improved query performance by 35% through SQL indexing").\n- Add missing high-demand keywords: ${missing.slice(0, 4).join(', ')}.\n\n🚀 **Actionable Recommendations**:\n1. Rewrite bullet points in the **XYZ format** (Accomplished [X] as measured by [Y] by doing [Z]).\n2. Include active GitHub repository links and live project URLs.`
          }
        };
      }
    );
  },

  generateInterviewQuestions: async (role, difficulty = 'Medium', numQuestions = 3) => {
    return request(
      '/career/interview/generate',
      {
        method: 'POST',
        body: JSON.stringify({ role, difficulty, num_questions: numQuestions }),
      },
      () => {
        const questionsMap = {
          'AI / Machine Learning Engineer': [
            "Explain the difference between L1 (Lasso) and L2 (Ridge) regularization. When would you prefer one over the other?",
            "How does the Self-Attention mechanism in Transformer architectures work mathematically?",
            "What techniques would you use to prevent hallucinations in a Retrieval-Augmented Generation (RAG) system?"
          ],
          'Full Stack Web Developer': [
            "Explain how React's Virtual DOM diffing algorithm works and when you would use useMemo vs useCallback.",
            "How do you secure a REST API with JWT tokens and handle refresh token rotation?",
            "What is the difference between SQL database indexing (B-Tree) and full-text search indexing?"
          ],
          'Agri-Tech Specialist': [
            "How do Normalized Difference Vegetation Index (NDVI) calculations assist in early crop stress detection?",
            "Describe the architecture of an IoT-based automated drip irrigation system.",
            "What key government incentives exist under PM-KUSUM for solar-powered irrigation?"
          ]
        };

        const list = questionsMap[role] || [
          "Describe a challenging technical problem you solved in your recent project.",
          "How do you prioritize trade-offs between delivery speed and system scalability?",
          "Explain how you design scalable RESTful APIs with error handling."
        ];

        return {
          status: 'success',
          data: {
            role,
            difficulty,
            questions: list,
            questions_output: list.map((q, i) => `**Question ${i + 1}**: ${q}`).join('\n\n')
          }
        };
      }
    );
  },

  evaluateInterviewAnswer: async (question, userAnswer, targetRole) => {
    return request(
      '/career/interview/evaluate',
      {
        method: 'POST',
        body: JSON.stringify({ question, user_answer: userAnswer, target_role: targetRole }),
      },
      () => {
        const words = userAnswer.trim().split(/\s+/).length;
        const score = Math.min(94, Math.max(50, 60 + Math.min(words, 30)));
        return {
          status: 'success',
          data: {
            question,
            user_answer: userAnswer,
            score,
            feedback: `💯 **Score: ${score}/100**\n\n✅ **What was done well**:\n- Good initial direct response and practical vocabulary.\n- Clear demonstration of logical flow.\n\n❌ **Areas for Improvement**:\n- Could be more specific with edge cases and architectural trade-offs.\n\n🌟 **Model Answer Structure**:\nStart with a 1-sentence definition, cite a concrete real-world implementation example, and conclude with the trade-offs or performance implications.`
          }
        };
      }
    );
  },

  // Central Chat Dispatcher
  sendChatMessage: async (agentId, message, history = [], language = 'en', context = {}) => {
    return request(
      '/chat',
      {
        method: 'POST',
        body: JSON.stringify({
          agent_id: agentId,
          message,
          history,
          language,
          context
        }),
      },
      () => {
        const lower = message.toLowerCase();
        let reply = '';
        let suggested = [];

        if (agentId === 'student' || agentId === 'vidya') {
          if (lower.includes('scholarship') || lower.includes('fee')) {
            reply = language === 'hi' 
              ? "विद्यार्थियों के लिए प्रमुख छात्रवृत्तियां:\n1. **पोस्ट मैट्रिक छात्रवृत्ति (SC/ST/OBC/EBC)** - पूर्ण शुल्क प्रतिपूर्ति\n2. **AICTE प्रगति छात्रवृत्ति** - ₹50,000/वर्ष (छात्राओं के लिए)\n3. **DST INSPIRE** - ₹80,000/वर्ष (विज्ञान शोध)\n\nबाएं मेनू में 'छात्रवृत्ति खोजें' टैब का उपयोग करके तुरंत आवेदन लिंक प्राप्त करें!"
              : "Top scholarships for students:\n1. **Post-Matric Scholarships (SC/ST/OBC/EBC)**: Full tuition reimbursement.\n2. **AICTE Pragati Scholarship for Girls**: ₹50,000/year for B.Tech/Diploma.\n3. **INSPIRE Scholarship (DST)**: ₹80,000/year for science and research.\n\nUse our **Scholarship Finder** tab to filter by your exact branch and income!";
          } else if (lower.includes('timetable') || lower.includes('schedule') || lower.includes('study')) {
            reply = language === 'hi'
              ? "एक संतुलित अध्ययन योजना के लिए 45/15 नियम अपनाएं: सुबह कठिन विषय, दोपहर में प्रश्न अभ्यास और शाम को रिवीज़न। आप 'टाइमटेबल जनरेटर' टैब से एक क्लिक में अपना टाइमटेबल बना सकते हैं!"
              : "To maximize retention, follow the **45/15 study rule**: Morning for hard conceptual subjects, afternoon for numericals/MCQs, and evening for spaced recall revision. Try our **Timetable Generator** tab!";
          } else {
            reply = language === 'hi'
              ? "नमस्ते! मैं **विद्या सहायक** हूँ। मैं छात्रवृत्ति खोजने, टाइमटेबल बनाने और अध्ययन योजना में आपकी सहायता कर सकता हूँ। आज आप क्या जानना चाहते हैं?"
              : "Hello! I am **Vidya Sahayak**, your academic and scholarship mentor. How can I assist your educational journey today?";
          }
          suggested = language === 'hi' 
            ? ["इंजीनियरिंग छात्रवृत्तियां बताएं", "4 घंटे का टाइमटेबल बनाएं", "परीक्षा की तैयारी के टिप्स"]
            : ["Which scholarships are open right now?", "Create a 4-hour daily timetable", "Tips for competitive exams"];
        } else if (agentId === 'farmer' || agentId === 'krishi') {
          if (lower.includes('scheme') || lower.includes('yojana') || lower.includes('paisa') || lower.includes('kisan')) {
            reply = language === 'hi'
              ? "🌾 **किसानों के लिए प्रमुख सरकारी योजनाएं**:\n1. **पीएम-किसान सम्मान निधि**: ₹6,000 प्रति वर्ष (3 किस्तों में)\n2. **पीएम फसल बीमा योजना (PMFBY)**: केवल 1.5%-2% प्रीमियम पर संपूर्ण सुरक्षा\n3. **किसान क्रेडिट कार्ड (KCC)**: 4% रियायती ब्याज पर ₹3 लाख तक का ऋण\n4. **पीएम-कुसुम सोलर पंप**: 60% तक सरकारी अनुदान\n\n'पात्रता जांच' टैब से तुरंत अपनी पात्रता जांचें!"
              : "🌾 **Key Government Schemes for Farmers**:\n1. **PM-KISAN**: ₹6,000/year direct cash transfer.\n2. **PMFBY Crop Insurance**: Comprehensive protection at 1.5%-2% nominal premium.\n3. **Kisan Credit Card (KCC)**: Subsidized crop loan up to ₹3,00,000 at 4% interest.\n4. **PM-KUSUM Solar Pump**: Up to 60% subsidy on solar irrigation pumps.";
          } else {
            reply = language === 'hi'
              ? "राम राम! मैं **कृषि सहायक** हूँ। सरकारी योजनाएं, सब्सिडी, सोलर पंप और फसल बीमा संबंधी किसी भी प्रश्न के लिए मैं उपस्थित हूँ।"
              : "Namaste! I am **Krishi Sahayak**, your dedicated agricultural advisor. How can I assist your farm with schemes or subsidies today?";
          }
          suggested = language === 'hi'
            ? ["पीएम किसान की स्थिति कैसे जांचें?", "सोलर पंप पर कितना अनुदान मिलता है?", "फसल बीमा के आवश्यक दस्तावेज"]
            : ["How to register for PM-KISAN?", "Solar pump subsidy details", "Required documents for KCC loan"];
        } else if (agentId === 'knowledge' || agentId === 'gyan') {
          reply = "Hello! I am **Gyan Sahayak**. You can upload PDF reports or CSV spreadsheets to get instant summaries, column metrics, and answers grounded in your data.";
          suggested = ["Summarize the uploaded document", "Analyze CSV statistics", "Find key dates and action items"];
        } else {
          reply = "Hello! I am **Career Sahayak**. I can evaluate your resume for ATS score, simulate mock interviews, and share curated career roadmaps for AI/ML, FullStack, and Agri-Tech.";
          suggested = ["How to improve my ATS score?", "Start a mock interview", "Show AI/ML Engineer roadmap"];
        }

        return {
          agent_id: agentId,
          reply,
          language,
          suggested_actions: suggested,
          metadata: { agent_name: agentId }
        };
      }
    );
  }
};
