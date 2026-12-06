import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { AgentChatWidget } from '../components/AgentChatWidget';
import { 
  Sprout, 
  Search, 
  CheckCircle2, 
  ExternalLink, 
  FileText, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  RotateCcw
} from 'lucide-react';

export const FarmerPage = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('schemes');

  // Tab 1: Scheme Explorer State
  const [schemes, setSchemes] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingSchemes, setLoadingSchemes] = useState(false);
  const [selectedDocModal, setSelectedDocModal] = useState(null);

  // Tab 2: 4-Step Eligibility Wizard State
  const [wizardStep, setWizardStep] = useState(1);
  const [landAcres, setLandAcres] = useState(3.5);
  const [farmerType, setFarmerType] = useState('Small Farmer');
  const [selectedState, setSelectedState] = useState('Maharashtra');
  const [selectedCrops, setSelectedCrops] = useState(['Paddy (Rice)', 'Sugarcane']);
  const [hasWaterSource, setHasWaterSource] = useState(true);
  const [hasKcc, setHasKcc] = useState(false);
  const [isTaxPayer, setIsTaxPayer] = useState(false);
  const [isGovtEmployee, setIsGovtEmployee] = useState(false);
  const [eligibilityResults, setEligibilityResults] = useState(null);
  const [calculatingElig, setCalculatingElig] = useState(false);

  useEffect(() => {
    fetchSchemes();
  }, [categoryFilter]);

  const fetchSchemes = async () => {
    setLoadingSchemes(true);
    try {
      const res = await api.getFarmerSchemes(categoryFilter);
      let list = res.data || [];
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(s => s.name.toLowerCase().includes(q) || s.benefit.toLowerCase().includes(q) || s.tags.some(t => t.toLowerCase().includes(q)));
      }
      setSchemes(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSchemes(false);
    }
  };

  const handleRunEligibility = async () => {
    setCalculatingElig(true);
    try {
      const res = await api.checkFarmerEligibility({
        land_acres: parseFloat(landAcres) || 2.0,
        farmer_type: farmerType,
        state: selectedState,
        crop_types: selectedCrops,
        has_water_source: hasWaterSource,
        has_kcc: hasKcc,
        is_tax_payer: isTaxPayer,
        is_govt_employee: isGovtEmployee
      });
      setEligibilityResults(res);
      setWizardStep(5);
    } catch (err) {
      console.error(err);
    } finally {
      setCalculatingElig(false);
    }
  };

  const toggleCrop = (crop) => {
    setSelectedCrops(prev => 
      prev.includes(crop) ? prev.filter(c => c !== crop) : [...prev, crop]
    );
  };

  const farmerPrompts = language === 'hi'
    ? [
        "पीएम किसान की ₹6,000 की अगली किस्त की स्थिति कैसे जांचें?",
        "सोलर पंप योजना (PM-KUSUM) में 60% सब्सिडी का लाभ कैसे लें?",
        "फसल बर्बाद होने पर 72 घंटे में बीमा क्लेम कैसे दर्ज करें?",
        "किसान क्रेडिट कार्ड (KCC) 4% ब्याज पर कैसे प्राप्त करें?"
      ]
    : language === 'mr'
    ? [
        "पीएम किसान योजनेसाठी ई-केवायसी कशी पूर्ण करावी?",
        "शेतात सोलर पंप (PM-KUSUM) बसवण्यासाठी अनुदान अर्ज कसा करावा?",
        "पीक नुकसानीसाठी ७२ तासांत विमा दावा कसा दाखल करावा?",
        "कमी व्याजावर किसान क्रेडिट कार्ड कसे मिळवावे?"
      ]
    : [
        "How do I apply for the PM-KISAN ₹6,000 yearly benefit?",
        "What is the eligibility for PM-KUSUM 60% Solar Pump Subsidy?",
        "How to claim crop insurance within 72 hours under PMFBY?",
        "Which documents are mandatory for Kisan Credit Card (KCC)?"
      ];

  const indianStates = [
    "Maharashtra", "Uttar Pradesh", "Madhya Pradesh", "Punjab", "Haryana", 
    "Rajasthan", "Gujarat", "Karnataka", "Tamil Nadu", "Andhra Pradesh", 
    "Telangana", "Bihar", "Odisha", "West Bengal"
  ];

  const commonCrops = [
    "Paddy (Rice)", "Wheat", "Sugarcane", "Cotton", "Soybean", 
    "Groundnut", "Maize", "Mustard", "Pulses / Gram", "Fruits & Vegetables"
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
            background: 'var(--farmer-emerald)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff'
          }}>
            <Sprout size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 className="font-heading" style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700' }}>
                {t('farmerPageTitle')}
              </h1>
              <span className="badge badge-farmer">Krishi AI</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.85rem' }}>
              {t('farmerPageSubtitle')}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-list">
          <button 
            className={`tab-btn ${activeTab === 'schemes' ? 'active' : ''}`}
            onClick={() => setActiveTab('schemes')}
          >
            <Sprout size={16} />
            <span>{t('tabSchemes')}</span>
            <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>({schemes.length})</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'eligibility' ? 'active' : ''}`}
            onClick={() => setActiveTab('eligibility')}
          >
            <ShieldCheck size={16} />
            <span>{t('tabEligibility')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'guides' ? 'active' : ''}`}
            onClick={() => setActiveTab('guides')}
          >
            <FileText size={16} />
            <span>{t('tabDocChecklist')}</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <Sparkles size={16} />
            <span>{t('tabFarmerChat')}</span>
          </button>
        </div>

        {/* TAB 1: SCHEME EXPLORER */}
        {activeTab === 'schemes' && (
          <div>
            {/* Filter Toolbar */}
            <div className="card-container" style={{ padding: '14px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
                
                {/* Category Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {[
                    { id: 'all', label: 'All Schemes' },
                    { id: 'Income', label: 'Direct Cash (PM-KISAN)' },
                    { id: 'Insurance', label: 'Crop Insurance (PMFBY)' },
                    { id: 'Solar', label: 'Solar Pumps (PM-KUSUM)' },
                    { id: 'Credit', label: '4% Loans (KCC)' },
                    { id: 'Irrigation', label: 'Micro Irrigation' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setCategoryFilter(cat.id)}
                      className={categoryFilter === cat.id ? 'btn-primary' : 'btn-secondary'}
                      style={{
                        fontSize: '0.78rem',
                        padding: '5px 12px',
                        background: categoryFilter === cat.id ? 'var(--farmer-emerald)' : undefined
                      }}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div style={{ position: 'relative', minWidth: '220px' }}>
                  <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); fetchSchemes(); }}
                    placeholder="Search schemes or subsidies..."
                    className="input-field"
                    style={{ paddingLeft: '32px', fontSize: '0.85rem' }}
                  />
                </div>

              </div>
            </div>

            {/* Scheme Cards Grid */}
            <div className="grid-cols-2" style={{ gap: '16px' }}>
              {schemes.map((scheme) => (
                <div 
                  key={scheme.id}
                  className="card-container"
                  style={{
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
                      <span className="badge badge-farmer" style={{ fontSize: '0.68rem' }}>
                        {scheme.category}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        📞 {scheme.helpline || '1800-180-1551'}
                      </span>
                    </div>

                    <h3 className="font-heading" style={{ fontSize: '1.08rem', marginBottom: '4px', fontWeight: '600' }}>
                      {scheme.name}
                    </h3>

                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                      {scheme.ministry}
                    </p>

                    {/* Benefit Highlight Box */}
                    <div style={{
                      background: 'rgba(16, 185, 129, 0.08)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      marginBottom: '12px'
                    }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--farmer-emerald)', textTransform: 'uppercase', marginBottom: '2px' }}>
                        Financial Assistance & Benefit
                      </div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.4 }}>
                        {scheme.benefit}
                      </p>
                    </div>

                    {/* Target Beneficiaries */}
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                      <strong>Target:</strong> {scheme.target_beneficiaries}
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
                      onClick={() => setSelectedDocModal(scheme)}
                      className="btn-secondary"
                      style={{ fontSize: '0.78rem', padding: '5px 10px' }}
                    >
                      <FileText size={13} />
                      <span>{t('requiredDocs')}</span>
                    </button>

                    <a
                      href={scheme.portal_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{
                        color: 'var(--farmer-emerald)',
                        borderColor: 'var(--farmer-emerald-light)',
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
                <div className="card-container" style={{ maxWidth: '500px', width: '100%', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 className="font-heading" style={{ fontSize: '1.1rem', margin: 0 }}>
                      {selectedDocModal.name} - Checklist
                    </h3>
                    <button onClick={() => setSelectedDocModal(null)} className="btn-secondary" style={{ padding: '2px 6px', fontSize: '0.8rem' }}>
                      ✕
                    </button>
                  </div>

                  <h4 style={{ fontSize: '0.85rem', color: 'var(--farmer-emerald)', marginBottom: '6px', fontWeight: '600' }}>
                    Mandatory Documents:
                  </h4>
                  <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
                    {selectedDocModal.documents_required?.map((doc, idx) => (
                      <li key={idx} style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                        {doc}
                      </li>
                    ))}
                  </ul>

                  {selectedDocModal.application_steps && (
                    <>
                      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '6px', fontWeight: '600' }}>
                        Application Steps:
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '16px', maxHeight: '160px', overflowY: 'auto' }}>
                        {selectedDocModal.application_steps.map((step, idx) => (
                          <div key={idx} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--bg-card-subtle)', padding: '5px 8px', borderRadius: '5px' }}>
                            {step}
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                    <button onClick={() => setSelectedDocModal(null)} className="btn-secondary" style={{ fontSize: '0.82rem' }}>
                      Close
                    </button>
                    <a href={selectedDocModal.portal_url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: 'var(--farmer-emerald)', fontSize: '0.82rem' }}>
                      Open Portal
                    </a>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: 4-STEP ELIGIBILITY WIZARD */}
        {activeTab === 'eligibility' && (
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <div className="card-container" style={{ padding: '24px' }}>
              
              {/* Step Indicators */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                {[
                  { num: 1, label: 'Land & Type' },
                  { num: 2, label: 'Crops & State' },
                  { num: 3, label: 'Infrastructure' },
                  { num: 4, label: 'Exclusions' }
                ].map((s) => (
                  <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      background: wizardStep >= s.num ? 'var(--farmer-emerald)' : 'var(--bg-card-subtle)',
                      color: wizardStep >= s.num ? '#FFFFFF' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '600',
                      fontSize: '0.78rem',
                      border: '1px solid var(--border-color)'
                    }}>
                      {wizardStep > s.num ? '✓' : s.num}
                    </div>
                    <span style={{ fontSize: '0.78rem', fontWeight: '500', color: wizardStep === s.num ? 'var(--farmer-emerald)' : 'var(--text-secondary)' }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* STEP 1 */}
              {wizardStep === 1 && (
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '4px' }}>
                    Step 1: Your Landholding & Category
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '16px' }}>
                    Enter total cultivable area in acres recorded in your revenue records (7/12 or Khasra).
                  </p>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '4px', fontSize: '0.85rem' }}>
                      Total Cultivable Land: <strong style={{ color: 'var(--farmer-emerald)' }}>{landAcres} Acres</strong>
                    </label>
                    <input
                      type="number"
                      min="0.1"
                      max="100"
                      step="0.5"
                      value={landAcres}
                      onChange={(e) => setLandAcres(e.target.value)}
                      className="input-field"
                      style={{ fontSize: '1rem', fontWeight: '600' }}
                    />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '0.85rem' }}>
                      Farmer Category:
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
                      {[
                        { id: 'Marginal Farmer', title: 'Marginal', sub: 'Less than 2.5 Acres' },
                        { id: 'Small Farmer', title: 'Small', sub: '2.5 to 5 Acres' },
                        { id: 'Medium/Large Farmer', title: 'Large', sub: 'Over 5 Acres' },
                        { id: 'Tenant Farmer', title: 'Tenant / Lease', sub: 'Leased Cultivation' }
                      ].map((type) => (
                        <div
                          key={type.id}
                          onClick={() => setFarmerType(type.id)}
                          style={{
                            padding: '10px',
                            borderRadius: '8px',
                            background: farmerType === type.id ? 'rgba(16,185,129,0.1)' : 'var(--bg-card-subtle)',
                            border: `1px solid ${farmerType === type.id ? 'var(--farmer-emerald)' : 'var(--border-color)'}`,
                            cursor: 'pointer'
                          }}
                        >
                          <div style={{ fontWeight: '600', fontSize: '0.82rem' }}>{type.title}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{type.sub}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={() => setWizardStep(2)} className="btn-primary" style={{ background: 'var(--farmer-emerald)', fontSize: '0.85rem' }}>
                      <span>Next: Crops & State</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {wizardStep === 2 && (
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '4px' }}>
                    Step 2: Location & Cultivated Crops
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '16px' }}>
                    Select your state and the crops sown in your farm for insurance and subsidy calculation.
                  </p>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '4px', fontSize: '0.85rem' }}>
                      Select Your State:
                    </label>
                    <select
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                      className="select-field"
                      style={{ fontSize: '0.85rem' }}
                    >
                      {indianStates.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '0.85rem' }}>
                      Select Crops Cultivated:
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {commonCrops.map((crop) => {
                        const isSelected = selectedCrops.includes(crop);
                        return (
                          <button
                            key={crop}
                            type="button"
                            onClick={() => toggleCrop(crop)}
                            style={{
                              padding: '5px 11px',
                              borderRadius: '16px',
                              background: isSelected ? 'var(--farmer-emerald)' : 'var(--bg-card-subtle)',
                              color: isSelected ? '#FFFFFF' : 'var(--text-primary)',
                              border: '1px solid var(--border-color)',
                              cursor: 'pointer',
                              fontSize: '0.78rem',
                              fontWeight: '500'
                            }}
                          >
                            {isSelected ? '✓ ' : '+ '}{crop}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <button onClick={() => setWizardStep(1)} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
                      Back
                    </button>
                    <button onClick={() => setWizardStep(3)} className="btn-primary" style={{ background: 'var(--farmer-emerald)', fontSize: '0.85rem' }}>
                      <span>Next: Infrastructure</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {wizardStep === 3 && (
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '4px' }}>
                    Step 3: Farm Water & Credit Facilities
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '16px' }}>
                    Check your irrigation source and credit status.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px',
                      borderRadius: '8px',
                      background: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-color)',
                      cursor: 'pointer'
                    }}>
                      <input
                        type="checkbox"
                        checked={hasWaterSource}
                        onChange={(e) => setHasWaterSource(e.target.checked)}
                        style={{ width: '16px', height: '16px', accentColor: 'var(--farmer-emerald)' }}
                      />
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.86rem' }}>
                          💧 Water Source Available (Well / Borewell / Canal)
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          Required for PM-KUSUM Solar Pump and Micro-Irrigation subsidy approval.
                        </div>
                      </div>
                    </label>

                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px',
                      borderRadius: '8px',
                      background: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-color)',
                      cursor: 'pointer'
                    }}>
                      <input
                        type="checkbox"
                        checked={hasKcc}
                        onChange={(e) => setHasKcc(e.target.checked)}
                        style={{ width: '16px', height: '16px', accentColor: 'var(--farmer-emerald)' }}
                      />
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.86rem' }}>
                          💳 Already have an active Kisan Credit Card (KCC)
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          Check if you currently have an active 4% subsidized crop loan card.
                        </div>
                      </div>
                    </label>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <button onClick={() => setWizardStep(2)} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
                      Back
                    </button>
                    <button onClick={() => setWizardStep(4)} className="btn-primary" style={{ background: 'var(--farmer-emerald)', fontSize: '0.85rem' }}>
                      <span>Next: Exclusions</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {wizardStep === 4 && (
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.15rem', marginBottom: '4px' }}>
                    Step 4: Statutory Exclusions
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '16px' }}>
                    Government scheme regulations require verification of income tax and employment status.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px',
                      borderRadius: '8px',
                      background: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-color)',
                      cursor: 'pointer'
                    }}>
                      <input
                        type="checkbox"
                        checked={isTaxPayer}
                        onChange={(e) => setIsTaxPayer(e.target.checked)}
                        style={{ width: '16px', height: '16px', accentColor: '#EF4444' }}
                      />
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.86rem' }}>
                          Any family member pays Income Tax (ITR)
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          Note: Income tax payers are excluded under PM-KISAN guidelines.
                        </div>
                      </div>
                    </label>

                    <label style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px',
                      borderRadius: '8px',
                      background: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-color)',
                      cursor: 'pointer'
                    }}>
                      <input
                        type="checkbox"
                        checked={isGovtEmployee}
                        onChange={(e) => setIsGovtEmployee(e.target.checked)}
                        style={{ width: '16px', height: '16px', accentColor: '#EF4444' }}
                      />
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.86rem' }}>
                          Regular Government Employee or Pensioner (&gt; ₹10,000/mo)
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          Serving or retired government officers are statutory exclusions.
                        </div>
                      </div>
                    </label>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <button onClick={() => setWizardStep(3)} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
                      Back
                    </button>
                    <button
                      onClick={handleRunEligibility}
                      disabled={calculatingElig}
                      className="btn-primary"
                      style={{
                        background: 'var(--farmer-emerald)',
                        fontSize: '0.85rem'
                      }}
                    >
                      <Sparkles size={15} />
                      <span>{calculatingElig ? 'Evaluating...' : 'Check Eligible Schemes'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 5: Results */}
              {wizardStep === 5 && eligibilityResults && (
                <div>
                  <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: 'rgba(16,185,129,0.1)',
                      color: 'var(--farmer-emerald)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 8px auto'
                    }}>
                      <CheckCircle2 size={24} />
                    </div>
                    <h3 className="font-heading" style={{ fontSize: '1.25rem', margin: 0 }}>
                      Eligibility Verification Complete
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', marginTop: '3px' }}>
                      Based on your {landAcres} acres in {selectedState}, you qualify for <strong>{eligibilityResults.eligible_schemes_count} out of {eligibilityResults.total_evaluated}</strong> agricultural schemes.
                    </p>
                  </div>

                  {/* Results List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                    {eligibilityResults.results.map((res) => (
                      <div
                        key={res.scheme_id}
                        style={{
                          padding: '14px',
                          borderRadius: '10px',
                          background: 'var(--bg-card-subtle)',
                          border: `1px solid ${res.eligible ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-color)'}`
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                          <div>
                            <span className="badge badge-farmer" style={{ fontSize: '0.65rem', marginBottom: '2px' }}>
                              {res.category}
                            </span>
                            <h4 className="font-heading" style={{ fontSize: '0.98rem', margin: 0 }}>
                              {res.scheme_name}
                            </h4>
                          </div>

                          <span style={{
                            padding: '3px 8px',
                            borderRadius: '12px',
                            fontSize: '0.74rem',
                            fontWeight: '600',
                            background: res.eligible ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
                            color: res.eligible ? 'var(--farmer-emerald)' : '#EF4444'
                          }}>
                            {res.eligible ? `✓ ${res.match_percentage}% Eligible` : `Ineligible (${res.match_percentage}%)`}
                          </span>
                        </div>

                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                          {res.benefit_summary}
                        </p>

                        {/* Criteria Reasons */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '0.74rem' }}>
                          {res.reasons.map((r, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: res.eligible ? 'var(--farmer-emerald)' : '#EF4444' }}>
                              <span>•</span>
                              <span>{r}</span>
                            </div>
                          ))}
                        </div>

                        {res.eligible && (
                          <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                            <a
                              href={res.portal_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary"
                              style={{ color: 'var(--farmer-emerald)', borderColor: 'var(--farmer-emerald-light)', padding: '4px 10px', fontSize: '0.75rem', fontWeight: '600' }}
                            >
                              <span>Official Portal</span>
                              <ExternalLink size={12} />
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                      onClick={() => setWizardStep(1)}
                      className="btn-secondary"
                      style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.82rem' }}
                    >
                      <RotateCcw size={14} />
                      <span>Recalculate</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* TAB 3: REQUIRED DOCUMENTS & GUIDES */}
        {activeTab === 'guides' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            
            {/* Guide 1: PM-KISAN */}
            <div className="card-container" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ fontSize: '1.4rem' }}>💰</span>
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.05rem', margin: 0 }}>
                    PM-KISAN Registration Guide
                  </h3>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>₹6,000/yr Direct Bank Transfer</span>
                </div>
              </div>
              <ol style={{ paddingLeft: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
                <li>Link mobile number with Aadhaar card at your local UIDAI / Post Office center.</li>
                <li>Visit your bank and request <strong>Aadhaar NPCI / DBT Seeding</strong> on your account.</li>
                <li>Obtain digital copy of 7/12 or Khasra record from state revenue portal.</li>
                <li>Complete biometric e-KYC on <a href="https://pmkisan.gov.in" target="_blank" rel="noreferrer" style={{ color: 'var(--farmer-emerald)' }}>pmkisan.gov.in</a>.</li>
              </ol>
              <a href="https://pmkisan.gov.in" target="_blank" rel="noreferrer" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.78rem' }}>
                Visit PM-KISAN Farmers Corner <ExternalLink size={12} />
              </a>
            </div>

            {/* Guide 2: PMFBY Crop Insurance */}
            <div className="card-container" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ fontSize: '1.4rem' }}>🛡️</span>
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.05rem', margin: 0 }}>
                    Crop Insurance (PMFBY) & Claims
                  </h3>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>1.5% - 2% Premium Coverage</span>
                </div>
              </div>
              <ol style={{ paddingLeft: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
                <li>Enroll before seasonal cut-off (July 31 for Kharif, Dec 31 for Rabi).</li>
                <li>Submit Sowing Certificate (Pik Pahani / Sown declaration) from Patwari.</li>
                <li>In event of flood, hail, or drought, report damage within <strong>72 hours</strong>.</li>
                <li>Call national toll-free helpline <strong>14447</strong> or use Crop Insurance app.</li>
              </ol>
              <a href="https://pmfby.gov.in" target="_blank" rel="noreferrer" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.78rem' }}>
                Open PMFBY National Portal <ExternalLink size={12} />
              </a>
            </div>

            {/* Guide 3: Solar Pump */}
            <div className="card-container" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ fontSize: '1.4rem' }}>☀️</span>
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.05rem', margin: 0 }}>
                    PM-KUSUM Solar Pump (60% Subsidy)
                  </h3>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Off-grid 3HP, 5HP & 7.5HP Pumps</span>
                </div>
              </div>
              <ol style={{ paddingLeft: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
                <li>Verify your borewell or open well water depth.</li>
                <li>Apply on your state renewable energy website (e.g. Mahaurja, UPNEDA).</li>
                <li>Farmer only pays 10% to 20% contribution; 60% covered by subsidy.</li>
                <li>Includes 5-year comprehensive maintenance & warranty.</li>
              </ol>
              <a href="https://pmkusum.mnre.gov.in" target="_blank" rel="noreferrer" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.78rem' }}>
                Open PM-KUSUM MNRE Portal <ExternalLink size={12} />
              </a>
            </div>

          </div>
        )}

        {/* TAB 4: KRISHI AI CHAT */}
        {activeTab === 'chat' && (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <AgentChatWidget
              agentId="farmer"
              agentName="Krishi Sahayak"
              agentAvatar="🌾"
              themeGradient="var(--farmer-emerald)"
              suggestedPrompts={farmerPrompts}
              placeholderText="Ask Krishi Sahayak about PM-KISAN, solar subsidies, or crop insurance..."
            />
          </div>
        )}

      </div>
    </div>
  );
};
