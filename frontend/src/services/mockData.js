export const mockScholarships = [
  {
    "id": "nsp-post-matric-sc-st",
    "name": "Post Matric Scholarships Scheme for SC/ST Students",
    "provider": "Ministry of Social Justice and Empowerment, Govt. of India",
    "category": "Central Government",
    "eligible_education": ["Class 11", "Class 12", "Graduation", "Engineering", "Medical", "Diploma"],
    "income_limit": 250000,
    "gender": "All",
    "amount": "Up to ₹13,500/year + Full Tuition Fee Waiver",
    "deadline": "31st October 2026",
    "state": "All India",
    "portal_url": "https://scholarships.gov.in",
    "description": "Financial assistance to SC and ST students studying at post-matriculation or post-secondary stage to enable them to complete their education.",
    "documents_required": ["Caste Certificate", "Income Certificate", "Previous Year Marksheet", "Aadhaar Card", "Bank Passbook", "Fee Receipt"],
    "tags": ["SC", "ST", "Engineering", "Higher Education", "Tuition Fee"]
  },
  {
    "id": "pmss-central",
    "name": "Prime Minister's Scholarship Scheme (PMSS) for Wards of CAPFs & AR",
    "provider": "Welfare and Rehabilitation Board (WARB), Ministry of Home Affairs",
    "category": "Central Government",
    "eligible_education": ["Engineering", "Medical", "Dental", "Veterinary", "B.Pharm", "BBA", "BCA"],
    "income_limit": 600000,
    "gender": "All",
    "amount": "₹3,000/month for girls, ₹2,500/month for boys",
    "deadline": "30th November 2026",
    "state": "All India",
    "portal_url": "https://scholarships.gov.in",
    "description": "Encourages higher technical and professional education for the dependent wards and widows of Central Armed Police Forces & Assam Rifles.",
    "documents_required": ["Service Certificate / PPO", "12th / Diploma Marksheet", "Bonafide Certificate from College", "Aadhaar Card", "Bank Account linked to Aadhaar"],
    "tags": ["Defense", "Engineering", "Medical", "Girls Priority", "Technical"]
  },
  {
    "id": "pragati-aicte-girls",
    "name": "AICTE Pragati Scholarship for Girl Students",
    "provider": "All India Council for Technical Education (AICTE)",
    "category": "Girls Only",
    "eligible_education": ["Engineering", "Technology", "Diploma", "B.Tech", "B.E"],
    "income_limit": 800000,
    "gender": "Female",
    "amount": "₹50,000 per annum for every year of study",
    "deadline": "31st December 2026",
    "state": "All India",
    "portal_url": "https://www.aicte-india.org/schemes/students-development-schemes/pragati",
    "description": "Aimed at empowering young women by providing assistance for technical degree and diploma programs across AICTE approved institutions.",
    "documents_required": ["AICTE Admission Letter", "Family Income Certificate (< ₹8 Lakh)", "10th & 12th Marksheets", "Aadhaar Card", "Bank Account in Student's Name"],
    "tags": ["Girls Only", "AICTE", "Engineering", "Technical", "Merit-cum-Means"]
  },
  {
    "id": "inspire-dst-science",
    "name": "INSPIRE Scholarship for Higher Education (SHE)",
    "provider": "Department of Science and Technology (DST), Govt. of India",
    "category": "Merit & Science",
    "eligible_education": ["B.Sc", "B.S", "Int. M.Sc", "Graduation"],
    "income_limit": 1000000,
    "gender": "All",
    "amount": "₹80,000 per annum (₹60,000 stipend + ₹20,000 mentorship project)",
    "deadline": "31st December 2026",
    "state": "All India",
    "portal_url": "https://online-inspire.gov.in",
    "description": "Offered to top 1% meritorious students in 12th board exams or top rankers in JEE/NEET pursuing Natural & Basic Science degrees.",
    "documents_required": ["12th Board Marksheet (Top 1% Cutoff)", "Endorsement Form signed by College Principal", "Aadhaar Card", "SBI Bank Account"],
    "tags": ["Science", "Research", "B.Sc", "Merit", "High Value"]
  },
  {
    "id": "maha-ebc-rajarshi-shahu",
    "name": "Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna (EBC)",
    "provider": "Government of Maharashtra (MahaDBT)",
    "category": "State Government",
    "eligible_education": ["Engineering", "Medical", "Pharmacy", "Polytechnic", "Graduation"],
    "income_limit": 800000,
    "gender": "All",
    "amount": "50% to 100% Tuition & Exam Fee Reimbursement",
    "deadline": "31st January 2027",
    "state": "Maharashtra",
    "portal_url": "https://mahadbt.maharashtra.gov.in",
    "description": "Financial assistance to students from Economically Backward Classes (EBC) admitted through CAP rounds in Maharashtra higher education institutions.",
    "documents_required": ["Maharashtra Domicile Certificate", "Income Certificate from Tahsildar (< ₹8 Lakh)", "CAP Allotment Letter", "Aadhaar Card & Bank Linking"],
    "tags": ["Maharashtra", "EBC", "Fee Reimbursement", "Engineering", "CAP"]
  },
  {
    "id": "hdfc-badhte-kadam",
    "name": "HDFC Bank Parivartan's ECSS Programme",
    "provider": "HDFC Bank CSR Foundation",
    "category": "Private / CSR",
    "eligible_education": ["Class 1 to 12", "Graduation", "Diploma", "Engineering"],
    "income_limit": 250000,
    "gender": "All",
    "amount": "Up to ₹75,000 per year",
    "deadline": "15th November 2026",
    "state": "All India",
    "portal_url": "https://www.buddy4study.com",
    "description": "Supports meritorious students from underprivileged sections who are undergoing financial crisis threatening to halt their education.",
    "documents_required": ["Previous Year Marksheet (min 55%)", "Family Income Proof", "College Admission Letter", "Student ID"],
    "tags": ["CSR", "Private", "Emergency Support", "Merit-cum-Means", "All Streams"]
  }
];

