import React, { useState } from 'react';
import { 
  Monitor, 
  Video, 
  IndianRupee, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  MessageCircle, 
  Lock, 
  BarChart3, 
  Users, 
  FileText, 
  Building2, 
  Play,
  FileCheck,
  UserCheck,
  MessageSquare,
  Mic,
  BookOpen,
  Trophy,
  Target,
  Boxes,
  Globe,
  ShoppingCart,
  ShieldAlert,
  Flame,
  Zap,
  Award,
  Layers,
  X,
  PhoneCall
} from 'lucide-react';

export default function FeaturesPage({ onOpenDemoModal, onNavigate }) {
  // Functional Category Filter Tab
  const [filterTab, setFilterTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Capabilities', count: 22 },
    { id: 'offline-crm', label: 'Offline CRM & Attendance', count: 5 },
    { id: 'cbt-exams', label: 'CBT Tests & Question Bank', count: 5 },
    { id: 'fees', label: 'WhatsApp Fees & Accounts', count: 4 },
    { id: 'live-study', label: 'Live Classes & Study Vault', count: 4 },
    { id: 'growth-security', label: 'Security & Growth', count: 4 }
  ];

  // Compact, punchy features — No docs, no heavy paragraphs, pure value
  const allFeatures = [
    {
      id: "crm",
      category: "offline-crm",
      categoryName: "Offline CRM",
      badge: "Core CRM",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      title: "Student Admissions & Batches",
      icon: Users,
      desc: "Import entire student rosters from Excel in 1 click with roll numbers and parent contacts.",
      tags: ["1-Click Excel", "Morning / Evening", "Parent Contacts"]
    },
    {
      id: "attendance",
      category: "offline-crm",
      categoryName: "Attendance",
      badge: "< 5s Speed",
      badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
      title: "1-Tap Attendance & WhatsApp",
      icon: UserCheck,
      desc: "Mark batch in 5s. Absent students trigger instant automated WhatsApp alerts to parents.",
      tags: ["< 5s Mark", "Instant WhatsApp", "Monthly % Log"]
    },
    {
      id: "offline-exams",
      category: "offline-crm",
      categoryName: "Offline Exams",
      badge: "Marks & Ranks",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      title: "Offline Test Marks & Report Cards",
      icon: FileCheck,
      desc: "Fast tabular marks input for pen-paper tests with auto-generated class ranks and scorecards.",
      tags: ["Tabular Marks", "Auto Class Rank", "Digital Scorecards"]
    },
    {
      id: "fees",
      category: "fees",
      categoryName: "Fee Recovery",
      badge: "0% Commission",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      title: "WhatsApp Fee Due Alerts",
      icon: IndianRupee,
      desc: "Polite automated WhatsApp due reminders with direct 1-tap UPI and official stamped PDF receipts.",
      tags: ["Polite WhatsApp", "1-Tap UPI", "Stamped PDF Receipt"]
    },
    {
      id: "cbt",
      category: "cbt-exams",
      categoryName: "Computer Tests",
      badge: "NTA Layout",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      title: "Real NTA Computer Exam Simulator",
      icon: Monitor,
      desc: "Authentic JEE/NEET test screen with +4/-1 marking, countdown timers, and instant AIR ranks.",
      tags: ["+4 / -1 Rules", "Palette Colors", "AIR Rank Card"]
    },
    {
      id: "question-vault",
      category: "cbt-exams",
      categoryName: "Private Vault",
      badge: "100% Private",
      badgeColor: "bg-slate-100 text-slate-800 border-slate-200",
      title: "Private Question Bank Vault",
      icon: FileText,
      desc: "Upload questions in Word (.docx) or Excel with LaTeX formulas. Strict private tenant isolation.",
      tags: ["Word / Excel Upload", "LaTeX Supported", "Zero Lock-In"]
    },
    {
      id: "live-classes",
      category: "live-study",
      categoryName: "Live Studio",
      badge: "Anti-Leak",
      badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
      title: "Live Classes & Video Library",
      icon: Video,
      desc: "Interactive live classes with student screen watermarking and 24/7 auto-saved video archives.",
      tags: ["Low Latency", "Anti-Piracy Mark", "24/7 Batch Archive"]
    },
    {
      id: "study-vault",
      category: "live-study",
      categoryName: "Study Materials",
      badge: "Download Lock",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      title: "Protected Study Notes Library",
      icon: BookOpen,
      desc: "Share chapter PDF notes and formula sheets with in-browser protection against downloads.",
      tags: ["Download Blocked", "Chapter Folders", "Dedicated Storage"]
    },
    {
      id: "dpp",
      category: "cbt-exams",
      categoryName: "Daily Homework",
      badge: "Daily Streaks",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      title: "60-Second DPP Builder",
      icon: Target,
      desc: "Curate 10-15 question daily practice problem sheets with study streak counters for students.",
      tags: ["60s Generation", "Timed Drills", "Streak Badges"]
    },
    {
      id: "doubts",
      category: "live-study",
      categoryName: "Doubt Solving",
      badge: "Voice & Photo",
      badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
      title: "Audio & Photo Doubt Desk",
      icon: Mic,
      desc: "Students snap doubt photos or record voice notes; teachers reply with audio or LaTeX formulas.",
      tags: ["Photo Upload", "Voice Notes", "Teacher Allocation"]
    },
    {
      id: "ai-maker",
      category: "cbt-exams",
      categoryName: "AI Automation",
      badge: "60-Second Maker",
      badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
      title: "Balanced AI Test Paper Maker",
      icon: Zap,
      desc: "Auto-balances difficulty ratio (40% Easy, 40% Med, 20% Hard) with full step-by-step answer keys.",
      tags: ["Instant Balance", "Complete Solutions", "Printable PDF"]
    },
    {
      id: "analytics",
      category: "cbt-exams",
      categoryName: "Analytics",
      badge: "Diagnostics",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      title: "Weakness Diagnostic Heatmaps",
      icon: BarChart3,
      desc: "Visual charts reveal weak chapters and time spent per question to guide teacher revision.",
      tags: ["Weak Chapter Alert", "Time Per Question", "Batch Trends"]
    },
    {
      id: "security",
      category: "growth-security",
      categoryName: "Security",
      badge: "Single Session",
      badgeColor: "bg-red-100 text-red-800 border-red-200",
      title: "Single-Tab Anti-Sharing Lock",
      icon: ShieldAlert,
      desc: "Stops multiple students from pooling money and sharing a single paid login across different phones.",
      tags: ["Single Session", "IP Detection", "Revenue Shield"]
    },
    {
      id: "proctoring",
      category: "growth-security",
      categoryName: "Proctoring",
      badge: "Anti-Cheating",
      badgeColor: "bg-slate-100 text-slate-800 border-slate-200",
      title: "Live Exam WebCam Proctoring",
      icon: Lock,
      desc: "Full-screen test lock with tab-switch violation warnings and periodic webcam snapshots.",
      tags: ["Tab-Switch Alert", "Webcam Snapshots", "Copy-Paste Blocked"]
    },
    {
      id: "scholarship",
      category: "growth-security",
      categoryName: "Lead Capture",
      badge: "Admissions",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      title: "Public Talent Search Tests (/e/[id])",
      icon: Globe,
      desc: "Share open scholarship mock tests on WhatsApp to capture verified student numbers and leads.",
      tags: ["Public Link", "Lead Phone Capture", "Auto Discount"]
    },
    {
      id: "leaderboard",
      category: "growth-security",
      categoryName: "Motivation",
      badge: "Ranks",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      title: "Batch Leaderboards & Toppers",
      icon: Trophy,
      desc: "Live batch rank leaderboard and consistency streaks to drive daily student exam practice.",
      tags: ["Batch Top Ranks", "Percentile Score", "Weekly Badges"]
    },
    {
      id: "batch-chats",
      category: "live-study",
      categoryName: "Broadcast",
      badge: "No Spam",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      title: "Batch Announcements & Polls",
      icon: MessageSquare,
      desc: "Clean broadcast-only updates, timetable circulars, and interactive live classroom polls.",
      tags: ["Broadcast Only", "Timetable Alerts", "Live Polls"]
    },
    {
      id: "coupons",
      category: "fees",
      categoryName: "Discounts",
      badge: "Marketing",
      badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
      title: "Custom Discount Promo Codes",
      icon: Flame,
      desc: "Create flat-off or percentage discount coupon codes with custom expiry dates and usage limits.",
      tags: ["Flat / % Off", "Expiry Dates", "Counselor Attribution"]
    },
    {
      id: "inventory",
      category: "offline-crm",
      categoryName: "Operations",
      badge: "Logistics",
      badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
      title: "Books & Inventory Tracker",
      icon: Boxes,
      desc: "Track printed textbook modules, coaching bags, uniform sets, and OMR sheets with stock alerts.",
      tags: ["Study Kits", "Stock Alerts", "Uniforms & Bags"]
    },
    {
      id: "store",
      category: "fees",
      categoryName: "Course Store",
      badge: "Direct Sales",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      title: "Online Course Store (/course/[id])",
      icon: ShoppingCart,
      desc: "Sell your crash courses and test series bundles online with multi-validity tiers and UPI checkout.",
      tags: ["Public Store", "Multi-Validity", "Instant Enrollment"]
    },
    {
      id: "practice",
      category: "cbt-exams",
      categoryName: "Self Study",
      badge: "Instant Check",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      title: "Self-Paced Chapter Practice",
      icon: Award,
      desc: "Chapter-by-chapter practice with immediate green/red correctness feedback and full solutions.",
      tags: ["Instant Feedback", "My Mistakes Vault", "Chapter Filter"]
    },
    {
      id: "leads",
      category: "offline-crm",
      categoryName: "Counselor CRM",
      badge: "Zero Lost Leads",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      title: "Walk-in Inquiry Follow-Up CRM",
      icon: Building2,
      desc: "Log walk-in parent inquiries at the front desk, assign counselors, and track demo conversions.",
      tags: ["Parent Follow-ups", "Demo Tracking", "Zero Lost Leads"]
    }
  ];

  // Filter features based on active tab
  const filteredFeatures = filterTab === 'all' 
    ? allFeatures 
    : allFeatures.filter(f => f.category === filterTab);

  const whatsappDirectUrl = "https://wa.me/917052422066?text=" + encodeURIComponent(
    "Hi TutoLink Team, I am browsing your Features page and want to discuss custom settings for my coaching institute."
  );

  return (
    <div className="pt-24 sm:pt-30 pb-20 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 sm:space-y-14">
      
      {/* 1. Header: Concise & Punchy */}
      <div className="text-center max-w-3xl mx-auto space-y-3 px-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECF4E2] border border-[#C1DAB0] text-[11px] font-black uppercase text-[#638249] tracking-wider shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#7B9D60]" />
          <span>Complete Coaching Operating System</span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#28371B] tracking-tight leading-tight">
          Everything Your Coaching Needs. <br className="hidden sm:inline" />
          <span className="text-[#638249]">Zero Complex Paperwork.</span>
        </h1>

        <p className="text-xs sm:text-sm text-[#5A7446] font-medium leading-relaxed max-w-xl mx-auto">
          Fast to set up, built for Indian coaching institutes. Start simple with offline CRM and fees, expand anytime.
        </p>

        {/* 4 Micro Trust Badges */}
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-bold text-[#5A7446]">
          <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-[#D9E8CA] text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#7B9D60]" />
            <span>2-Hour Setup</span>
          </span>
          <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-[#D9E8CA] text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#7B9D60]" />
            <span>0% Fee Commission</span>
          </span>
          <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-[#D9E8CA] text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#7B9D60]" />
            <span>100% Your Own Brand</span>
          </span>
          <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-[#D9E8CA] text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#7B9D60]" />
            <span>12-Hour Support</span>
          </span>
        </div>
      </div>

      {/* 2. Interactive Category Filter Tabs (Horizontally scrollable on mobile) */}
      <div className="max-w-5xl mx-auto space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-black uppercase text-[#638249] tracking-wider block">
            Filter Capabilities ({filteredFeatures.length})
          </span>
          {filterTab !== 'all' && (
            <button
              onClick={() => setFilterTab('all')}
              className="text-[11px] text-[#638249] hover:text-[#28371B] font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Show All</span>
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Filter Pill Carousel */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 no-scrollbar -mx-2 px-2 sm:mx-0 sm:px-0 sm:flex-wrap">
          {categories.map((cat) => {
            const isActive = filterTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilterTab(cat.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                  isActive
                    ? 'bg-[#7B9D60] text-white shadow-xs'
                    : 'bg-white border border-[#D9E8CA] text-[#28371B] hover:border-[#7B9D60] hover:bg-[#ECF4E2]/40'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#ECF4E2] text-[#638249]'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. COMPACT & PUNCHY CARDS GRID (No documentation wall of text) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 max-w-6xl mx-auto">
        {filteredFeatures.map((feat) => {
          const Icon = feat.icon;
          return (
            <div 
              key={feat.id}
              className="bg-white rounded-2xl p-4 border border-[#D9E8CA] hover:border-[#7B9D60] shadow-2xs hover:shadow-xs transition-all duration-150 flex flex-col justify-between group space-y-2.5"
            >
              <div className="space-y-2">
                {/* Header: Icon + Category Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-xl bg-[#ECF4E2] text-[#638249] flex items-center justify-center font-bold">
                    <Icon className="w-4 h-4 text-[#7B9D60]" />
                  </div>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${feat.badgeColor}`}>
                    {feat.badge}
                  </span>
                </div>

                {/* Short Title */}
                <h3 className="text-sm font-black text-[#28371B] leading-snug">
                  {feat.title}
                </h3>

                {/* 1 punchy one-liner */}
                <p className="text-xs text-[#5A7446] font-medium leading-relaxed">
                  {feat.desc}
                </p>

                {/* 2-3 Micro Chips / Tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {feat.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#FAFCF9] border border-[#D9E8CA] text-[#28371B]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick 1-Click Launch Link */}
              <div className="pt-2 border-t border-[#D9E8CA]/60 flex items-center justify-between text-[11px] font-bold text-[#638249]">
                <button
                  onClick={() => onNavigate('demo')}
                  className="hover:text-[#28371B] flex items-center gap-1 transition cursor-pointer"
                >
                  <span>Test in Demo</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <span className="text-[9px] text-slate-400 font-semibold">{feat.categoryName}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. TUTOLINK VS TRADITIONAL SOFTWARE BATTLECARD */}
      <div className="max-w-5xl mx-auto space-y-6 pt-2">
        <div className="text-center max-w-xl mx-auto space-y-1.5 px-2">
          <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#ECF4E2] border border-[#C1DAB0] text-[10px] font-black uppercase text-[#638249] tracking-wider">
            <Layers className="w-3 h-3" />
            <span>Honest Comparison</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#28371B]">
            Why Modern Coachings Choose Tutolink
          </h2>
          <p className="text-xs text-[#5A7446] font-medium leading-relaxed">
            Tutolink vs. Traditional Coaching Software (Classplus, Teachmint, Paper/Excel)
          </p>
        </div>

        {/* Compact Comparison Table */}
        <div className="overflow-x-auto -mx-2 px-2 sm:mx-0 sm:px-0">
          <table className="w-full text-left border-collapse bg-white rounded-2xl border border-[#D9E8CA] overflow-hidden shadow-2xs min-w-[580px]">
            <thead>
              <tr className="bg-[#ECF4E2]/70 border-b border-[#D9E8CA] text-[11px] font-black text-slate-800 uppercase tracking-wider">
                <th className="py-3 px-4">Capability</th>
                <th className="py-3 px-4 text-[#638249] font-black bg-emerald-50/70 border-x border-[#D9E8CA]">
                  ⭐ Tutolink
                </th>
                <th className="py-3 px-4 text-slate-500 font-bold">Classplus / Others</th>
                <th className="py-3 px-4 text-slate-400 font-bold">Paper &amp; Excel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
              {[
                {
                  area: "Your Brand",
                  tuto: "100% Your Own Logo & Custom Name",
                  others: "Generic marketplace branding",
                  manual: "No digital app"
                },
                {
                  area: "Tuition Fees",
                  tuto: "0% Commission (100% money direct to you)",
                  others: "Takes 3% to 15% payment cut",
                  manual: "High cash leakages"
                },
                {
                  area: "Upfront Cost",
                  tuto: "Affordable Monthly (No lock-in)",
                  others: "₹35,000 – ₹60,000 upfront contract",
                  manual: "Printing expenses"
                },
                {
                  area: "Question Bank",
                  tuto: "100% Private (Word/Excel with LaTeX)",
                  others: "Locked in their closed system",
                  manual: "Easily photocopied"
                },
                {
                  area: "CBT Exams",
                  tuto: "Real NTA Layout (+4/-1, palettes, timers)",
                  others: "Basic web forms",
                  manual: "Paper xeroxes"
                },
                {
                  area: "Support",
                  tuto: "Direct WhatsApp with Software Founders",
                  others: "Automated bots & long ticket queues",
                  manual: "No tech support"
                },
                {
                  area: "Setup Time",
                  tuto: "2 Hours (We import batches from Excel)",
                  others: "7 to 14 days",
                  manual: "Manual registers"
                }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 transition">
                  <td className="py-2.5 px-4 font-bold text-slate-900 text-xs">{row.area}</td>
                  <td className="py-2.5 px-4 font-black text-emerald-800 bg-emerald-50/40 border-x border-[#D9E8CA] flex items-center gap-1 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7B9D60] flex-shrink-0" />
                    <span>{row.tuto}</span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 text-xs">{row.others}</td>
                  <td className="py-2.5 px-4 text-slate-400 text-xs">{row.manual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. BOTTOM ACTION BANNER */}
      <div className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-[#28371B] via-[#4D6736] to-[#7B9D60] text-white text-center space-y-4 shadow-lg relative overflow-hidden">
        <h3 className="text-xl sm:text-3xl font-black text-white max-w-lg mx-auto leading-tight">
          Ready to Test All 22 Features Live?
        </h3>

        <p className="text-xs sm:text-sm text-white/85 max-w-md mx-auto font-medium leading-relaxed">
          No credit card or phone number required. Test drive Director, Teacher, and Student portals right in your browser.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('demo')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-slate-950" />
            <span>Try 1-Click Live Demo</span>
          </button>

          {onOpenDemoModal && (
            <button
              onClick={() => onOpenDemoModal("Full Platform Walkthrough")}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
              <span>Book 15-Min Call</span>
            </button>
          )}

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

    </div>
  );
}
