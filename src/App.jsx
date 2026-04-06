import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Award,
  BrainCircuit,
  Database,
  Palette,
  BookOpen,
  Heart,
  Globe,
  Building2,
  Calendar,
  Layers,
  MapPin,
  ExternalLink,
  ChevronRight,
  Target,
  BarChart3,
  GraduationCap,
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('projects');

  const skills = [
    {
      category: 'Business & Strategy',
      items: [
        'Strategy Management',
        'HR Analytics',
        'Digital Transformation',
        'Project Management',
      ],
    },
    {
      category: 'Data Science',
      items: [
        'Applied Machine Learning',
        'NLP',
        'Econometrics',
        'OLS Regression',
        'Text Analysis',
      ],
    },
    {
      category: 'Programming & Tools',
      items: ['Python', 'R', 'PowerBI', 'Google Sheets/Excel'],
    },
    {
      category: 'Visualization',
      items: ['PowerBI', 'Matplotlib', 'Seaborn', 'Data Storytelling'],
    },
  ];

  const experience = [
    {
      role: 'HR Business Partner',
      company: 'Woowa Brothers Corp. (Delivery Hero)',
      period: 'Nov 2020 - Aug 2022',
      highlights: [
        'Improved recruitment analytics and branding strategy by synthesizing internal and external labor market data; translated findings into product specifications and led cross-functional delivery of Greenhouse ATS integration.',
        'Lifted onboarding satisfaction to 90% and improved data accuracy by automating onboarding workflows using Jira, Google Sheets, and Typeform.',
        'Reduced manual HR operational load and improved data quality by building real-time dashboards for performance management and succession planning.',
        'Enabled data-driven decision-making for leadership team by designing and visualizing a suite of HR KPIs spanning workforce analytics and operational tracking.',
      ],
    },
    {
      role: 'Learning & Development Specialist',
      company: 'Heineken',
      period: 'Jan 2020 - Nov 2020',
      highlights: [
        'Delivered workforce insights analyzing training needs and budget allocation.',
        'Translated complex datasets into Excel-based analysis and PowerPoint visualizations to support supervisor decision-making across plants and headquarters.',
      ],
    },
    {
      role: 'Learning & Development Specialist',
      company: 'FrieslandCampina',
      period: 'Oct 2018 - Jan 2020',
      highlights: [
        'Coordinated end-to-end delivery of training programs across multiple workstreams.',
        'Managed a graduate program that developed 10 early-career hires into junior managers within 2 years.',
      ],
    },
  ];

  const dataProjects = [
    {
      role: 'HR Analytics and Performance Incentive',
      company: 'OLS Regression',
      description: "Master's Thesis · R · Econometrics · Grade: 6/ 6",
      highlights: [
        'Investigated whether HR analytics adoption drives stronger employee incentive systems across 389 Swiss firms using survey data from 2020 and 2022.',
        'Applied OLS regression with 14 organizational control variables, testing HR analytics as an explanatory variable against multiple performance incentive specifications for both managerial and non-managerial employees.',
      ],
    },
    {
      role: 'Job Skills Analysis',
      company: 'Text mining & NLP',
      description:
        'University Coursework · R · GloVe Embeddings · HDBSCAN · XGBoost · Grade: 5.9/ 6',
      highlights: [
        'Analyzed 122,000+ LinkedIn job postings to uncover in-demand skills and qualification patterns for HR Analytics roles.',
        'Applied NLP techniques including unsupervised clustering (GloVe + HDBSCAN) and supervised classification (XGBoost).',
        'Evaluated LLM-based job recommendations via OpenAI API, identifying limits of prompt-driven reasoning vs. data-driven results.',
      ],
    },
    {
      role: 'BA Lounge Demand Forecasting',
      company: 'Data Modelling & Machine Learning',
      description:
        'Personal project · Python · Pandas · Scikit-learn · Classification',
      highlights: [
        'Segmented 10,000 flight records to produce a scalable lookup table for capacity planning across 3 tiers.',
        'Trained a Random Forest classifier on 50,000 records to predict booking completion with 85.2% accuracy.',
        'Ranked feature importance identifying Malaysian booking origin and lead time as the strongest signals for marketing.',
      ],
    },
  ];

  const languages = [
    { lang: 'Vietnamese', label: 'Native', filledDots: 20 },
    { lang: 'English', label: 'Advanced', filledDots: 19 },
    { lang: 'German', label: 'Ongoing Learning', filledDots: 6 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-blue-600">
            HONG LE
          </span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">
              About
            </a>
            <a
              href="#education"
              className="hover:text-blue-600 transition-colors"
            >
              Education
            </a>
            <a
              href="#experience"
              className="hover:text-blue-600 transition-colors"
            >
              Experience
            </a>
            <a href="#skills" className="hover:text-blue-600 transition-colors">
              Skills
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="about"
        className="pt-20 pb-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
            <BrainCircuit size={16} />
            Data Scientist & Analytics Specialist
          </div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Building bridges between <span className="text-blue-600">Data</span>{' '}
            and <span className="text-blue-600">Business Decisions</span>.
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-[95%]">
            I specialize in analytics and digital transformation. My passion
            lies at the intersection of code, data, and business problems. I
            find my deepest satisfaction when a well-built model actually
            changes how someone thinks or decides.
          </p>
          <div className="flex gap-4">
            <a
              href="mailto:honglethugv@gmail.com"
              className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-all shadow-lg"
            >
              <Mail size={18} /> Contact Me
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square bg-slate-200 rounded-2xl overflow-hidden relative border-4 border-white shadow-2xl">
            <img
              src="https://drive.google.com/thumbnail?id=1XjGufME44r78jVpQR9_CRbc1NZ5VcJuh&sz=w1000"
              alt="Hong Le Professional Photo"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs hidden lg:block">
            <p className="text-sm font-medium text-slate-500 italic">
              "Pensive by nature, business-driven by purpose. I observe, listen,
              and love connecting dots across technology, business, and human
              behavior."
            </p>
          </div>
        </div>
      </section>

      {/* Academic Background */}
      <section
        id="education"
        className="bg-slate-900 text-white py-20 px-6 relative overflow-hidden"
      >
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-blue-500/10 blur-[120px] pointer-events-none"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-10">
            <h2 className="text-3xl font-bold mb-2 text-white">
              Academic Background
            </h2>
            <p className="text-white/50">
              Specializing in the intersection of business strategy and
              technology.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            {/* MSc Card */}
            <div className="p-8 bg-white/5 rounded-2xl border border-white/10 flex flex-col hover:border-white/20 transition-colors">
              <div className="flex justify-between items-start mb-6 gap-4 min-h-[90px]">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 shrink-0">
                    <GraduationCap size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-tight">
                      MSc in Business & Technology
                    </h3>
                    <p className="text-blue-400">
                      University of Basel, Switzerland
                    </p>
                    <p className="text-white/50 text-sm mt-1">
                      Sep 2023 - Sep 2025
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-bold text-white">5.6 / 6.0</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
                    GPA
                  </div>
                </div>
              </div>

              <div className="space-y-6 mt-auto">
                <div className="pt-6 border-t border-white/10">
                  {/* Fixed height container for Honors/Awards section to ensure alignment */}
                  <ul className="space-y-3 text-[14px] min-h-[160px]">
                    <li className="flex gap-3 text-white/90 items-start">
                      <span className="text-yellow-500 font-bold uppercase text-[10px] tracking-wider pt-1 min-w-[70px]">
                        Honors
                      </span>
                      <span className="leading-snug">
                        Ranked 4th in 2025 graduating cohort (Top 10% from
                        2021-2025)
                      </span>
                    </li>
                    <li className="flex gap-3 text-white/90 items-start">
                      <span className="text-yellow-500 font-bold uppercase text-[10px] tracking-wider pt-1 min-w-[70px]">
                        Award
                      </span>
                      <span className="leading-snug">
                        Best Master Thesis (Empirical OLS Analysis)
                      </span>
                    </li>
                    <li className="flex gap-3 text-white/90 items-start">
                      <span className="text-yellow-500 font-bold uppercase text-[10px] tracking-wider pt-1 min-w-[70px]">
                        Award
                      </span>
                      <span className="leading-snug">
                        Innovative Research (Foundation of Basel Society)
                      </span>
                    </li>
                  </ul>

                  <div className="min-h-[100px]">
                    <h4 className="text-[12px] font-bold text-white/40 uppercase mt-4 mb-3 tracking-wider flex items-center gap-2">
                      <Target size={14} className="text-blue-400" /> Relevant
                      Focus
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Applied Machine Learning',
                        'Data Science',
                        'Econometrics',
                        'Business Strategy',
                      ].map((module, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1.5 bg-white/10 text-white/80 rounded text-[10px] font-medium uppercase tracking-wider"
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BA Card */}
            <div className="p-8 bg-white/5 rounded-2xl border border-white/10 flex flex-col hover:border-white/20 transition-colors">
              <div className="flex justify-between items-start mb-6 gap-4 min-h-[90px]">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 shrink-0">
                    <GraduationCap size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-tight">
                      BA in Finance & Banking
                    </h3>
                    <p className="text-blue-400">
                      University of the West of England
                    </p>
                    <p className="text-white/50 text-sm mt-1">
                      Sep 2014 - Aug 2017
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-bold text-white">63 / 70</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
                    GPA
                  </div>
                </div>
              </div>

              <div className="space-y-6 mt-auto">
                <div className="pt-6 border-t border-white/10">
                  {/* Matching height container */}
                  <ul className="space-y-3 text-[14px] min-h-[160px]">
                    <li className="flex gap-3 text-white/90 items-start">
                      <span className="text-yellow-500 font-bold uppercase text-[10px] tracking-wider pt-1 min-w-[70px]">
                        Honors
                      </span>
                      <span className="leading-snug">
                        Second Class Honours (Upper Division)
                      </span>
                    </li>
                  </ul>

                  <div className="min-h-[100px]">
                    <h4 className="text-[12px] font-bold text-white/40 uppercase mt-4 mb-3 tracking-wider flex items-center gap-2">
                      <Target size={14} className="text-blue-400" /> Relevant
                      Focus
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Corporate Finance',
                        'Investment',
                        'Econometrics',
                        'Banking System',
                      ].map((module, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1.5 bg-white/10 text-white/80 rounded text-[10px] font-medium uppercase tracking-wider"
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Projects */}
      <section
        id="experience"
        className="bg-slate-50 pt-16 pb-20 px-6 border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-8 border-b border-slate-200 mb-6">
            <button
              onClick={() => setActiveTab('projects')}
              className={`pb-4 text-3xl font-bold transition-all relative ${
                activeTab === 'projects' ? 'text-slate-900' : 'text-slate-300'
              }`}
            >
              Data Projects
              {activeTab === 'projects' && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`pb-4 text-3xl font-bold transition-all relative ${
                activeTab === 'experience' ? 'text-slate-900' : 'text-slate-300'
              }`}
            >
              Work Experience
              {activeTab === 'experience' && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-full" />
              )}
            </button>
          </div>

          <div className="max-w-4xl h-[450px] overflow-y-auto scroll-smooth pr-4 custom-scrollbar">
            <style
              dangerouslySetInnerHTML={{
                __html: `
              .custom-scrollbar::-webkit-scrollbar { width: 6px; }
              .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
            `,
              }}
            />

            {(activeTab === 'projects' ? dataProjects : experience).map(
              (item, idx) => (
                <div
                  key={idx}
                  className="py-6 border-l-2 border-slate-200 pl-8 relative group"
                >
                  <div className="absolute top-6 left-[-7px] w-3 h-3 rounded-full bg-slate-200 group-hover:bg-blue-600 transition-colors" />
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="text-2xl font-bold text-slate-900">
                        {item.role}
                      </h3>
                      {activeTab === 'projects' && (
                        <span className="text-blue-600 font-medium text-lg">
                          {item.company}
                        </span>
                      )}
                    </div>
                    {activeTab === 'experience' && (
                      <div className="text-slate-400 font-mono text-sm flex items-center gap-2 shrink-0 mt-2 md:mt-0">
                        <Calendar size={14} /> {item.period}
                      </div>
                    )}
                  </div>

                  {activeTab === 'experience' ? (
                    <div className="text-blue-600 font-medium mb-3 flex items-center gap-2">
                      <Building2 size={16} /> {item.company}
                    </div>
                  ) : (
                    <div className="text-slate-500 font-medium mb-3 flex items-center gap-2 text-sm italic">
                      <Database size={16} className="text-blue-400" />{' '}
                      {item.description}
                    </div>
                  )}

                  <ul className="space-y-2">
                    {item.highlights.map((bullet, i) => (
                      <li
                        key={i}
                        className="text-slate-600 leading-relaxed flex gap-3 text-base"
                      >
                        <span className="text-blue-500 mt-1.5 shrink-0">
                          <ChevronRight size={14} />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Technical Toolkit */}
      <section id="skills" className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">Technical Toolkit</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-400 transition-all"
              >
                <h3 className="font-bold mb-4 text-white">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-white/10 text-white/70 rounded text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages & Interests */}
      <section
        id="extras"
        className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16"
      >
        <div>
          <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
            <Globe className="text-blue-600" /> Languages
          </h3>
          <div className="space-y-10">
            {languages.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-4">
                  <span className="font-bold text-slate-800 text-lg">
                    {item.lang}
                  </span>
                  <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">
                    {item.label}
                  </span>
                </div>
                <div className="flex gap-1.5 h-2">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-full ${
                        i < item.filledDots ? 'bg-blue-500' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
            <Heart className="text-red-500" /> Interests
          </h3>
          <div className="space-y-4">
            <div className="p-5 bg-white rounded-2xl border border-slate-100 flex items-center gap-4 hover:shadow-lg transition-all">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <Palette size={20} />
              </div>
              <span className="font-bold">Painting and miniature drawing</span>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-100 flex items-center gap-4 hover:shadow-lg transition-all">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                <BookOpen size={20} />
              </div>
              <span className="font-bold">
                Reading on Decision-making and behavioral economics
              </span>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-100 flex items-center gap-4 hover:shadow-lg transition-all">
              <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                <Heart size={20} />
              </div>
              <span className="font-bold">Pet sitting and animal care</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Let's connect.</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
          <div className="px-6 py-3 bg-white border border-slate-200 rounded-xl font-medium">
            +31 6 44 99 70 56
          </div>
          <a
            href="mailto:honglethugv@gmail.com"
            className="px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-all"
          >
            Email Me
          </a>
        </div>
        <p className="mt-4 text-[11px] text-slate-400 uppercase tracking-widest font-bold">
          Rotterdam, Netherlands
        </p>
      </footer>
    </div>
  );
};

export default App;