export const mockFarmerSchemes = [
  {
    "id": "pm-kisan-samman-nidhi",
    "name": "PM Kisan Samman Nidhi Yojana (पीएम किसान सम्मान निधि)",
    "category": "Direct Income Support",
    "ministry": "Ministry of Agriculture and Farmers Welfare, Govt of India",
    "benefit": "₹6,000 per year directly transferred to bank account in 3 equal installments of ₹2,000 every 4 months.",
    "target_beneficiaries": "Small and Marginal Farmers with cultivable landholding",
    "eligibility": {
      "min_land_acres": 0.01,
      "max_land_acres": 1000,
      "farmer_type": ["Small Farmer", "Marginal Farmer", "Large Farmer"],
      "income_tax_payer": false,
      "govt_pensioner_above_10k": false,
      "state_eligibility": "All India"
    },
    "documents_required": [
      "Aadhaar Card (Mandatory & linked with mobile)",
      "Land Ownership Documents (7/12, Khasra/Khatauni)",
      "Bank Account details (with active DBT seeding)",
      "e-KYC verification"
    ],
    "application_steps": [
      "Step 1: Visit official PM-KISAN portal (https://pmkisan.gov.in) or visit nearest CSC.",
      "Step 2: Click on 'New Farmer Registration'.",
      "Step 3: Enter Aadhaar number, mobile number, and select your State.",
      "Step 4: Enter land details (survey number, area in acres).",
      "Step 5: Upload land record document and complete OTP e-KYC."
    ],
    "portal_url": "https://pmkisan.gov.in",
    "helpline": "155261 / 011-24300606",
    "tags": ["Income Support", "Direct Cash", "All States", "DBT", "Central Scheme"]
  },
  {
    "id": "pm-fasal-bima-yojana",
    "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY - फसल बीमा)",
    "category": "Crop Insurance",
    "ministry": "Ministry of Agriculture and Farmers Welfare",
    "benefit": "Comprehensive risk insurance covering yield losses due to drought, flood, pests. Farmer pays only 1.5% to 2% nominal premium.",
    "target_beneficiaries": "All farmers growing notified crops in notified areas.",
    "eligibility": {
      "min_land_acres": 0.1,
      "max_land_acres": 500,
      "farmer_type": ["Small Farmer", "Marginal Farmer", "Tenant Farmer", "Sharecropper"],
      "state_eligibility": "All India"
    },
    "documents_required": [
      "Aadhaar Card / Government ID",
      "Land Record (7/12, RoR, Khasra, or Tenancy Agreement)",
      "Sowing Certificate from Patwari / Village Officer",
      "Bank Passbook Copy"
    ],
    "application_steps": [
      "Step 1: Visit PMFBY portal (https://pmfby.gov.in) or your local bank branch.",
      "Step 2: Select 'Farmer Application' and login with mobile & Aadhaar.",
      "Step 3: Enter crop type, land area, survey number, and sowing date.",
      "Step 4: Pay nominal premium (1.5% - 2%) and save policy receipt."
    ],
    "portal_url": "https://pmfby.gov.in",
    "helpline": "14447 (National Helpline)",
    "tags": ["Insurance", "Drought Relief", "Flood Relief", "Kharif", "Rabi", "Low Premium"]
  },
  {
    "id": "kisan-credit-card-kcc",
    "name": "Kisan Credit Card (KCC - किसान क्रेडिट कार्ड)",
    "category": "Agricultural Credit & Loans",
    "ministry": "Ministry of Finance & Ministry of Agriculture",
    "benefit": "Concessional credit up to ₹3,00,000 at a subsidized interest rate of 4% per annum (with 3% prompt repayment incentive).",
    "target_beneficiaries": "All farmers, dairy farmers, and animal husbandry cultivators.",
    "eligibility": {
      "min_land_acres": 0.01,
      "max_land_acres": 500,
      "state_eligibility": "All India"
    },
    "documents_required": [
      "Application Form filled",
      "Identity & Address Proof (Aadhaar, Voter ID)",
      "Land Record copy with crop details",
      "Passport size photos"
    ],
    "application_steps": [
      "Step 1: Download one-page KCC form from bank or pmkisan.gov.in.",
      "Step 2: Fill crop details, land survey number, and existing loans.",
      "Step 3: Submit at your nearest Commercial Bank, RRB, or Cooperative Bank."
    ],
    "portal_url": "https://myscheme.gov.in/schemes/kcc",
    "helpline": "1800-180-1551 (Kisan Call Centre)",
    "tags": ["Low Interest Loan", "Credit Card", "Subsidy", "Dairy"]
  },
  {
    "id": "pm-kusum-solar-pump",
    "name": "PM-KUSUM Scheme (Solar Agricultural Pumps)",
    "category": "Solar & Irrigation",
    "ministry": "Ministry of New and Renewable Energy (MNRE)",
    "benefit": "Up to 60% subsidy for installing standalone off-grid solar agricultural pumps (3HP, 5HP, 7.5HP).",
    "target_beneficiaries": "Farmers with an existing well, borewell, or surface water source.",
    "eligibility": {
      "min_land_acres": 0.5,
      "max_land_acres": 100,
      "water_source": true,
      "state_eligibility": "All India"
    },
    "documents_required": [
      "Aadhaar Card",
      "Land Ownership Documents (7/12, Khatoni)",
      "Bank Account details",
      "Water source verification proof"
    ],
    "application_steps": [
      "Step 1: Visit state renewable energy agency portal or https://pmkusum.mnre.gov.in.",
      "Step 2: Fill registration with farm location and pump capacity required (HP).",
      "Step 3: Upload land records and pay farmer's contribution (10-20% upfront)."
    ],
    "portal_url": "https://pmkusum.mnre.gov.in",
    "helpline": "1800-180-3333",
    "tags": ["Solar Pump", "Free Electricity", "Irrigation", "Heavy Subsidy"]
  }
];

