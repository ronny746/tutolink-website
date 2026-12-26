import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  MessageCircle, 
  Phone, 
  HelpCircle, 
  Server, 
  Video, 
  Monitor, 
  IndianRupee, 
  Smartphone, 
  Users, 
  Clock, 
  CheckCircle2,
  ChevronDown,
  HardDrive,
  Globe,
  Sliders,
  FileText,
  BookOpen,
  Lock,
  Zap,
  Layers,
  Database,
  Building2,
  FileCheck,
  Award,
  PlusCircle
} from 'lucide-react';

export default function PricingPage({ onNavigate, onOpenDemoModal }) {
  // Billing cycle toggle: monthly or annual (with discount)
  const [isAnnual, setIsAnnual] = useState(true);

  // Interactive Configurator State
  const [selectedTier, setSelectedTier] = useState('basic'); // 'basic' | 'digital' | 'premium'
  const [studentTier, setStudentTier] = useState(150); // 50, 150, 300, 500
  const [extraStorageGB, setExtraStorageGB] = useState(0); // 0, 10, 25, 50
  const [openFaq, setOpenFaq] = useState(0);

  // 3 Tiers definition
  const tiers = {
    basic: { 
      name: 'Basic (Offline Coaching CRM)', 
      monthly: 1299, 
      annual: 999, 
      baseStorage: '5 GB Secure Cloud Storage',
      desc: 'All-in-one CRM & management center for offline coaching institutes to store all records online.' 
    },
    digital: { 
      name: 'Digital (Online Tests & Hybrid)', 
      monthly: 2299, 
      annual: 1799, 
      baseStorage: '25 GB Cloud Storage',
      desc: 'Everything in Basic plus NTA CBT online exam engine, private question bank upload & DPP maker.' 
    },
    premium: { 
      name: 'Premium (Personal App & Live Academy)', 
      monthly: 3699, 
      annual: 2999, 
      baseStorage: '100 GB Dedicated Media Storage',
      desc: 'Everything in Digital plus your own branded Android mobile app, HD live streaming & course store.' 
    },
  };

  // Calculate dynamic starting estimate
  const calculateDynamicEstimate = () => {
    const base = isAnnual ? tiers[selectedTier].annual : tiers[selectedTier].monthly;
    
    // Student scale multiplier
    let studentAddon = 0;
    if (studentTier === 300) studentAddon = isAnnual ? 400 : 500;
    else if (studentTier === 500) studentAddon = isAnnual ? 900 : 1200;
    else if (studentTier === 1000) studentAddon = isAnnual ? 1800 : 2200;

    // Extra storage pricing: ₹40 per 10 GB per month
    let storageAddon = (extraStorageGB / 10) * 40;

    return base + studentAddon + storageAddon;
  };

  // Generate dynamic WhatsApp consultation link
  const generateConfigWhatsAppUrl = () => {
    let msg = `Hi TutoLink Team, I want to discuss the ${tiers[selectedTier].name} plan for my coaching institute:\n\n`;
    msg += `• Selected Tier: ${tiers[selectedTier].name}\n`;
    msg += `• Enrolled Students: ~${studentTier} Students\n`;
    msg += `• Storage: ${tiers[selectedTier].baseStorage}${extraStorageGB > 0 ? ` + ${extraStorageGB} GB Extra Storage` : ''}\n`;
    msg += `• Billing Cycle: ${isAnnual ? 'Annual (Best Value)' : 'Monthly'}\n`;
    msg += `• Estimated Plan: Starts from ~₹${calculateDynamicEstimate().toLocaleString('en-IN')}/month\n\n`;
    msg += `Please send me the written proposal and details for our 14-day free trial.`;
    return "https://wa.me/917052422066?text=" + encodeURIComponent(msg);
  };

  const pricingTiers = [
    {
      id: 'basic',
      title: 'Basic Plan',
      badge: 'Offline Coaching CRM',
      subtitle: 'Complete online management for physical, offline coaching centers',
      startingPrice: isAnnual ? 999 : 1299,
      storageQuota: '5 GB Cloud Storage Included',
      storageDetail: 'Store all institute student records, offline exam report cards, batch registers, homework & study notes.',
      description: 'Replace paper registers, manual diaries, and fee notebooks with a centralized online management system.',
      highlights: [
        'Complete Student CRM & Batch Management (Single & 1-Click Excel import)',
        'Manual Offline Exam & Marks Entry with automated Class Rank Lists',
        'Digital Student Report Cards with subject breakdown & teacher remarks',
        'Teacher-Curated Daily Practice (DPP): Faculty create daily worksheets from Question Bank and circulate to batches',
        '1-Tap Daily Batch Attendance with instant WhatsApp absent alerts to parents',
        'Fee installment ledger, cash/UPI payment recording & stamped PDF receipts',
        'Upload & share important study materials, chapter PDFs & homework (up to 5 GB)',
        'Parent Transparency Desk: Parents track attendance, test marks & receipts',
        'Walk-In Admission Inquiry CRM so no prospective student lead is lost',
        'Multi-login staff access: Director, Faculty/Teacher, and Receptionist/Accountant',
        'Buy extra storage on demand anytime (just ₹40/mo per extra 10 GB)'
      ],
      btnText: 'Start Basic Plan at ₹999/mo',
      featured: true,
      tagColor: 'bg-[#ECF4E2] text-[#638249] border-[#C1DAB0]'
    },
    {
      id: 'digital',
      title: 'Digital Plan',
      badge: 'Online Tests & Hybrid',
      subtitle: 'For coachings adding computer exams and digital question practice',
      startingPrice: isAnnual ? 1799 : 2299,
      storageQuota: '25 GB Cloud Storage Included',
      storageDetail: 'Ample capacity for question banks, LaTeX mathematical formulas, test responses & notes.',
      description: 'Everything in Basic plus authentic computer-based exams and automated practice problem generation.',
      highlights: [
        'Everything in Basic Plan, plus:',
        'Real NTA-pattern Computer-Based Exam (CBT) simulator for JEE/NEET/CUET',
        'Upload your own private Question Bank in Word or Excel with LaTeX support',
        'Daily Practice Problems (DPP) builder with timed drills & auto-grading',
        'Automated National/AIR rank cards & subject-wise time analytics',
        'Interactive Student Doubt Forum with teacher voice notes & photo answers',
        'Expanded 25 GB Secure Cloud Storage'
      ],
      btnText: 'Explore Digital Plan',
      featured: false,
      tagColor: 'bg-amber-100 text-amber-900 border-amber-200'
    },
    {
      id: 'premium',
      title: 'Premium Plan',
      badge: 'Branded App & Live Academy',
      subtitle: 'For premier institutes launching their own mobile app & live hybrid classes',
      startingPrice: isAnnual ? 2999 : 3699,
      storageQuota: '100 GB Dedicated Media Storage',
      storageDetail: 'Dedicated low-latency media servers for live broadcasts & encrypted lecture archives.',
      description: 'Everything in Digital plus your personal branded Android app on Play Store and in-house live streaming.',
      highlights: [
        'Everything in Digital Plan, plus:',
        'Your Own Branded Android Mobile App published on Google Play Store',
        'Your Custom Institute Website Domain (portal.yourcoaching.com)',
        'In-house HD Live Class Studio with digital whiteboard & auto-recording',
        'Video library locked to enrolled students',
        'Public Course & Test Series Store (5% platform fee on online course sales)',
        'Dedicated 100 GB High-Capacity Media Storage Quota'
      ],
      btnText: 'Explore Premium Plan',
      featured: false,
      tagColor: 'bg-blue-100 text-blue-900 border-blue-200'
    }
  ];

  // Deep dive into Basic Tier features
  const basicTierFeatures = [
    {
      icon: Users,
      title: "1. Student CRM & Batch Management",
      desc: "Maintain clean digital records of all enrolled students. Store parent phone numbers, admission dates, school/board, and allocate students to morning, evening, or weekend batches. Import hundreds of students in 10 seconds via Excel."
    },
    {
      icon: FileCheck,
      title: "2. Manual Offline Exam & Marks Recording",
      desc: "Create offline classroom exams (Weekly Unit Tests, Monthly Exams, Full Pen-Paper Mocks). Teachers enter student marks in a fast tabular sheet. TutoLink automatically calculates percentages, batch highest/average, and class ranks."
    },
    {
      icon: Award,
      title: "3. Digital Student Report Cards",
      desc: "Stop printing and hand-writing paper report cards. Generate clean, branded digital report cards with subject marks breakdown, class rank, and teacher remarks that parents can view directly on mobile."
    },
    {
      icon: Clock,
      title: "4. 1-Tap Daily Attendance & WhatsApp Alerts",
      desc: "Teachers mark batch attendance in under 5 seconds from mobile or laptop. If a student is absent, parents receive an instant automated WhatsApp or SMS notification, building deep parent trust."
    },
    {
      icon: IndianRupee,
      title: "5. Fee Installments & Stamped Digital Receipts",
      desc: "Record offline fee payments made via cash, cheque, or UPI QR. Track upcoming installments, send polite WhatsApp fee due reminders with 1-tap payment links, and issue official PDF fee receipts with your coaching stamp."
    },
    {
      icon: BookOpen,
      title: "6. Study Material & Document Sharing (5 GB Storage)",
      desc: "Provide limited, essential content to your offline students. Upload chapter summary PDFs, formula cheat sheets, weekly assignments, homework sheets, and institute holiday notices. Students access them securely anytime."
    },
    {
      icon: Smartphone,
      title: "7. Parent Transparency & Tracking Desk",
      desc: "Give parents total peace of mind. Parents can log in to check their child's daily attendance records, view offline test marks and ranks, see upcoming exam dates, and download official fee receipts."
    },
    {
      icon: Building2,
      title: "8. Walk-In Admission Inquiry Manager",
      desc: "Never lose a prospective admission again. Receptionists can log walk-in student inquiries, parent contact details, target courses, and follow-up reminders to boost your coaching enrollment rate."
    },
    {
      icon: Layers,
      title: "9. Teacher-Curated DPPs (From Question Bank)",
      desc: "Teachers and faculty can curate Daily Practice Problem (DPP) sets directly from the Question Bank and circulate them to their batches. Students solve these structured worksheets with timer and auto-evaluation, while self-generation is reserved for Digital & Premium tiers."
    },
    {
      icon: HardDrive,
      title: "10. 5 GB Storage + Easy On-Demand Expansion",
      desc: "Includes 5 GB of secure cloud storage—plenty of room for thousands of student records, test PDFs, homework, and study notes. If you ever need more space, buy extra storage anytime without changing your plan."
    }
  ];

  const pricingFaqs = [
    {
      q: "What is the Basic Plan, and who is it designed for?",
      a: "The Basic Plan (starts at ₹999/month) is built specifically for physical, offline coaching centers and tuition academies. It acts as an all-in-one CRM and management platform. It allows you to store all coaching data online, manage student admissions, enter offline exam marks manually, mark attendance, track fees with stamped PDF receipts, circulate teacher DPPs, and share up to 5 GB of study materials."
    },
    {
      q: "Does the Basic Plan include Daily Practice Problems (DPP)?",
      a: "Yes! In the Basic Plan, teachers and faculty can create DPP worksheets directly from the Question Bank and circulate them to their batches. Students can solve and submit these teacher-assigned DPPs with instant scoring and solutions. Student self-generated custom practice sets and unlimited on-demand practice arenas are available in the Digital and Premium tiers."
    },
    {
      q: "How does offline exam management work in the Basic Plan?",
      a: "You schedule your regular offline pen-and-paper tests in the system. After grading answer sheets, teachers or staff enter marks in a fast tabular sheet. TutoLink automatically calculates total scores, percentages, batch averages, and class ranks, generating clean digital report cards for parents."
    },
    {
      q: "How much storage is included in the Basic Plan, and can we buy more?",
      a: "The Basic Plan includes 5 GB of secure cloud storage. That is more than enough for thousands of student profiles, batch registers, offline test score sheets, homework assignments, and PDF study notes. If your coaching needs more storage, you can easily purchase extra storage on demand at wholesale rates (just ₹40/month per additional 10 GB) with zero lock-in."
    },
    {
      q: "Can parents track their children in the Basic Plan?",
      a: "Yes! Parents receive a dedicated login or direct mobile view. They can check daily attendance (and receive instant WhatsApp alerts when absent), view offline test marks and report cards, see upcoming test schedules, and download official fee receipts."
    },
    {
      q: "What is the difference between the Basic, Digital, and Premium plans?",
      a: "The Basic Plan focuses on offline coaching operations, CRM, manual test marks, attendance, fees, and 5 GB of study material storage. The Digital Plan adds online Computer-Based Tests (CBT) on NTA pattern, private question bank upload, and DPP generator with 25 GB storage. The Premium Plan adds your own branded Android mobile app on Play Store, custom domain, and in-house HD live classes with 100 GB storage."
    },
    {
      q: "What if we have custom requirements or multiple branches?",
      a: "We offer Customized Plans on Demand for large institutes, multi-branch academies, or specialized requirements. Simply contact our team on WhatsApp, and we will tailor a plan for your institute."
    },
    {
      q: "Do you take any percentage or cut from student fees?",
      a: "No. 100% of the tuition fees you collect, offline or online, go directly to your institute's bank account or cash counter. The only exception is the online Course & Test Series Store: on courses and test series you sell online, Tutolink keeps a 5% platform fee and the rest is paid to your account."
    },
    {
      q: "Is there any setup fee, and can we test it before paying?",
      a: "Zero setup fee. We import your existing student rosters from Excel for free, and every institute gets a 14-Day 100% Risk-Free Trial to test all features before paying."
    }
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 sm:space-y-20 font-sans">
      
      {/* 1. Header: 3-Tier Model Philosophy */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ECF4E2] border border-[#C1DAB0] text-xs font-black uppercase text-[#638249] tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Transparent 3-Tier Pricing • Basic Starts at Just ₹999/Month</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-[#28371B] font-heading tracking-tight leading-tight">
          Simple Subscription Tiers. <br className="hidden sm:inline" />
          <span className="relative inline-block text-[#28371B]">
            Built Around How Your Coaching Operates.
            <svg className="absolute -bottom-2 left-0 w-full h-2.5 text-[#7B9D60]/30 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0,15 Q50,0 100,15" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[#5A7446] font-medium leading-relaxed max-w-2xl mx-auto">
          Choose the tier that matches your coaching: <strong>Basic</strong> for offline coaching CRM &amp; marks, <strong>Digital</strong> for online CBT tests, or <strong>Premium</strong> for your own branded mobile app. Customized plans available on demand.
        </p>

        {/* Annual vs Monthly Billing Toggle */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs sm:text-sm font-bold ${!isAnnual ? 'text-[#28371B]' : 'text-[#5A7446]'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-7 rounded-full bg-[#7B9D60] p-1 transition-colors relative cursor-pointer"
            aria-label="Toggle annual billing"
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${isAnnual ? 'translate-x-7' : 'translate-x-0'}`} />
          </button>
          <span className={`text-xs sm:text-sm font-bold flex items-center gap-1.5 ${isAnnual ? 'text-[#28371B]' : 'text-[#5A7446]'}`}>
            <span>Annual Billing</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wide">
              Save 25%
            </span>
          </span>
        </div>
      </div>

      {/* 2. Three Main Subscription Tiers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {pricingTiers.map((tier) => {
          return (
            <div
              key={tier.id}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                tier.featured
                  ? 'bg-white border-2 border-[#7B9D60] shadow-xl shadow-[#7B9D60]/10 ring-4 ring-[#7B9D60]/10 -translate-y-1'
                  : 'bg-white border border-[#D9E8CA] hover:border-[#7B9D60]/60 shadow-sm'
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#7B9D60] text-white text-[11px] font-black uppercase tracking-wider shadow-sm">
                  ⭐ RECOMMENDED FOR OFFLINE COACHING
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider mb-2 border ${tier.tagColor}`}>
                    {tier.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#28371B] font-heading">
                    {tier.title}
                  </h3>
                  <p className="text-xs text-[#5A7446] font-medium mt-1 leading-relaxed">
                    {tier.subtitle}
                  </p>
                </div>

                {/* Price Display */}
                <div className="p-4 rounded-2xl bg-[#FAFCF9] border border-[#D9E8CA]/80 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#5A7446] tracking-wider block">
                    Starting At
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-[#28371B]">
                      ₹{tier.startingPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#5A7446] font-bold">
                      / month
                    </span>
                  </div>
                  <span className="text-[11px] text-[#5A7446] block font-medium">
                    {isAnnual ? 'Billed annually (Best Value)' : 'Billed monthly'} • 0% Commission on Fees
                  </span>
                </div>

                {/* Dedicated Storage Quota Callout */}
                <div className="p-3.5 rounded-xl bg-[#ECF4E2]/70 border border-[#C1DAB0] flex items-start gap-3">
                  <HardDrive className="w-4 h-4 text-[#638249] flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-[#28371B] block">
                      {tier.storageQuota}
                    </span>
                    <p className="text-[11px] text-[#5A7446] leading-tight">
                      {tier.storageDetail}
                    </p>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-[11px] font-black uppercase text-[#28371B] tracking-wider block">
                    Features Included:
                  </span>
                  {tier.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#28371B]">
                      <div className="w-4 h-4 rounded-full bg-[#ECF4E2] text-[#638249] flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-[#D9E8CA]/60 space-y-2">
                <button
                  onClick={onOpenDemoModal}
                  className={`w-full py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-xs ${
                    tier.featured
                      ? 'bg-[#7B9D60] hover:bg-[#638249] text-white shadow-md'
                      : 'bg-[#28371B] hover:bg-[#3d512a] text-white'
                  }`}
                >
                  <span>{tier.btnText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-center text-[#5A7446] font-medium">
                  Includes 14-Day Free Risk-Free Trial
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Customized Plan On Demand Banner */}
      <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[#D9E8CA] p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#ECF4E2] text-[#638249] flex items-center justify-center flex-shrink-0 font-bold">
            <Building2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase text-[#638249] tracking-wider">
              Need Something Specific?
            </span>
            <h3 className="text-lg sm:text-xl font-black text-[#28371B] font-heading">
              Customized Plans on Demand for Large &amp; Multi-Branch Academies
            </h3>
            <p className="text-xs text-[#5A7446] leading-relaxed font-medium">
              Have 1,000+ students, multiple city branches, custom server requirements, or custom ERP integration needs? We build custom deployments on demand.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenDemoModal}
          className="px-6 py-3.5 rounded-xl bg-[#28371B] hover:bg-[#3d512a] text-white text-xs sm:text-sm font-black whitespace-nowrap transition cursor-pointer shadow-sm flex items-center gap-2"
        >
          <span>Request Custom Plan</span>
          <ArrowRight className="w-4 h-4 text-[#7B9D60]" />
        </button>
      </div>

      {/* 3. IN-DEPTH SPOTLIGHT: Basic Tier Features (Offline Coaching CRM) */}
      <div className="max-w-5xl mx-auto space-y-8 bg-gradient-to-br from-[#FAFCF9] via-white to-[#ECF4E2]/30 rounded-3xl border border-[#D9E8CA] p-6 sm:p-10 shadow-sm">
        
        <div className="text-center sm:text-left space-y-2 border-b border-[#D9E8CA]/70 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#ECF4E2] border border-[#C1DAB0] text-xs font-black uppercase text-[#638249] tracking-wider">
            <FileCheck className="w-3.5 h-3.5 text-[#7B9D60]" />
            <span>Deep Dive: Basic Tier</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#28371B] font-heading">
            Everything in the Basic Tier: Complete Offline Coaching CRM
          </h2>
          <p className="text-xs sm:text-sm text-[#5A7446] font-medium leading-relaxed max-w-3xl">
            Designed specifically for physical offline coaching institutes and tuition centers. Store all your coaching records online, automate attendance, enter offline test marks, manage fee installments, and provide essential study notes with 5 GB storage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {basicTierFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-[#D9E8CA] hover:border-[#7B9D60] transition shadow-xs space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#ECF4E2] text-[#638249] flex items-center justify-center font-bold">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black text-[#28371B] font-heading">
                  {feat.title}
                </h3>
                <p className="text-xs text-[#5A7446] leading-relaxed font-medium">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* 5 GB Storage & On-Demand Add-on Highlight Box */}
        <div className="bg-white rounded-2xl border-2 border-[#7B9D60]/50 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-xs">
          <div className="space-y-1 max-w-xl">
            <div className="flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-[#7B9D60]" />
              <h4 className="text-sm sm:text-base font-black text-[#28371B]">
                5 GB Cloud Storage Included • Flexible On-Demand Expansion
              </h4>
            </div>
            <p className="text-xs text-[#5A7446] font-medium leading-relaxed">
              5 GB easily holds thousands of student records, exam score sheets, homework, and study notes. If your study material vault grows, you can buy extra storage anytime for just <strong>₹40/month per additional 10 GB</strong> without changing your subscription.
            </p>
          </div>

          <a
            href={generateConfigWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#ECF4E2] hover:bg-[#D9E8CA] text-[#28371B] font-bold text-xs transition flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Ask About Storage on WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#7B9D60]" />
          </a>
        </div>

      </div>

      {/* 4. Interactive "Configure Your Plan" Estimator */}
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-white via-[#FAFCF9] to-[#ECF4E2]/40 rounded-3xl border border-[#D9E8CA] p-6 sm:p-10 shadow-sm space-y-8">
        
        <div className="border-b border-[#D9E8CA]/70 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#ECF4E2] border border-[#C1DAB0] text-[#638249] text-[10px] font-black uppercase tracking-wider mb-2">
            <Sliders className="w-3 h-3 text-[#7B9D60]" />
            <span>Interactive Plan Calculator</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#28371B] font-heading">
            Calculate Your Exact Plan &amp; Storage Options
          </h2>
          <p className="text-xs text-[#5A7446] font-medium mt-1">
            Pick your tier, student capacity, and optional storage add-on to generate an instant consultation message for our team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Selectors */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Tier Selection */}
            <div className="space-y-3">
              <label className="text-xs sm:text-sm font-bold text-[#28371B] block">
                1. Select Your Subscription Tier:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'basic', label: 'Basic Plan', sub: 'Starts ₹999/mo', tag: 'Offline CRM (5 GB)' },
                  { id: 'digital', label: 'Digital Plan', sub: 'Starts ₹1,799/mo', tag: 'CBT Tests (25 GB)' },
                  { id: 'premium', label: 'Premium Plan', sub: 'Starts ₹2,999/mo', tag: 'Personal App (100 GB)' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedTier(item.id)}
                    className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      selectedTier === item.id
                        ? 'bg-white border-[#7B9D60] shadow-md ring-2 ring-[#7B9D60]/20'
                        : 'bg-white/80 border-[#D9E8CA] hover:border-[#7B9D60]/60'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-xs font-black text-[#28371B]">{item.label}</span>
                    </div>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#ECF4E2] text-[#638249] mt-1.5 inline-block w-fit">
                      {item.tag}
                    </span>
                    <span className="text-[11px] text-[#5A7446] font-bold mt-2">
                      {item.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Student Strength */}
            <div className="space-y-3 bg-white p-5 rounded-2xl border border-[#D9E8CA]">
              <div className="flex justify-between items-center">
                <label className="text-xs sm:text-sm font-bold text-[#28371B] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#7B9D60]" />
                  <span>2. Total Enrolled Students:</span>
                </label>
                <span className="px-3.5 py-1 bg-[#ECF4E2] border border-[#C1DAB0] rounded-xl text-[#638249] font-black text-xs sm:text-sm">
                  {studentTier} Students
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                {[50, 150, 300, 500].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setStudentTier(tier)}
                    className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      studentTier === tier
                        ? 'bg-[#7B9D60] text-white border-[#7B9D60] shadow-xs'
                        : 'bg-[#FAFCF9] text-[#28371B] border-[#D9E8CA] hover:border-[#7B9D60]'
                    }`}
                  >
                    {tier} Students
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Add-on Storage Purchase */}
            <div className="space-y-3 bg-white p-5 rounded-2xl border border-[#D9E8CA]">
              <div className="flex justify-between items-center">
                <label className="text-xs sm:text-sm font-bold text-[#28371B] flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-[#7B9D60]" />
                  <span>3. Need Additional Cloud Storage?</span>
                </label>
                <span className="text-xs font-bold text-[#5A7446]">
                  {extraStorageGB > 0 ? `+${extraStorageGB} GB Extra (+₹${(extraStorageGB / 10) * 40}/mo)` : 'Included Base Only'}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                {[
                  { gb: 0, label: 'Base Only' },
                  { gb: 10, label: '+10 GB (₹40)' },
                  { gb: 25, label: '+25 GB (₹100)' },
                  { gb: 50, label: '+50 GB (₹200)' }
                ].map((item) => (
                  <button
                    key={item.gb}
                    onClick={() => setExtraStorageGB(item.gb)}
                    className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      extraStorageGB === item.gb
                        ? 'bg-[#7B9D60] text-white border-[#7B9D60] shadow-xs'
                        : 'bg-[#FAFCF9] text-[#28371B] border-[#D9E8CA] hover:border-[#7B9D60]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#5A7446] mt-1">
                Extra storage can be added or removed anytime as your coaching study materials expand.
              </p>
            </div>

          </div>

          {/* Right: Summary Card & Instant Consultation Action */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border border-[#D9E8CA] shadow-sm space-y-5">
            
            <div className="border-b border-[#D9E8CA]/70 pb-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-[#638249] tracking-wider block">
                  Tailored Plan Estimate
                </span>
                <h3 className="text-lg font-black text-[#28371B] mt-0.5 font-heading">
                  Your Configuration
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#5A7446] font-bold block">Estimated:</span>
                <span className="text-2xl font-black text-[#28371B]">
                  ~₹{calculateDynamicEstimate().toLocaleString('en-IN')}<span className="text-xs font-bold text-[#5A7446]">/mo</span>
                </span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-[#D9E8CA]/40">
                <span className="text-[#5A7446]">Selected Tier:</span>
                <span className="font-black text-[#28371B]">{tiers[selectedTier].name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#D9E8CA]/40">
                <span className="text-[#5A7446]">Student Strength:</span>
                <span className="font-bold text-[#28371B]">{studentTier} Enrolled Students</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#D9E8CA]/40">
                <span className="text-[#5A7446]">Included Storage:</span>
                <span className="font-bold text-[#7B9D60]">{tiers[selectedTier].baseStorage}</span>
              </div>
              {extraStorageGB > 0 && (
                <div className="flex justify-between py-1 border-b border-[#D9E8CA]/40">
                  <span className="text-[#5A7446]">Extra Storage Add-On:</span>
                  <span className="font-bold text-[#7B9D60]">+{extraStorageGB} GB (+₹{(extraStorageGB / 10) * 40}/mo)</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-b border-[#D9E8CA]/40">
                <span className="text-[#5A7446]">Offline Exam &amp; Marks Entry:</span>
                <span className="font-bold text-[#7B9D60]">Included in All Tiers</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#D9E8CA]/40">
                <span className="text-[#5A7446]">Daily Attendance &amp; Absent Alerts:</span>
                <span className="font-bold text-[#7B9D60]">Included Free</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#D9E8CA]/40">
                <span className="text-[#5A7446]">Risk-Free Trial:</span>
                <span className="font-black text-[#7B9D60]">14 Days (100% Free)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#5A7446]">Online Course Sales Fee:</span>
                <span className="font-black text-[#28371B]">5% (rest paid to you)</span>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <a
                href={generateConfigWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-slate-950" />
                <span>Send Configuration on WhatsApp</span>
              </a>

              <button
                onClick={onOpenDemoModal}
                className="w-full py-3.5 px-4 rounded-xl bg-[#28371B] hover:bg-[#3d512a] text-white font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#7B9D60]" />
                <span>Request 1-on-1 Call With Founders</span>
              </button>
            </div>

            <p className="text-[11px] text-[#5A7446] text-center font-medium">
              ⚡ Written proposal from our team after a short call.
            </p>

          </div>

        </div>

      </div>

      {/* 5. Pricing FAQs */}
      <div className="max-w-4xl mx-auto space-y-6 pt-4">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#ECF4E2] border border-[#C1DAB0] text-[#638249] text-xs font-black uppercase">
            <HelpCircle className="w-3.5 h-3.5 text-[#7B9D60]" />
            <span>Billing, Tiers &amp; Storage FAQs</span>
          </div>
          <h2 className="text-2xl font-black text-[#28371B] font-heading">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {pricingFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                  isOpen ? 'border-[#7B9D60] shadow-sm' : 'border-[#D9E8CA] hover:border-[#7B9D60]/50'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="text-sm font-bold text-[#28371B] font-heading pr-2">
                    {faq.q}
                  </span>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform flex-shrink-0 ${
                    isOpen ? 'bg-[#7B9D60] text-white rotate-180' : 'bg-[#FAFCF9] text-[#5A7446] border border-[#D9E8CA]'
                  }`}>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-[#5A7446] leading-relaxed border-t border-[#D9E8CA]/40 font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. Bottom Hotline Callout */}
      <div className="p-6 sm:p-9 rounded-3xl bg-gradient-to-br from-[#28371B] via-[#3E552A] to-[#7B9D60] text-white text-center max-w-4xl mx-auto space-y-4 shadow-xl">
        <h3 className="text-xl sm:text-2xl font-black font-heading text-white">
          Want to Set Up Your Offline Coaching on TutoLink?
        </h3>
        <p className="text-xs sm:text-sm text-white/85 max-w-lg mx-auto font-medium leading-relaxed">
          Talk directly to our founders. We will set up your student batches, offline exam grading, and fee ledgers with a 14-day free trial.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+917052422066"
            className="px-6 py-3 rounded-xl bg-white text-[#28371B] hover:bg-gray-100 font-black text-xs sm:text-sm transition shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-[#7B9D60]" />
            <span>Call: +91 70524 22066</span>
          </a>

          <a
            href={generateConfigWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm transition shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-slate-950" />
            <span>Discuss on WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
}
