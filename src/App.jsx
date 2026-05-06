import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Users, 
  Home as HomeIcon, 
  ShieldCheck, 
  BookOpen, 
  ArrowRight, 
  CheckCircle, 
  Menu, 
  X,
  Briefcase,
  TrendingUp,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Quote,
  Target,
  Globe,
  Calendar,
  FileCheck,
  Gift,
  Newspaper,
  AlertCircle,
  CreditCard,
  Lock,
  RefreshCw
} from 'lucide-react';

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBar, setShowTopBar] = useState(true);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-teal-200 selection:text-teal-900 overflow-x-hidden relative">
      
      {/* NGO Standard Urgent Alert Bar */}
      {showTopBar && (
        <div className="bg-amber-600 text-white text-xs sm:text-sm font-medium py-2.5 px-4 relative z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p className="text-center">
              <strong>Winter Appeal 2024:</strong> Help us provide thermal blankets to 35+ homeless residents. 
              <button onClick={() => navigateTo('donate')} className="ml-2 underline font-bold hover:text-amber-100 transition-colors">Donate Now</button>
            </p>
            <button onClick={() => setShowTopBar(false)} className="absolute right-4 hover:bg-amber-700 p-1 rounded-full transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Sticky Navigation Wrapper */}
      <div className={`sticky top-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.06)] py-3' : 'bg-white py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => navigateTo('home')}
            >
              <div className="w-11 h-11 bg-gradient-to-br from-teal-600 to-teal-800 rounded-xl flex items-center justify-center shadow-lg shadow-teal-700/20 group-hover:scale-105 transition-transform duration-300">
                <Heart className="text-white w-6 h-6" fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-tight text-slate-900 tracking-wide">
                  Women's Welfare
                </span>
                <span className="text-[10px] font-bold text-teal-700 tracking-[0.2em] uppercase">
                  Foundation
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'initiatives', label: 'Our Initiatives' },
                { id: 'volunteer', label: 'Get Involved' },
                { id: 'csr', label: 'CSR & Partners' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigateTo(link.id)}
                  className={`text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 ${
                    activePage === link.id ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pl-4 ml-2 border-l border-slate-200">
                <button 
                  onClick={() => navigateTo('donate')}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-6 py-2.5 rounded-full font-bold transition-all duration-300 shadow-[0_8px_20px_rgba(245,158,11,0.25)] hover:shadow-[0_10px_25px_rgba(245,158,11,0.4)] hover:-translate-y-0.5"
                >
                  Support Us
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-teal-700 transition-colors bg-slate-50 p-2 rounded-lg"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-2xl py-4 px-4 flex flex-col gap-2 animate-in slide-in-from-top-2 duration-200">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'initiatives', label: 'Our Initiatives' },
              { id: 'volunteer', label: 'Get Involved' },
              { id: 'csr', label: 'CSR & Partners' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`text-left text-lg font-semibold py-3 px-4 rounded-xl transition-colors ${
                  activePage === link.id ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 mt-2 border-t border-slate-100">
              <button 
                onClick={() => navigateTo('donate')}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 px-6 py-3.5 rounded-xl font-bold w-full text-center shadow-lg shadow-amber-500/25"
              >
                Support Our Work
              </button>
            </div>
          </div>
        )}
      </div>

      <main>
        {activePage === 'home' && <HomePage navigateTo={navigateTo} />}
        {activePage === 'about' && <AboutPage navigateTo={navigateTo} />}
        {activePage === 'initiatives' && <InitiativesPage navigateTo={navigateTo} />}
        {activePage === 'volunteer' && <VolunteerPage />}
        {activePage === 'csr' && <CSRPage />}
        {activePage === 'donate' && <DonatePage />}
      </main>

      <Footer navigateTo={navigateTo} />

      {/* Floating Action Button (FAB) for Donation */}
      {activePage !== 'donate' && (
        <button 
          onClick={() => navigateTo('donate')}
          className="fixed bottom-8 right-8 z-50 bg-amber-500 text-slate-900 px-6 py-4 rounded-full font-bold shadow-[0_10px_25px_rgba(245,158,11,0.4)] hover:shadow-[0_15px_35px_rgba(245,158,11,0.6)] hover:-translate-y-1 transition-all flex items-center gap-2 group animate-in slide-in-from-bottom-8 fade-in duration-700"
        >
          <Heart className="w-5 h-5 fill-slate-900 group-hover:scale-110 transition-transform" />
          Donate Now
        </button>
      )}
    </div>
  );
}

// --- PAGE COMPONENTS ---

function HomePage({ navigateTo }) {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden min-h-[90vh] flex items-center">
        {/* Aesthetic Background Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-50/60 rounded-full blur-[100px] opacity-70 -translate-y-1/2 translate-x-1/3 z-0"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-50/60 rounded-full blur-[80px] opacity-70 translate-y-1/3 -translate-x-1/4 z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Hero Copy */}
            <div className="max-w-2xl relative">
              <div className="absolute -left-8 -top-8 w-16 h-16 border-t-4 border-l-4 border-teal-100 rounded-tl-2xl opacity-50 hidden md:block"></div>
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-teal-700 font-semibold text-sm mb-8 shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-teal-50">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
                </span>
                <span>Active in Thane, Maharashtra</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-slate-900 leading-[1.05] mb-6 tracking-tight">
                Restoring <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 to-teal-500">Dignity.</span> <br/>
                Empowering Lives.
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed font-light">
                In partnership with the Thane Municipal Corporation, we manage the Beghar Niwara Kendra—providing shelter, counseling, and vocational training to the marginalized.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => navigateTo('csr')}
                  className="bg-teal-700 hover:bg-teal-800 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-[0_8px_25px_rgba(15,118,110,0.3)] hover:shadow-[0_12px_30px_rgba(15,118,110,0.4)] hover:-translate-y-1 flex items-center justify-center gap-2 group"
                >
                  Partner With Us <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => navigateTo('initiatives')}
                  className="bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:border-teal-200 hover:text-teal-700 flex items-center justify-center"
                >
                  See Our Impact
                </button>
              </div>

              {/* Trust indicators under hero (The Avatar Stack) */}
              <div className="mt-12 flex items-center gap-4 text-sm font-medium text-slate-500">
                <div className="flex -space-x-3">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="User" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="User" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="User" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold">+1k</div>
                </div>
                <span>Lives impacted this year</span>
              </div>
            </div>

            {/* Hero Images Composition */}
            <div className="relative h-[600px] hidden lg:block perspective-1000">
              {/* Main Image */}
              <img 
                src="https://images.unsplash.com/photo-1593113514676-5fa3371f6d33?q=80&w=1000&auto=format&fit=crop" 
                alt="Women learning vocational skills" 
                className="absolute top-4 right-0 w-[85%] h-[450px] object-cover rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-10 border-8 border-white hover:scale-[1.02] transition-transform duration-700"
              />
              {/* Secondary Image Overlapping */}
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop" 
                alt="Community support" 
                className="absolute bottom-12 left-0 w-[65%] h-[300px] object-cover rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] z-20 border-8 border-white hover:scale-[1.02] transition-transform duration-700"
              />
              {/* Experience Badge */}
              <div className="absolute bottom-24 right-8 z-30 bg-white p-5 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.1)] border border-slate-50 flex items-center gap-4 hover:-translate-y-2 transition-transform duration-500">
                <div className="bg-gradient-to-br from-amber-100 to-amber-200 text-amber-700 p-3.5 rounded-xl">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 leading-none">TMC</div>
                  <div className="text-sm text-slate-500 font-semibold mt-1">Official Partner</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Compliance & Transparency Bar (Crucial for Indian NGOs) */}
      <div className="bg-slate-900 border-y border-slate-800 py-4 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-xs font-bold tracking-widest uppercase text-slate-400">
            <span className="flex items-center gap-2"><FileCheck className="w-4 h-4 text-teal-500"/> 80G Tax Exempted</span>
            <span className="flex items-center gap-2"><FileCheck className="w-4 h-4 text-teal-500"/> 12A Registered</span>
            <span className="flex items-center gap-2"><FileCheck className="w-4 h-4 text-teal-500"/> CSR-1 Approved</span>
            <span className="flex items-center gap-2"><FileCheck className="w-4 h-4 text-teal-500"/> NITI AAYOG DARPAN ID</span>
          </div>
        </div>
      </div>

      {/* 3 Clear Ways to Help */}
      <section className="py-20 bg-slate-50 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mb-6 text-teal-600">
                <RefreshCw className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Give Monthly</h3>
              <p className="text-slate-600 font-light mb-6 text-sm">Become a sustaining pillar. Just ₹1000/month covers daily meals for a shelter resident.</p>
              <button onClick={() => navigateTo('donate')} className="text-teal-700 font-bold flex items-center gap-2 hover:text-teal-800 transition-colors">Start Monthly Gift <ArrowRight className="w-4 h-4" /></button>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 text-amber-600">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">CSR Partnerships</h3>
              <p className="text-slate-600 font-light mb-6 text-sm">Align your corporate giving with highly compliant, government-backed local initiatives.</p>
              <button onClick={() => navigateTo('csr')} className="text-amber-600 font-bold flex items-center gap-2 hover:text-amber-700 transition-colors">Partner With Us <ArrowRight className="w-4 h-4" /></button>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 transform hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mb-6 text-teal-600">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Volunteer Time</h3>
              <p className="text-slate-600 font-light mb-6 text-sm">Join our weekend food distribution drives or teach basic skills at our vocational centers.</p>
              <button onClick={() => navigateTo('volunteer')} className="text-teal-700 font-bold flex items-center gap-2 hover:text-teal-800 transition-colors">Join the Team <ArrowRight className="w-4 h-4" /></button>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Section with Pattern Background */}
      <section className="relative bg-teal-900 text-white py-20 overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StatBlock icon={<HomeIcon />} number="35+" text="Daily Residents Housed" delay="0" />
            <StatBlock icon={<Heart />} number="1,200+" text="Medical Checkups Done" delay="100" />
            <StatBlock icon={<Briefcase />} number="150+" text="Vocational Graduates" delay="200" />
            <StatBlock icon={<Users />} number="24/7" text="Counseling Availability" delay="300" />
          </div>
        </div>
      </section>

      {/* Core Initiatives Section */}
      <section className="py-28 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center justify-center gap-2 mb-4">
              <span className="h-px w-8 bg-amber-500"></span>
              <h2 className="text-sm font-bold text-amber-600 tracking-widest uppercase">Our Core Work</h2>
              <span className="h-px w-8 bg-amber-500"></span>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Driving Change Where It Matters</h3>
            <p className="text-lg text-slate-600">From immediate relief to long-term empowerment, our initiatives are meticulously designed to create sustainable independence.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            <InitiativeCard 
              image="https://images.unsplash.com/photo-1518398046578-8cca57782e17?q=80&w=800&auto=format&fit=crop"
              title="Beghar Niwara Kendra"
              category="Direct Support"
              desc="Managing a safe shelter in collaboration with TMC, providing free food, secure housing, and regular medical checkups for 35+ homeless individuals."
            />
            <InitiativeCard 
              image="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop"
              title="Counseling & Empowerment"
              category="Special Projects"
              desc="Dedicated counseling centers for women and students facing crisis, alongside specialized empowerment programs for the transgender community."
            />
            <InitiativeCard 
              image="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=800&auto=format&fit=crop"
              title="Vocational Training"
              category="Skill Development"
              desc="Equipping individuals with practical skills like mask making and cloth production to ensure financial independence and integration into the workforce."
            />
          </div>
          
          <div className="mt-16 text-center">
            <button 
              onClick={() => navigateTo('initiatives')}
              className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-800 font-bold px-8 py-4 rounded-full hover:border-teal-500 hover:text-teal-700 transition-all shadow-sm hover:shadow-md group"
            >
              Explore Full Programs <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Impact Stories (Testimonials) */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -skew-x-12 translate-x-20 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-3">Impact Stories</h2>
              <h3 className="text-4xl font-serif font-bold text-slate-900">Voices of Transformation</h3>
            </div>
            <button 
              onClick={() => navigateTo('donate')}
              className="text-teal-700 font-bold hover:text-teal-800 flex items-center gap-2 group"
            >
              Help create more stories <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <TestimonialCard 
              quote="Before the shelter, I spent months on the station platform. WWF didn't just give me a bed; the tailoring classes gave me my confidence back. I now earn enough to rent my own small room."
              author="Sunita M."
              role="Vocational Program Graduate"
            />
            <TestimonialCard 
              quote="The transgender empowerment program gave me a community that accepted me. The counseling helped me process my trauma, and today I work as a peer educator within the community."
              author="Ananya R."
              role="Peer Educator"
            />
          </div>
        </div>
      </section>

      {/* Foundation in the News Section */}
      <section className="py-24 bg-slate-50 relative border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100">
              <Newspaper className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Foundation in the News</h3>
            <p className="text-slate-600 font-light">Recent coverage of our joint initiatives with the Thane Municipal Corporation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="text-sm font-bold text-teal-700 mb-3">Thane Plus • Jan 2024</div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors">TMC Commissioner Reviews Beghar Niwara Kendra Winter Prep</h4>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed font-light">Local authorities commended the Women's Welfare Foundation for seamlessly implementing the DAY-NULM winter guidelines, ensuring adequate blankets and medical supplies for the 35+ residents.</p>
              <button className="text-amber-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Read Article <ArrowRight className="w-4 h-4"/></button>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="text-sm font-bold text-teal-700 mb-3">Lokmat Times • Nov 2023</div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors">From Shelter to Self-Reliance: NGO Drives Aadhaar Linkage</h4>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed font-light">In a major administrative push, the foundation successfully secured Aadhaar cards and zero-balance Jan Dhan bank accounts for 100% of the long-term shelter residents.</p>
              <button className="text-amber-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Read Article <ArrowRight className="w-4 h-4"/></button>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="text-sm font-bold text-teal-700 mb-3">Mid-Day • Aug 2023</div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors">Transgender Empowerment Program Sees First Batch Graduate</h4>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed font-light">The specialized vocational unit run by the foundation celebrated its first graduation, with participants trained in commercial cloth production now securing local contracts.</p>
              <button className="text-amber-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Read Article <ArrowRight className="w-4 h-4"/></button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Storytelling Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-teal-950 z-0"></div>
        <img 
          src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop" 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-[0.15] mix-blend-screen z-0"
        />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-amber-500/20 backdrop-blur-sm">
            <Quote className="w-10 h-10 text-amber-400 fill-amber-400/20" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 leading-[1.15]">
            "A shelter is not just a roof. It is the foundation upon which broken lives are rebuilt."
          </h2>
          <p className="text-teal-100 text-xl font-light max-w-2xl mx-auto mb-12">
            Every day at the Beghar Niwara Kendra, individuals transform from surviving to thriving. Your CSR contribution directly funds these transformations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <button 
              onClick={() => navigateTo('csr')}
              className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:-translate-y-1"
            >
              Explore CSR Opportunities
            </button>
            <button 
              onClick={() => navigateTo('donate')}
              className="bg-transparent border-2 border-white/30 text-white hover:bg-white hover:text-teal-900 px-10 py-4 rounded-full font-bold text-lg transition-all"
            >
              Make a Donation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutPage({ navigateTo }) {
  return (
    <div className="animate-in fade-in duration-500 bg-white pb-24 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Our Mission & History</h1>
        <p className="text-xl text-slate-600 font-light leading-relaxed">
          Established to bridge the gap between municipal resources and the most marginalized, Women's Welfare Foundation acts as the implementation arm for critical welfare projects in Thane.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative">
            <div className="absolute inset-0 bg-teal-900 rounded-3xl transform rotate-3 scale-105 opacity-10"></div>
            <img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=800&auto=format&fit=crop" alt="NGO Team" className="rounded-3xl shadow-xl w-full h-[450px] object-cover relative z-10" />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 z-20 max-w-xs">
              <div className="text-3xl font-bold text-teal-700 mb-1">10+ Years</div>
              <div className="text-sm font-semibold text-slate-600">Of on-ground community service in the Thane District.</div>
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full font-bold text-xs uppercase tracking-widest mb-4">
              Our Journey
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">A Trusted Partner of the Thane Municipal Corporation</h2>
            <p className="text-slate-600 mb-6 leading-relaxed font-light text-lg">
              Operating under the framework of the <strong>DAY-NULM (Deendayal Antyodaya Yojana-National Urban Livelihoods Mission)</strong>, managing a facility like the Beghar Niwara Kendra requires immense operational efficiency. We were selected by the TMC to not just run a shelter, but to create a space of total rehabilitation.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed font-light text-lg">
              Beyond providing a roof, we focus on systemic integration. This includes helping homeless individuals secure Aadhaar cards, opening Jan Dhan bank accounts, and providing government-certified vocational training.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <FileCheck className="w-6 h-6 text-teal-600 mb-3" />
                <h4 className="font-bold text-slate-900 mb-1">Legally Compliant</h4>
                <p className="text-xs text-slate-500">80G, 12A, and CSR-1 Certified.</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <Target className="w-6 h-6 text-amber-500 mb-3" />
                <h4 className="font-bold text-slate-900 mb-1">NULM Aligned</h4>
                <p className="text-xs text-slate-500">Operating strictly by national urban shelter guidelines.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Real-world timeline */}
        <div className="mt-32">
          <h3 className="text-3xl font-serif font-bold text-center text-slate-900 mb-16">Key Operational Milestones</h3>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            
            {/* Timeline Item 1 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-teal-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900 text-lg">TMC Partnership Formed</h4>
                  <span className="text-sm font-bold text-teal-600">Phase 1</span>
                </div>
                <p className="text-slate-600 text-sm font-light">Officially signed the MoU with Thane Municipal Corporation to manage the Beghar Niwara Kendra, upgrading the facility to meet NULM 24/7 shelter standards.</p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-amber-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900 text-lg">Vocational Units Launched</h4>
                  <span className="text-sm font-bold text-teal-600">Phase 2</span>
                </div>
                <p className="text-slate-600 text-sm font-light">During the pandemic, residents were trained in mask-making, producing over 50,000 masks. This evolved into a permanent cloth-production training center for women and transgender individuals.</p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-teal-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Users className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900 text-lg">Identity & Financial Inclusion</h4>
                  <span className="text-sm font-bold text-teal-600">Present</span>
                </div>
                <p className="text-slate-600 text-sm font-light">Initiated a massive drive to recover lost documentation, successfully linking 90% of our eligible residents to Aadhaar, Pan Cards, and national banking systems.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

function InitiativesPage({ navigateTo }) {
  return (
    <div className="animate-in fade-in duration-500 bg-white pb-24">
      {/* Page Header */}
      <div className="bg-teal-900 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1200&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">Our Initiatives</h1>
          <p className="text-xl text-teal-100 max-w-2xl mx-auto font-light">
            A detailed look at the programs we run to support the homeless and marginalized communities in Thane.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        
        {/* Direct Support */}
        <div className="flex flex-col md:flex-row gap-16 items-center mb-24 group">
          <div className="w-full md:w-1/2 overflow-hidden rounded-3xl shadow-2xl relative">
            <div className="absolute inset-0 bg-teal-900/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
            <img 
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=800&auto=format&fit=crop" 
              alt="Food distribution" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-full md:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-700 rounded-full font-bold text-xs uppercase tracking-widest mb-6">
              <HomeIcon className="w-4 h-4" /> Core Pillar
            </div>
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">Direct Support <br/><span className="text-teal-700 text-3xl">(Beghar Niwara Kendra)</span></h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
              In close association with the Thane Municipal Corporation (TMC), we operate the Beghar Niwara Kendra. This shelter is a safe haven for approximately 35 homeless residents at any given time.
            </p>
            <ul className="space-y-4">
              <ListItem text="Three nutritious meals provided daily completely free of cost." />
              <ListItem text="Clean, secure, and dignified sleeping arrangements." />
              <ListItem text="Routine medical checkups and emergency healthcare support." />
            </ul>
          </div>
        </div>

        {/* Special Projects */}
        <div className="flex flex-col md:flex-row-reverse gap-16 items-center mb-24 group">
          <div className="w-full md:w-1/2 overflow-hidden rounded-3xl shadow-2xl relative">
             <div className="absolute inset-0 bg-amber-900/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
            <img 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop" 
              alt="Counseling session" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-full md:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full font-bold text-xs uppercase tracking-widest mb-6">
              <Users className="w-4 h-4" /> Empowerment
            </div>
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">Special Projects & Counseling</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
              We believe mental health and community empowerment are just as critical as physical shelter. Our special projects focus on the most vulnerable demographics.
            </p>
            <ul className="space-y-4">
              <ListItem text="Dedicated counseling centers for women facing domestic challenges." />
              <ListItem text="Academic and psychological counseling for students." />
              <ListItem text="Transgender empowerment programs aimed at social integration." />
            </ul>
          </div>
        </div>

        {/* Vocational Training */}
        <div className="flex flex-col md:flex-row gap-16 items-center group">
          <div className="w-full md:w-1/2 overflow-hidden rounded-3xl shadow-2xl relative">
             <div className="absolute inset-0 bg-teal-900/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
            <img 
              src="https://images.unsplash.com/photo-1605374358826-61b4742a1ab5?q=80&w=800&auto=format&fit=crop" 
              alt="Sewing and cloth production" 
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-full md:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-700 rounded-full font-bold text-xs uppercase tracking-widest mb-6">
              <Briefcase className="w-4 h-4" /> Livelihood
            </div>
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">Vocational Training Programs</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-light">
              To break the cycle of poverty, we equip our beneficiaries with marketable skills. Our training programs are designed to provide immediate earning opportunities.
            </p>
            <ul className="space-y-4">
              <ListItem text="Professional cloth production and tailoring units." />
              <ListItem text="Mask making and essential hygiene product manufacturing." />
              <ListItem text="Financial literacy and basic business management training." />
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

function VolunteerPage() {
  return (
    <div className="animate-in fade-in duration-500 bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-teal-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Get Involved</h1>
          <p className="text-lg text-slate-600 font-light">
            Real change happens when the community steps in. Join our network of over 200+ volunteers making a difference on the ground in Thane.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Current Volunteer Needs</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-amber-50 p-3 rounded-xl h-fit"><BookOpen className="w-6 h-6 text-amber-600"/></div>
                <div>
                  <h4 className="font-bold text-slate-900">Weekend Skill Tutors</h4>
                  <p className="text-sm text-slate-600 mt-1">Teach basic English, math, or computer skills to residents and students at our centers.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-teal-50 p-3 rounded-xl h-fit"><Heart className="w-6 h-6 text-teal-600"/></div>
                <div>
                  <h4 className="font-bold text-slate-900">Food Distribution Drive</h4>
                  <p className="text-sm text-slate-600 mt-1">Help prepare and serve meals at the Beghar Niwara Kendra during weekends and festivals.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-red-50 p-3 rounded-xl h-fit"><Users className="w-6 h-6 text-red-600"/></div>
                <div>
                  <h4 className="font-bold text-slate-900">Counseling Assistants</h4>
                  <p className="text-sm text-slate-600 mt-1">(Psychology students preferred) Assist our senior counselors during empowerment sessions.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Volunteer Sign-up Form</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500" />
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 bg-white">
                <option>Interested Role...</option>
                <option>Weekend Skill Tutor</option>
                <option>Food Distribution</option>
                <option>Counseling Assistant</option>
                <option>General Volunteering</option>
              </select>
              <button className="w-full bg-teal-700 text-white font-bold py-4 rounded-xl hover:bg-teal-800 transition-colors shadow-md">
                Register as Volunteer
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function CSRPage() {
  return (
    <div className="animate-in fade-in duration-500 bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/50 to-slate-900 z-0"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-20 h-20 bg-white/10 rounded-2xl backdrop-blur-md flex items-center justify-center mx-auto mb-8 border border-white/20">
            <Globe className="w-10 h-10 text-amber-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Partner for Purpose</h1>
          <p className="text-xl text-slate-300 mb-10 font-light max-w-2xl mx-auto">
            Fulfill your Corporate Social Responsibility (CSR) goals with measurable, transparent, on-ground impact in Thane.
          </p>
          <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-4 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:-translate-y-1">
            Download CSR Deck (PDF)
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        
        {/* Trust/Badges Section */}
        <div className="mb-24">
          <p className="text-center text-sm font-bold text-slate-400 tracking-widest uppercase mb-8">Trusted By & In Collaboration With</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0">
             {/* Simulated Logos */}
             <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><ShieldCheck className="w-8 h-8 text-teal-600"/> TMC</div>
             <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><Target className="w-8 h-8 text-blue-600"/> UN SDGs</div>
             <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><Briefcase className="w-8 h-8 text-amber-600"/> Local Chambers</div>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Why Partner With Us?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">We provide transparent reporting, direct community access, and strategic alignment with UN Sustainable Development Goals.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {/* Feature Cards with hover effects */}
          <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mb-8 text-teal-600 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Measurable Impact</h3>
            <p className="text-slate-600 leading-relaxed font-light">Receive detailed quarterly reports on how your funds are being utilized, including beneficiary case studies and statistical outcomes.</p>
          </div>
          
          <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-8 text-amber-600 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Govt. Alignment</h3>
            <p className="text-slate-600 leading-relaxed font-light">Our close working relationship with the Thane Municipal Corporation ensures projects are legally compliant, scalable, and secure.</p>
          </div>

          <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
            <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mb-8 text-teal-600 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Employee Engagement</h3>
            <p className="text-slate-600 leading-relaxed font-light">We offer highly rewarding volunteering opportunities for your employees at the shelter, boosting morale and team building.</p>
          </div>
        </div>

        {/* Contact Form for Partners */}
        <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
          <div className="bg-teal-800 p-12 text-center md:text-left md:w-2/5 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-teal-700 rounded-full blur-2xl opacity-50"></div>
            <h3 className="text-3xl font-serif font-bold text-white mb-4 relative z-10">Initiate a Conversation</h3>
            <p className="text-teal-100/80 mb-8 relative z-10 font-light">Leave your details and our dedicated partnership team will reach out within 24 hours to discuss synergies.</p>
            <div className="space-y-4 relative z-10 hidden md:block">
              <div className="flex items-center gap-3 text-teal-50"><Mail className="w-5 h-5"/> csr@wwf-thane.org</div>
              <div className="flex items-center gap-3 text-teal-50"><Phone className="w-5 h-5"/> +91 98765 43210</div>
            </div>
          </div>
          <form className="p-10 md:p-12 space-y-6 md:w-3/5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Company Name</label>
                <input type="text" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 focus:bg-white outline-none transition-all" placeholder="Acme Corp" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Contact Person</label>
                <input type="text" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 focus:bg-white outline-none transition-all" placeholder="Jane Doe" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Corporate Email</label>
              <input type="email" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 focus:bg-white outline-none transition-all" placeholder="jane@company.com" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Area of Interest</label>
              <div className="relative">
                <select className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 focus:bg-white outline-none transition-all appearance-none">
                  <option>Shelter & Food (Beghar Niwara Kendra)</option>
                  <option>Women & Transgender Empowerment</option>
                  <option>Vocational Training Setup</option>
                  <option>General Fund Allocation</option>
                </select>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none rotate-90" />
              </div>
            </div>
            <button type="submit" className="w-full bg-slate-900 hover:bg-teal-700 text-white font-bold py-4 rounded-xl transition-colors shadow-lg hover:shadow-teal-700/30 mt-4">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function DonatePage() {
  const [donationType, setDonationType] = useState('monetary');
  const [frequency, setFrequency] = useState('monthly');

  return (
    <div className="animate-in fade-in duration-500 min-h-[85vh] bg-slate-50 py-20 px-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-amber-100 rounded-full blur-[80px] opacity-60"></div>
      
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-12 relative z-10 items-start">
        
        {/* Left Side: Campaign / Urgency */}
        <div className="w-full lg:w-[45%] pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-full font-bold text-xs uppercase tracking-widest mb-6">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div> Urgent Need
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">Help Us Provide Winter Blankets</h1>
          <p className="text-lg text-slate-600 mb-8 font-light">
            With temperatures dropping, we urgently need funds to provide high-quality thermal blankets for our 35+ residents at Beghar Niwara Kendra and those still on the streets.
          </p>
          
          {/* Progress Bar */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
            <div className="flex justify-between items-end mb-3">
              <div>
                <div className="text-sm text-slate-500 font-semibold mb-1">Raised so far</div>
                <div className="text-2xl font-bold text-teal-700">₹45,000</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-500 font-semibold mb-1">Goal</div>
                <div className="text-lg font-bold text-slate-900">₹70,000</div>
              </div>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
              <div className="bg-gradient-to-r from-teal-500 to-teal-400 h-3 rounded-full relative" style={{width: '64%'}}>
                 <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
              </div>
            </div>
            <div className="mt-3 text-sm font-semibold text-slate-500 text-center">64% Funded • 12 Days Left</div>
          </div>
        </div>

        {/* Right Side: Donation Form Widget */}
        <div className="w-full lg:w-[55%] bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl border border-slate-100 transform hover:-translate-y-1 transition-transform duration-500">
          
          {/* Donation Type Toggle */}
          <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
            <button 
              onClick={() => setDonationType('monetary')}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${donationType === 'monetary' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Donate Money
            </button>
            <button 
              onClick={() => setDonationType('inkind')}
              className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${donationType === 'inkind' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Donate Supplies
            </button>
          </div>

          {donationType === 'monetary' ? (
            <div className="animate-in slide-in-from-right-4 duration-300">
              
              {/* Monthly vs One Time Toggle */}
              <div className="flex justify-center gap-4 mb-8 border-b border-slate-100 pb-6">
                <button 
                  onClick={() => setFrequency('monthly')}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all ${frequency === 'monthly' ? 'bg-teal-700 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                >
                  <RefreshCw className={`w-4 h-4 ${frequency === 'monthly' ? 'animate-spin-slow' : ''}`} /> Give Monthly
                </button>
                <button 
                  onClick={() => setFrequency('one-time')}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all ${frequency === 'one-time' ? 'bg-teal-700 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                >
                  Give Once
                </button>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">Select Amount (INR)</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="py-4 border-2 border-slate-100 rounded-xl font-bold text-slate-600 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50 transition-all flex flex-col items-center justify-center gap-1 group">
                    <span className="text-xl">₹{frequency === 'monthly' ? '500' : '1,000'}</span>
                    <span className="text-xs font-normal text-slate-400 group-hover:text-teal-600">{frequency === 'monthly' ? "Sponsor a child's edu" : 'Feeds 5 people'}</span>
                  </button>
                  <button className="py-4 border-2 border-amber-500 bg-amber-50 rounded-xl font-bold text-amber-700 transition-all flex flex-col items-center justify-center gap-1 relative overflow-hidden shadow-sm">
                    <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-bl-lg font-bold uppercase tracking-wider">High Impact</div>
                    <span className="text-xl">₹{frequency === 'monthly' ? '1,000' : '2,500'}</span>
                    <span className="text-xs font-normal text-amber-600">{frequency === 'monthly' ? 'Sponsor a resident' : 'Winter Kit'}</span>
                  </button>
                  <button className="py-4 border-2 border-slate-100 rounded-xl font-bold text-slate-600 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50 transition-all flex flex-col items-center justify-center gap-1 group">
                    <span className="text-xl">₹{frequency === 'monthly' ? '2,500' : '5,000'}</span>
                    <span className="text-xs font-normal text-slate-400 group-hover:text-teal-600">Medical Supplies</span>
                  </button>
                  <button className="py-4 border-2 border-slate-100 rounded-xl font-bold text-slate-600 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50 transition-all flex flex-col items-center justify-center">
                    <span className="text-lg">Custom Amount</span>
                  </button>
                </div>
                
                <button className="w-full py-4 mt-6 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-xl font-bold transition-all shadow-[0_8px_20px_rgba(245,158,11,0.25)] flex justify-center items-center gap-2 text-lg">
                  <Heart className="w-5 h-5 fill-slate-900" /> Donate {frequency === 'monthly' ? 'Monthly' : 'Now'}
                </button>
                
                <div className="flex items-center justify-center gap-4 text-xs text-slate-400 mt-6 pt-4 border-t border-slate-100">
                  <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5"/> Secure Payment</span>
                  <span className="flex items-center gap-1"><FileCheck className="w-3.5 h-3.5"/> 80G Tax Exempt</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-in slide-in-from-left-4 duration-300">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mb-6">
                <Gift className="w-8 h-8 text-teal-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Donate Essential Supplies</h2>
              <p className="text-sm text-slate-500 mb-8">Drop off materials at the Beghar Niwara Kendra or arrange a pickup within Thane municipal limits.</p>
              
              <div className="space-y-4 mb-8">
                <div className="p-4 border border-slate-100 rounded-xl bg-slate-50 flex gap-4 items-center">
                  <div className="bg-white p-2 rounded-lg shadow-sm"><Briefcase className="w-6 h-6 text-amber-500"/></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Dry Ration Kits</h4>
                    <p className="text-xs text-slate-500">Rice, Dal, Oil, Atta, Biscuits</p>
                  </div>
                </div>
                <div className="p-4 border border-slate-100 rounded-xl bg-slate-50 flex gap-4 items-center">
                  <div className="bg-white p-2 rounded-lg shadow-sm"><Heart className="w-6 h-6 text-red-500"/></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Medical & Hygiene</h4>
                    <p className="text-xs text-slate-500">First-aid, Sanitary pads, Adult diapers</p>
                  </div>
                </div>
              </div>

              <button className="w-full py-4 border-2 border-teal-700 text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-all flex justify-center items-center gap-2">
                <Calendar className="w-5 h-5" /> Schedule a Drop-off
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}


// --- REUSABLE SMALL COMPONENTS ---

function StatBlock({ icon, number, text, delay }) {
  return (
    <div 
      className="flex flex-col items-center justify-center p-6 text-center group cursor-default rounded-2xl hover:bg-white/5 transition-colors duration-300"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 rounded-2xl bg-teal-800/50 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-teal-900 transition-all duration-300 shadow-inner">
        {React.cloneElement(icon, { className: "w-8 h-8" })}
      </div>
      <div className="text-4xl sm:text-5xl font-bold text-white mb-2 tracking-tight">{number}</div>
      <div className="text-sm md:text-base text-teal-200 font-medium">{text}</div>
    </div>
  );
}

function InitiativeCard({ image, title, category, desc }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 group flex flex-col h-full">
      <div className="h-56 overflow-hidden relative">
        <div className="absolute inset-0 bg-teal-900/10 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-teal-800 shadow-lg z-20 flex items-center gap-1.5 uppercase tracking-wider">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div> {category}
        </div>
      </div>
      <div className="p-8 flex-grow flex flex-col">
        <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors">{title}</h4>
        <p className="text-slate-600 text-base leading-relaxed mb-8 flex-grow font-light">{desc}</p>
        <button className="text-slate-900 font-bold text-sm flex items-center gap-2 group-hover:text-amber-500 transition-colors mt-auto w-fit">
          Read Full Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}

function TestimonialCard({ quote, author, role }) {
  return (
    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative hover:shadow-xl hover:bg-white transition-all duration-500 group">
      <Quote className="w-12 h-12 text-teal-100 absolute top-6 right-6 group-hover:text-amber-100 transition-colors" />
      <div className="flex gap-1 mb-6">
        {[1,2,3,4,5].map(i => <Heart key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
      </div>
      <p className="text-lg text-slate-700 mb-8 italic relative z-10 leading-relaxed font-light">"{quote}"</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-teal-700 rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg">
          {author.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-slate-900">{author}</div>
          <div className="text-sm text-slate-500 font-medium">{role}</div>
        </div>
      </div>
    </div>
  );
}

function ListItem({ text }) {
  return (
    <li className="flex items-start gap-4">
      <div className="mt-1 bg-teal-50 p-1 rounded-full border border-teal-100 flex-shrink-0">
        <CheckCircle className="w-4 h-4 text-teal-600" />
      </div>
      <span className="text-slate-700 leading-relaxed">{text}</span>
    </li>
  );
}


// --- FOOTER COMPONENT ---

function Footer({ navigateTo }) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative large logo backgroud */}
      <Heart className="absolute -right-20 -bottom-20 w-96 h-96 text-white/[0.02] -rotate-12 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          
          <div className="col-span-1 md:col-span-4">
            <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={() => navigateTo('home')}>
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="text-white w-5 h-5 fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl text-white leading-tight">WWF Thane</span>
                <span className="text-[10px] text-teal-400 uppercase tracking-widest font-bold">Foundation</span>
              </div>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed font-light">
              Working alongside the Thane Municipal Corporation to provide shelter, dignity, and empowerment to marginalized communities.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'LinkedIn', 'Insta'].map(social => (
                <div key={social} className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-teal-600 hover:border-teal-600 hover:text-white transition-all cursor-pointer text-xs">
                  {social.charAt(0)}
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 md:col-start-6">
            <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><button onClick={() => navigateTo('home')} className="text-slate-400 hover:text-amber-400 hover:translate-x-1 transition-all">Home Page</button></li>
              <li><button onClick={() => navigateTo('about')} className="text-slate-400 hover:text-amber-400 hover:translate-x-1 transition-all">About Us</button></li>
              <li><button onClick={() => navigateTo('initiatives')} className="text-slate-400 hover:text-amber-400 hover:translate-x-1 transition-all">Our Impact</button></li>
              <li><button onClick={() => navigateTo('volunteer')} className="text-slate-400 hover:text-amber-400 hover:translate-x-1 transition-all">Get Involved</button></li>
              <li><button onClick={() => navigateTo('csr')} className="text-slate-400 hover:text-amber-400 hover:translate-x-1 transition-all">CSR Partnerships</button></li>
              <li><button onClick={() => navigateTo('donate')} className="text-slate-400 hover:text-amber-400 hover:translate-x-1 transition-all">Donate Now</button></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Contact Us</h4>
            <ul className="space-y-5 text-sm text-slate-400">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-slate-900 rounded-lg shrink-0 border border-slate-800"><MapPin className="w-4 h-4 text-teal-500" /></div>
                <span className="leading-relaxed">Beghar Niwara Kendra,<br/>Thane Municipal Corporation limits,<br/>Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-slate-900 rounded-lg shrink-0 border border-slate-800"><Phone className="w-4 h-4 text-teal-500" /></div>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-slate-900 rounded-lg shrink-0 border border-slate-800"><Mail className="w-4 h-4 text-teal-500" /></div>
                <span>contact@wwf-thane.org</span>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4 font-light">Monthly updates on our ground impact.</p>
            <div className="flex bg-slate-900 rounded-xl p-1 border border-slate-800 focus-within:border-teal-500 transition-colors">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent px-4 py-2 w-full focus:outline-none text-sm text-white"
              />
              <button className="bg-teal-600 hover:bg-teal-500 px-4 py-2 rounded-lg transition-colors shadow-md">
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800/60 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} Women's Welfare Foundation. Non-profit internship UI assignment.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">80G Certificate</a>
            <a href="#" className="hover:text-white transition-colors">Annual Reports</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}