export const mockCareerRoadmaps = [
  {
    "id": "aiml-engineer",
    "title": "AI / Machine Learning Engineer",
    "category": "Technology & Emerging Tech",
    "duration": "6 - 12 Months",
    "average_salary": "₹8 LPA - ₹25 LPA",
    "overview": "Build intelligent systems, predictive models, deep learning architectures, and generative AI applications.",
    "milestones": [
      {
        "phase": "Phase 1: Foundation (Weeks 1-6)",
        "skills": ["Python Programming", "Linear Algebra & Calculus", "Probability & Statistics", "NumPy", "Pandas", "Matplotlib"],
        "projects": ["Exploratory Data Analysis on Indian Crop Yield Dataset", "Statistical Hypothesis Testing"],
        "free_resources": ["Python for Everybody", "Khan Academy Linear Algebra", "StatQuest"]
      },
      {
        "phase": "Phase 2: Core Machine Learning (Weeks 7-14)",
        "skills": ["Scikit-Learn", "Regression & Classification", "Random Forests", "XGBoost", "Model Cross-Validation"],
        "projects": ["Crop Disease Predictor using Tabular Features", "Credit Card Fraud Detection Engine"],
        "free_resources": ["Andrew Ng Machine Learning Specialization", "Kaggle Learn ML Modules"]
      },
      {
        "phase": "Phase 3: Deep Learning & Vision (Weeks 15-22)",
        "skills": ["PyTorch / TensorFlow", "Neural Networks", "CNNs", "Transfer Learning", "Object Detection (YOLO)"],
        "projects": ["Plant Leaf Disease Classifier from Photos", "Satellite Field Boundary Detection"],
        "free_resources": ["Fast.ai Practical Deep Learning", "CS231n Stanford"]
      },
      {
        "phase": "Phase 4: LLMs & Generative AI (Weeks 23-30)",
        "skills": ["LangChain", "Llama 3 / OpenAI APIs", "FAISS / ChromaDB Vector Stores", "RAG Pipelines", "Prompt Engineering"],
        "projects": ["Multilingual Agri/Student RAG Chatbot (like Sahayak AI!)", "Document Summarizer with Citations"],
        "free_resources": ["DeepLearning.AI Short Courses", "LangChain Official Docs"]
      }
    ],
    "interview_topics": ["Overfitting vs Regularization", "Gradient Descent & Optimizers", "Transformer Architecture & Self-Attention", "RAG Chunking & Retrieval Evaluation"],
    "tags": ["AI", "Machine Learning", "Python", "Deep Learning", "Generative AI"]
  },
  {
    "id": "fullstack-web-developer",
    "title": "Full Stack Web Developer (React + Node / Python)",
    "category": "Software Engineering",
    "duration": "4 - 8 Months",
    "average_salary": "₹6 LPA - ₹18 LPA",
    "overview": "Master end-to-end web application development from interactive frontend UIs to scalable backend APIs and databases.",
    "milestones": [
      {
        "phase": "Phase 1: Frontend Fundamentals (Weeks 1-6)",
        "skills": ["HTML5 Semantic Elements", "Modern CSS3 (Flexbox, Grid)", "JavaScript ES6+ (Async/Await, DOM)", "Git & GitHub"],
        "projects": ["Responsive Landing Page with Dark/Light Mode", "Interactive Task & Habit Tracker"],
        "free_resources": ["The Odin Project", "MDN Web Docs", "freeCodeCamp"]
      },
      {
        "phase": "Phase 2: Modern Frontend Frameworks (Weeks 7-12)",
        "skills": ["React.js", "Hooks (useState, useEffect, useContext)", "Vite / Next.js", "Tailwind CSS", "REST API Integration"],
        "projects": ["E-Commerce Marketplace with Cart & Filters", "Live Weather & Disaster Alert Dashboard"],
        "free_resources": ["Full Stack Open", "React Docs (react.dev)"]
      },
      {
        "phase": "Phase 3: Backend & Database (Weeks 13-18)",
        "skills": ["Python FastAPI / Node.js Express", "RESTful Architecture", "PostgreSQL / MongoDB", "JWT Authentication"],
        "projects": ["Multi-User Platform with Authentication & Role-Based Access", "Real-Time Chat App"],
        "free_resources": ["FastAPI Official Tutorial", "PostgreSQL Tutorial"]
      }
    ],
    "interview_topics": ["DOM vs Virtual DOM", "Event Loop & Async JavaScript", "SQL Indexing & Normalization", "JWT Authentication"],
    "tags": ["React", "FastAPI", "Node.js", "FullStack", "Web Development"]
  },
  {
    "id": "agritech-specialist",
    "title": "Agri-Tech Specialist & Smart Farming Consultant",
    "category": "Agriculture & Rural Tech",
    "duration": "4 - 8 Months",
    "average_salary": "₹5 LPA - ₹15 LPA",
    "overview": "Bridge modern technology with agriculture: IoT sensors, drone surveillance, precision farming, and agricultural supply chain software.",
    "milestones": [
      {
        "phase": "Phase 1: Agronomy & Soil Basics (Weeks 1-4)",
        "skills": ["Soil Health & Nutrient Management", "Crop Phenology & Kharif/Rabi cycles", "Irrigation Methods", "Common Diseases & Pest Cycles"],
        "projects": ["Crop Calendar & Weather Impact Report for Major Indian Cereals & Pulses"],
        "free_resources": ["ICAR e-Courses", "TNAU Agritech Portal"]
      },
      {
        "phase": "Phase 2: IoT Sensors & Drone Technology (Weeks 5-10)",
        "skills": ["Soil Moisture & pH Sensors", "Arduino & Raspberry Pi Basics", "Agricultural Drone Operations (DGCA)", "NDVI Imaging"],
        "projects": ["Automated Smart Irrigation Controller using Soil Moisture Sensors", "Field NDVI Health Mapping"],
        "free_resources": ["DGCA Drone Regulations Portal", "Agri-IoT Tutorials"]
      }
    ],
    "interview_topics": ["NDVI calculation & plant vigor interpretation", "Components of Drip Irrigation automation", "Government schemes for Agri-Startups"],
    "tags": ["Agri-Tech", "Smart Farming", "IoT", "Drones", "FPO"]
  }
];

export const sampleCsvText = `State,District,Crop,Season,Area_Hectares,Production_Tonnes,Yield_Kg_Per_Hectare,Rainfall_mm,Fertilizer_Usage_Kg_Per_Ha
Maharashtra,Pune,Sugarcane,Annual,45200,4294000,95000,850,220
Maharashtra,Nashik,Grape,Annual,28400,624800,22000,680,180
Maharashtra,Nagpur,Orange,Kharif,31000,279000,9000,1050,140
Maharashtra,Kolhapur,Sugarcane,Annual,62000,6510000,105000,1400,260
Maharashtra,Aurangabad,Cotton,Kharif,54000,97200,1800,720,110
Uttar Pradesh,Varanasi,Wheat,Rabi,38000,136800,3600,920,160
Uttar Pradesh,Meerut,Sugarcane,Annual,58000,5220000,90000,880,240
Punjab,Ludhiana,Wheat,Rabi,65000,338000,5200,650,210
Punjab,Bathinda,Cotton,Kharif,48000,124800,2600,520,190
Madhya Pradesh,Indore,Soybean,Kharif,72000,129600,1800,960,115
Gujarat,Rajkot,Groundnut,Kharif,82000,196800,2400,610,125
Tamil Nadu,Thanjavur,Paddy,Kharif,68000,306000,4500,1150,175`;

export const sampleDocText = `National Education Policy (NEP) - Key Educational Reforms

1. Vision of the Policy
The National Education Policy envisions an education system rooted in Indian ethos that contributes directly to transforming India sustainably into an equitable and vibrant knowledge society, by providing high-quality education to all.

2. Key Highlights for School Education
- 5+3+3+4 Curricular Structure: Replacing the 10+2 system with Foundational Stage (5 years, ages 3-8), Preparatory Stage (3 years, ages 8-11), Middle Stage (3 years, ages 11-14), and Secondary Stage (4 years, ages 14-18).
- Mother Tongue / Regional Language: Medium of instruction until at least Grade 5 will be the home language or mother tongue.
- Holistic Progress Card: 360-degree holistic report card assessing cognitive, affective, and psychomotor domains alongside peer and self-evaluations.
- Vocational Integration: Experiential learning including vocational crafts starting from Grade 6 with a 10-day bagless period.

3. Higher Education & Research Reforms
- Holistic Undergraduate Degrees: 3 or 4-year undergraduate programs with multiple entry and exit options (Certificate after 1 yr, Diploma after 2 yrs, Degree after 3 yrs, Degree with Research after 4 yrs).
- Academic Bank of Credits (ABC): Digitally stores academic credits earned from recognized Higher Education Institutions.
- National Research Foundation (NRF): Seed, grow, and facilitate research across universities.`;
