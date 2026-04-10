'use client';

// ============================================================================
// Armada Network Homepage — LIVE WORKING COPY (currently at v3)
// Author: Claude (Sonnet 4.6) pass, with direct textual edits by Dale Armstrong
// Promoted from v3 snapshot: 2026-04-10
// Status: Live working file. Frozen snapshots live at armada-homepage.vN-*.jsx
// Next-edit rule: before editing, freeze current state as a new vN snapshot.
//
// v3 carries forward from v2:
//   - Hero subtitle: "Ministering Life in the Middle of a War"
//   - Hero body: "no war will send me home" / "holding their ground when
//     others have left" / "stand with us"
//   - Hero Psalm 91:1 (secret place of the Most High)
//   - Weekly Field Report hook no longer hardcodes "1,000+" believers
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  Menu, X, ChevronRight, Play, Radio, Newspaper, Shield,
  Globe, Mail, FileText, CheckCircle, Download, ArrowRight, Lock, Sun,
  Users, Leaf, Truck, Heart, Loader2, Headphones
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-gray-900 font-sans selection:bg-[#FBC02D] selection:text-[#0A2240]">
      {/* STICKY NAVIGATION */}
      <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-[#0A2240] border-[#FBC02D]/20 py-2 shadow-lg' : 'bg-[#0A2240] border-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer" onClick={() => scrollTo('frontline')}>
              <div className="h-14 w-14 mr-3 rounded-full border-2 border-[#FBC02D] shadow-lg overflow-hidden flex-shrink-0 bg-white relative">
                <img
                  src="https://storage.ghost.io/c/dc/30/dc302f24-f4f2-443b-8dfa-ae7b44e09077/content/images/2026/04/grok-image-a9d221aa-5625-4d36-827b-cd7523f82d25-1.png"
                  alt="Armada Logo"
                  className="absolute inset-0 w-full h-full object-cover scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl text-[#F4F4F0] leading-none uppercase tracking-wider">Armada</span>
                <span className="text-xs text-[#F4F4F0]/70 uppercase tracking-widest font-semibold">Network</span>
              </div>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <button onClick={() => scrollTo('briefing-room')} className="text-sm font-semibold text-[#F4F4F0] hover:text-[#FBC02D] transition-colors uppercase tracking-wide">Intelligence</button>
              <button onClick={() => scrollTo('missions')} className="text-sm font-semibold text-[#F4F4F0] hover:text-[#FBC02D] transition-colors uppercase tracking-wide">Missions</button>
              <button onClick={() => scrollTo('daily-light')} className="text-sm font-semibold text-[#FBC02D] hover:text-white transition-colors uppercase tracking-wide flex items-center"><Sun className="w-4 h-4 mr-1" /> DailyLight</button>
              <button onClick={() => scrollTo('sermons')} className="text-sm font-semibold text-[#F4F4F0] hover:text-[#FBC02D] transition-colors uppercase tracking-wide">Sermons</button>
              <button onClick={() => scrollTo('war-room')} className="text-sm font-semibold text-[#F4F4F0] hover:text-[#FBC02D] transition-colors uppercase tracking-wide">Broadcasts</button>
              <div className="flex items-center space-x-4 border-l border-white/20 pl-6">
                <a href="/members/" className="text-sm font-semibold text-[#FBC02D] hover:text-white transition-colors uppercase tracking-wide flex items-center">
                  <Users className="w-4 h-4 mr-1" /> Member Hub
                </a>
                <button onClick={() => scrollTo('partnership')} className="bg-[#D32F2F] hover:bg-[#b72828] text-white px-5 py-2 text-sm font-bold uppercase tracking-wide transition-all hover:shadow-lg flex items-center">
                  Stand With Me <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-[#F4F4F0]">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A2240] border-t border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button onClick={() => scrollTo('briefing-room')} className="block w-full text-left px-3 py-2 text-base font-medium text-[#F4F4F0] hover:bg-gray-800">Intelligence</button>
              <button onClick={() => scrollTo('missions')} className="block w-full text-left px-3 py-2 text-base font-medium text-[#F4F4F0] hover:bg-gray-800">Missions</button>
              <button onClick={() => scrollTo('daily-light')} className="block w-full text-left px-3 py-2 text-base font-medium text-[#FBC02D] hover:bg-gray-800 flex items-center"><Sun className="w-4 h-4 mr-2" /> DailyLight</button>
              <button onClick={() => scrollTo('sermons')} className="block w-full text-left px-3 py-2 text-base font-medium text-[#F4F4F0] hover:bg-gray-800">Sermons</button>
              <button onClick={() => scrollTo('war-room')} className="block w-full text-left px-3 py-2 text-base font-medium text-[#F4F4F0] hover:bg-gray-800">Broadcasts</button>
              <a href="/members/" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left px-3 py-2 text-base font-medium text-[#FBC02D] hover:bg-gray-800 flex items-center"><Users className="w-4 h-4 mr-2" /> Member Hub</a>
              <button onClick={() => scrollTo('partnership')} className="block w-full text-left px-3 py-2 text-base font-bold text-[#D32F2F] hover:bg-gray-800">STAND WITH ME</button>
            </div>
          </div>
        )}
      </nav>
      {/* ZONE 1: THE FRONTLINE (Hero) */}
      <section id="frontline" className="pt-24 lg:pt-32 pb-16 bg-[#0A2240] text-[#F4F4F0] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col space-y-6">
              <div className="inline-flex items-center space-x-2">
                <span className="bg-[#D32F2F] px-2 py-1 text-xs font-bold uppercase tracking-wider">Direct Dispatch</span>
                <span className="text-[#FBC02D] text-sm font-semibold tracking-wider">DALE ARMSTRONG, DIRECTOR</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
                Thirty-Three Years in Ukraine. <br />
                <span className="text-[#FBC02D]">Ministering Life in the Middle of a War.</span>
              </h1>
              <p className="text-lg text-[#F4F4F0]/85 border-l-4 border-[#D32F2F] pl-4 font-medium leading-relaxed">
                I came to Ukraine in 1993 with the Word of God and a calling. The Lord sent me to preach faith, healing, and the resurrection life of Jesus to a people He loves. The war did not bring me here, and no war will send me home. I am standing with Ukrainian pastors who are feeding the flock, raising the dead in spirit, and holding their ground when others have left. If the Spirit of God is stirring you to stand with us, I will show you a way that bears fruit for the Kingdom.
              </p>
              <p className="text-sm text-[#FBC02D] font-serif italic pl-4">
                "He that dwelleth in the secret place of the Most High shall abide under the shadow of the Almighty." — Psalm 91:1
              </p>
              <div className="bg-white/5 border border-white/10 p-6 rounded-sm backdrop-blur-sm mt-4">
                <h3 className="font-bold mb-2 uppercase tracking-wide flex items-center"><Mail className="w-4 h-4 mr-2 text-[#FBC02D]" /> Get My Weekly Field Report</h3>
                <p className="text-sm text-[#F4F4F0]/70 mb-4">Join the believers receiving unfiltered testimony from the ground.</p>
                <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-grow bg-[#F4F4F0] text-gray-900 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#FBC02D] rounded-sm"
                  />
                  <a href="#/portal/signup" className="bg-[#D32F2F] hover:bg-[#b72828] text-white font-bold py-3 px-6 uppercase tracking-wider transition-colors whitespace-nowrap rounded-sm text-center">
                    Read the Truth
                  </a>
                </form>
              </div>
            </div>
            <div className="relative h-[500px] lg:h-[600px] w-full rounded-sm overflow-hidden border border-white/10 shadow-2xl group">
              <div className="absolute inset-0 bg-[#0A2240]/40 group-hover:bg-[#0A2240]/20 transition-all duration-700 z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop"
                alt="Director in the field"
                className="absolute inset-0 w-full h-full object-cover object-center transform scale-105 group-hover:scale-100 transition-transform duration-1000 grayscale opacity-80"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0A2240] to-transparent z-20">
                <p className="text-[#FBC02D] font-bold tracking-wider text-sm mb-1 uppercase">Boots on the Ground</p>
                <p className="text-xl font-serif text-white">"We are building for the next decade by faith."</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ZONE 2: THE BRIEFING ROOM (Bento Grid) */}
      <section id="briefing-room" className="pt-20 pb-10 bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b-2 border-gray-200 pb-4">
            <div>
              <h2 className="text-3xl font-serif font-bold text-[#0A2240]">Field Reports & Intelligence</h2>
              <p className="text-gray-600 mt-2 font-medium uppercase tracking-widest text-sm">Declassified From The Frontlines</p>
            </div>
            <button className="hidden md:flex items-center text-[#D32F2F] font-bold hover:text-[#0A2240] transition-colors">
              View All Dispatches <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6">
            <div className="md:col-span-2 md:row-span-2 relative bg-[#0A2240] text-white p-8 group cursor-pointer overflow-hidden border-t-4 border-[#FBC02D] shadow-md hover:shadow-xl transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <FileText className="w-48 h-48" />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="inline-block bg-[#D32F2F] px-3 py-1 text-xs font-bold uppercase tracking-wider mb-6">Exclusive Download</span>
                  <h3 className="text-3xl font-serif font-bold mb-4">The 2026 Armada Analytical Report</h3>
                  <p className="text-lg text-gray-300 mb-6 max-w-xl">
                    In 2025, Russia sent over 60,000 aerial bombs, 2,400 missiles, and more than 100,000 drones against Ukraine. See the ground truth and the pastoral network standing in faith against it.
                  </p>
                </div>
                <div>
                  <button className="bg-white text-[#0A2240] px-6 py-3 font-bold uppercase tracking-wide flex items-center hover:bg-[#FBC02D] transition-colors">
                    Download Report <Download className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 border border-gray-200 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer group flex flex-col">
              <span className="text-xs font-bold text-[#D32F2F] uppercase tracking-wider mb-2">Humanitarian Relief</span>
              <h4 className="text-xl font-serif font-bold text-[#0A2240] mb-3 group-hover:text-[#D32F2F] transition-colors">Interview: Pastor Oleg Bodnar</h4>
              <p className="text-gray-600 text-sm mb-4 flex-grow">From the first days of the invasion, he and his church have carried aid to the vulnerable in the name of the Lord.</p>
              <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider flex items-center">
                <Newspaper className="w-3 h-3 mr-1" /> 6 Min Read
              </div>
            </div>
            <div className="bg-white p-6 border border-gray-200 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer group flex flex-col">
              <span className="text-xs font-bold text-[#FBC02D] uppercase tracking-wider mb-2 text-[#b0810d]">Rebuilding Lives</span>
              <h4 className="text-xl font-serif font-bold text-[#0A2240] mb-3 group-hover:text-[#D32F2F] transition-colors">Restoring Subsistence Farming</h4>
              <p className="text-gray-600 text-sm mb-4 flex-grow">Pastor Valentin Vasiliev and his church supplied chickens to villagers in Kherson Oblast, sowing life back into the land.</p>
              <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider flex items-center">
                <Newspaper className="w-3 h-3 mr-1" /> 4 Min Read
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ZONE: DAILYLIGHT */}
      <section id="daily-light" className="py-12 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F4F4F0] border border-gray-200 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-sm relative overflow-hidden">
            <Sun className="absolute -right-10 -bottom-10 w-64 h-64 text-[#FBC02D] opacity-10" />
            <div className="md:w-2/3 relative z-10">
              <div className="flex items-center mb-3">
                <Sun className="w-6 h-6 text-[#FBC02D] mr-3" />
                <span className="text-[#0A2240] font-bold uppercase tracking-widest text-sm">The Spiritual Frontline</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0A2240] mb-4">Start your day with the Father.</h2>
              <blockquote className="border-l-4 border-[#FBC02D] pl-4 mb-5 font-serif italic text-[#0A2240]">
                "My voice shalt thou hear in the morning, O Lord; in the morning will I direct my prayer unto thee, and will look up." <span className="not-italic text-sm text-gray-600 font-sans font-bold">— Psalm 5:3</span>
              </blockquote>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl">
                Every disciple is called to a daily time of feeding on His Word, worshiping in the Spirit, and praying in faith. Join the partners receiving our DailyLight morning devotional, a short word of life delivered to your inbox before the sun is up.
              </p>
            </div>
            <div className="md:w-1/3 w-full mt-6 md:mt-0 flex justify-end relative z-10">
              <a href="http://www.armadanetwork.org/daily-light/" className="w-full md:w-auto bg-[#0A2240] hover:bg-[#1a3a63] text-white font-bold py-4 px-8 uppercase tracking-wider transition-colors text-center shadow-md flex items-center justify-center">
                Access DailyLight <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* ZONE: SERMONS & TEACHING */}
      <section id="sermons" className="py-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="flex items-center mb-4">
                <Headphones className="w-6 h-6 text-[#0A2240] mr-3" />
                <span className="text-[#D32F2F] font-bold uppercase tracking-widest text-sm">Church of the Word</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0A2240] mb-6">Listen to the latest messages.</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                A major part of our ministry is the continuous feeding of the flock. Hear decades of Biblical teaching, prophetic insight, and weekend sermons from Director Dale Armstrong and our pastoral team, rooted in the Word of God and spoken by faith.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://www.churchoftheword.com/media" target="_blank" rel="noopener noreferrer" className="bg-[#0A2240] hover:bg-[#1a3a63] text-white font-bold py-3 px-6 uppercase tracking-wider transition-colors text-center flex items-center justify-center shadow-md">
                  Listen to Latest <Play className="w-4 h-4 ml-2" />
                </a>
                <a href="https://www.churchoftheword.com" target="_blank" rel="noopener noreferrer" className="border-2 border-[#0A2240] text-[#0A2240] hover:bg-[#F4F4F0] font-bold py-3 px-6 uppercase tracking-wider transition-colors text-center">
                  Visit Church Site
                </a>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-[#0A2240] p-8 text-white shadow-xl relative overflow-hidden group border-b-4 border-[#FBC02D]">
                <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <Headphones className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                  <span className="bg-[#D32F2F] text-xs font-bold uppercase tracking-wider px-2 py-1 mb-4 inline-block">Featured Audio</span>
                  <h3 className="text-2xl font-serif font-bold mb-2">The Power of Endurance</h3>
                  <p className="text-gray-400 text-sm mb-8">Pastor Dale Armstrong • Sunday Message</p>
                  <div className="flex items-center space-x-4 mb-2">
                    <a href="https://www.churchoftheword.com/media" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-[#FBC02D] rounded-full flex flex-shrink-0 items-center justify-center hover:scale-105 transition-transform text-[#0A2240] shadow-lg cursor-pointer">
                      <Play className="w-6 h-6 ml-1" fill="currentColor" />
                    </a>
                    <div className="flex-grow">
                      <div className="h-1.5 bg-gray-700 w-full rounded-full overflow-hidden">
                        <div className="h-full bg-[#FBC02D] w-1/3"></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400 mt-2 font-mono">
                        <span>14:02</span>
                        <span>45:30</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ZONE: ACTIVE MISSIONS */}
      <section id="missions" className="py-20 bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-[#0A2240] shadow-md overflow-hidden bg-white relative">
              <img
                src="https://storage.ghost.io/c/dc/30/dc302f24-f4f2-443b-8dfa-ae7b44e09077/content/images/2026/04/grok-image-a9d221aa-5625-4d36-827b-cd7523f82d25-1.png"
                alt="Armada Logo"
                className="absolute inset-0 w-full h-full object-cover scale-110"
              />
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#0A2240]">Active Frontline Missions</h2>
            <p className="text-gray-600 mt-2 uppercase tracking-widest text-sm font-semibold">Boots-on-the-ground impact</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group">
              <div className="w-14 h-14 bg-[#0A2240]/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#0A2240] transition-colors duration-300">
                <Users className="w-7 h-7 text-[#0A2240] group-hover:text-[#FBC02D] transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0A2240] mb-3 group-hover:text-[#D32F2F] transition-colors">The 10Men Project</h3>
              <p className="text-gray-600 text-sm mb-8 flex-grow">Launched by Jay Stoltzfus to bring direct, targeted support and spiritual strength to Ukrainian pastors and ministry leaders.</p>
              <button className="bg-[#0A2240] text-white font-bold py-3 px-4 w-full uppercase tracking-wider text-sm transition-all hover:bg-[#D32F2F] hover:shadow-[0_0_15px_rgba(211,47,47,0.4)]">
                Support Project
              </button>
            </div>
            <div className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group">
              <div className="w-14 h-14 bg-[#0A2240]/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#0A2240] transition-colors duration-300">
                <Leaf className="w-7 h-7 text-[#0A2240] group-hover:text-[#FBC02D] transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0A2240] mb-3 group-hover:text-[#D32F2F] transition-colors">Subsistence Farming</h3>
              <p className="text-gray-600 text-sm mb-8 flex-grow">Equipping villagers in Kherson Oblast with livestock and seeds to feed their families and plant faith back into the soil.</p>
              <button className="bg-[#0A2240] text-white font-bold py-3 px-4 w-full uppercase tracking-wider text-sm transition-all hover:bg-[#D32F2F] hover:shadow-[0_0_15px_rgba(211,47,47,0.4)]">
                Supply Seeds
              </button>
            </div>
            <div className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group">
              <div className="w-14 h-14 bg-[#0A2240]/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#0A2240] transition-colors duration-300">
                <Truck className="w-7 h-7 text-[#0A2240] group-hover:text-[#FBC02D] transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0A2240] mb-3 group-hover:text-[#D32F2F] transition-colors">Frontline Logistics</h3>
              <p className="text-gray-600 text-sm mb-8 flex-grow">Repairing the ministry vehicles carrying aid, Bibles, and civilians out of harm's way, including our 9-passenger van in Odessa.</p>
              <button className="bg-[#0A2240] text-white font-bold py-3 px-4 w-full uppercase tracking-wider text-sm transition-all hover:bg-[#D32F2F] hover:shadow-[0_0_15px_rgba(211,47,47,0.4)]">
                Fuel The Fleet
              </button>
            </div>
            <div className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group">
              <div className="w-14 h-14 bg-[#0A2240]/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#0A2240] transition-colors duration-300">
                <Heart className="w-7 h-7 text-[#0A2240] group-hover:text-[#FBC02D] transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0A2240] mb-3 group-hover:text-[#D32F2F] transition-colors">Times of Refreshing</h3>
              <p className="text-gray-600 text-sm mb-8 flex-grow">Giving weary Ukrainian pastors and leaders a season of rest, healing, and spiritual refreshing in the presence of the Lord.</p>
              <button className="bg-[#0A2240] text-white font-bold py-3 px-4 w-full uppercase tracking-wider text-sm transition-all hover:bg-[#D32F2F] hover:shadow-[0_0_15px_rgba(211,47,47,0.4)]">
                Sponsor A Leader
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* ZONE: WAR ROOM */}
      <section id="war-room" className="py-20 bg-gray-900 text-white relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0A2240] via-[#D32F2F] to-[#0A2240]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Radio className="w-12 h-12 text-[#D32F2F] mx-auto mb-4" />
            <h2 className="text-3xl font-serif font-bold">Unfiltered Broadcasts</h2>
            <p className="text-gray-400 mt-2 uppercase tracking-widest text-sm font-semibold">Audio, Video, and Real-time Updates</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0A2240] border border-gray-700 hover:border-[#D32F2F] transition-colors group">
              <div className="h-40 bg-gray-800 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                <img src="https://images.unsplash.com/photo-1581368135153-a506cf13b1e1?q=80&w=1470&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50" alt="Podcast Studio" />
                <Play className="w-16 h-16 text-[#FBC02D] relative z-20 group-hover:scale-110 transition-transform drop-shadow-lg" fill="currentColor" />
              </div>
              <div className="p-6">
                <span className="text-[#D32F2F] text-xs font-bold uppercase tracking-wider">Spotify Podcast</span>
                <h4 className="text-xl font-bold mt-2 mb-2">New Beginnings Broadcast</h4>
                <p className="text-gray-400 text-sm mb-4">Building your faith personally, daily, step by step. The Gospel is the power of God.</p>
                <a href="#" className="text-white text-sm font-bold uppercase hover:text-[#FBC02D] flex items-center">Listen Now <ChevronRight className="w-4 h-4" /></a>
              </div>
            </div>
            <div className="bg-[#0A2240] border border-gray-700 hover:border-[#FBC02D] transition-colors group">
              <div className="h-40 bg-gray-800 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                <img src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1470&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50" alt="Microphone" />
                <Play className="w-16 h-16 text-[#FBC02D] relative z-20 group-hover:scale-110 transition-transform drop-shadow-lg" fill="currentColor" />
              </div>
              <div className="p-6">
                <span className="text-[#FBC02D] text-xs font-bold uppercase tracking-wider">Federal Newswire</span>
                <h4 className="text-xl font-bold mt-2 mb-2">Peace & Power Interview</h4>
                <p className="text-gray-400 text-sm mb-4">Gary Marx interviews Dale Armstrong on 33 years of ministering the Word in Ukraine.</p>
                <a href="#" className="text-white text-sm font-bold uppercase hover:text-[#FBC02D] flex items-center">Watch Clip <ChevronRight className="w-4 h-4" /></a>
              </div>
            </div>
            <div className="bg-[#0A2240] border border-gray-700 hover:border-blue-400 transition-colors group flex flex-col justify-center text-center p-8">
              <Globe className="w-16 h-16 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold mb-2">Live Telegram Channel</h4>
              <p className="text-gray-400 text-sm mb-6">Photos, videos, and live streams direct from our pastoral network.</p>
              <a href="https://t.me/armadanetwork" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 w-full uppercase tracking-wider text-sm transition-colors text-center">
                Join Secure Channel
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* ZONE: PARTNERSHIP WALL */}
      <section id="partnership" className="py-20 bg-[#F4F4F0] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#0A2240] mb-4">Stand With The Director</h2>
            <p className="text-xl text-gray-600">This is partnership, shoulder to shoulder with local pastors who are already preaching, healing, and feeding the flock. Pick a level and stand with us by faith.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="border border-gray-300 bg-white p-8 flex flex-col text-center">
              <h3 className="text-2xl font-bold text-[#0A2240] mb-2 font-serif">Subscriber</h3>
              <div className="text-4xl font-bold text-gray-900 mb-6">$0<span className="text-lg text-gray-500 font-normal">/mo</span></div>
              <p className="text-gray-600 text-sm mb-8">Stay in step with the mission through weekly reports from the ground.</p>
              <ul className="text-left space-y-4 mb-8 flex-grow">
                <li className="flex items-start text-sm text-gray-700"><CheckCircle className="w-5 h-5 text-[#0A2240] mr-2 flex-shrink-0" /> Weekly dispatch from Director</li>
                <li className="flex items-start text-sm text-gray-700"><CheckCircle className="w-5 h-5 text-[#0A2240] mr-2 flex-shrink-0" /> Access to free articles</li>
              </ul>
              <a href="#/portal/signup/free" className="border-2 border-[#0A2240] text-[#0A2240] hover:bg-[#0A2240] hover:text-white font-bold py-3 px-4 uppercase tracking-wider transition-colors w-full inline-block">
                Join Free
              </a>
            </div>
            <div className="border border-gray-200 bg-white p-8 flex flex-col text-center relative shadow-lg transform md:-translate-y-4">
              <div className="absolute top-0 left-0 right-0 bg-[#0A2240] text-white text-xs font-bold uppercase tracking-wider py-1">Most Popular</div>
              <h3 className="text-2xl font-bold text-[#0A2240] mt-4 mb-2 font-serif">Inner Circle</h3>
              <div className="text-4xl font-bold text-gray-900 mb-6">$25<span className="text-lg text-gray-500 font-normal">/mo</span></div>
              <p className="text-gray-600 text-sm mb-8">Join the family. Deepen your partnership and walk in covenant with the mission.</p>
              <ul className="text-left space-y-4 mb-8 flex-grow">
                <li className="flex items-start text-sm text-gray-700"><CheckCircle className="w-5 h-5 text-[#D32F2F] mr-2 flex-shrink-0" /> Everything in Free</li>
                <li className="flex items-start text-sm text-gray-700 font-bold"><Lock className="w-5 h-5 text-[#D32F2F] mr-2 flex-shrink-0" /> Monthly Exclusive Field Report</li>
                <li className="flex items-start text-sm text-gray-700"><CheckCircle className="w-5 h-5 text-[#D32F2F] mr-2 flex-shrink-0" /> Private Telegram Access</li>
                <li className="flex items-start text-sm text-gray-700"><CheckCircle className="w-5 h-5 text-[#D32F2F] mr-2 flex-shrink-0" /> Name on Partners Wall</li>
              </ul>
              <a href="#/portal/signup/monthly" className="bg-[#D32F2F] hover:bg-[#b72828] text-white font-bold py-3 px-4 uppercase tracking-wider transition-colors w-full shadow-md inline-block">
                Stand With Me
              </a>
            </div>
            <div className="border-2 border-[#FBC02D] bg-[#0A2240] text-white p-8 flex flex-col text-center relative">
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-[#FBC02D] border-l-[40px] border-l-transparent"></div>
              <h3 className="text-2xl font-bold text-[#FBC02D] mb-2 font-serif">Core Team</h3>
              <div className="text-4xl font-bold text-white mb-6">$100<span className="text-lg text-gray-400 font-normal">/mo</span></div>
              <p className="text-gray-300 text-sm mb-8">Be part of the mission leadership, for those committing to the long haul by faith.</p>
              <ul className="text-left space-y-4 mb-8 flex-grow">
                <li className="flex items-start text-sm text-gray-300"><CheckCircle className="w-5 h-5 text-[#FBC02D] mr-2 flex-shrink-0" /> Everything in Inner Circle</li>
                <li className="flex items-start text-sm text-white font-bold"><Lock className="w-5 h-5 text-[#FBC02D] mr-2 flex-shrink-0" /> Personal Quarterly Call</li>
                <li className="flex items-start text-sm text-gray-300"><CheckCircle className="w-5 h-5 text-[#FBC02D] mr-2 flex-shrink-0" /> Early Book Releases</li>
                <li className="flex items-start text-sm text-gray-300"><CheckCircle className="w-5 h-5 text-[#FBC02D] mr-2 flex-shrink-0" /> Annual Gathering Access</li>
              </ul>
              <a href="#/portal/signup/yearly" className="bg-[#FBC02D] hover:bg-[#e6ae22] text-[#0A2240] font-bold py-3 px-4 uppercase tracking-wider transition-colors w-full shadow-md inline-block">
                Join Core Team
              </a>
            </div>
          </div>
          <div className="mt-16 max-w-4xl mx-auto bg-white border border-gray-200 p-8 flex flex-col md:flex-row items-center justify-between shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#D32F2F]"></div>
            <div className="md:w-2/3 mb-6 md:mb-0 md:pr-8 relative z-10">
              <h3 className="text-2xl font-serif font-bold text-[#0A2240] mb-2">Prefer to give a one-time offering?</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Monthly partnership sustains the ongoing mission. One-time gifts meet rapid-response needs, special projects, and major equipment purchases like frontline vehicles and generators. Every offering is sown into the Kingdom work on the ground in Ukraine.
              </p>
            </div>
            <div className="md:w-1/3 w-full relative z-10">
              <button className="w-full border-2 border-[#D32F2F] text-[#D32F2F] hover:bg-[#D32F2F] hover:text-white font-bold py-4 px-6 uppercase tracking-wider transition-colors flex items-center justify-center">
                Give One-Time Gift <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* ZONE: FOUNDATION / FOOTER */}
      <footer id="foundation" className="bg-[#0A2240] text-gray-300 pt-20 pb-10 border-t-8 border-[#D32F2F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 mr-3 rounded-full border border-[#FBC02D] overflow-hidden flex-shrink-0 bg-white relative">
                  <img
                    src="https://storage.ghost.io/c/dc/30/dc302f24-f4f2-443b-8dfa-ae7b44e09077/content/images/2026/04/grok-image-a9d221aa-5625-4d36-827b-cd7523f82d25-1.png"
                    alt="Armada Logo"
                    className="absolute inset-0 w-full h-full object-cover scale-110"
                  />
                </div>
                <span className="font-serif font-bold text-lg text-white uppercase tracking-wider">Armada Network</span>
              </div>
              <p className="text-sm mb-6 leading-relaxed">
                Standing with Ukraine for the long haul, in partnership with trusted local pastors who preach the Word and walk by faith.
              </p>
              <p className="text-xs font-serif italic text-gray-400">
                "One way we love God is by loving one another."
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">The 10Men Project</h4>
              <p className="text-sm mb-4">A mission to empower Ukrainian pastors. Launched in March 2022 by Jay Stoltzfus to bring direct, targeted support to ministry leaders.</p>
              <a href="#" className="text-[#FBC02D] hover:text-white text-sm font-semibold uppercase flex items-center transition-colors">
                Learn More <ChevronRight className="w-3 h-3 ml-1" />
              </a>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">Annual Landmark</h4>
              <p className="text-sm mb-2"><strong>June 9-13, 2026</strong></p>
              <p className="text-sm mb-4">Join us in person for a week of teaching, worship, and firsthand reports from the frontline.</p>
              <p className="text-xs text-gray-400">Lancaster, Pennsylvania</p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">Our Foundation</h4>
              <p className="text-xs uppercase text-gray-500 font-bold mb-2">Church of the Word International</p>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors block">
                    <strong className="text-[#FBC02D]">Lancaster, PA</strong><br />
                    <span className="text-xs text-gray-400">Saturday – 6:00 PM</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors block">
                    <strong className="text-[#FBC02D]">Richmond, VA</strong><br />
                    <span className="text-xs text-gray-400">Sunday – 1:00 PM</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors block">
                    <strong className="text-[#FBC02D]">Delta, CO</strong><br />
                    <span className="text-xs text-gray-400">Sunday – 10:00 AM</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>© {new Date().getFullYear()} The Armada Network. Powered by Ghost CMS.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors font-bold text-[#FBC02D]">Give an Offering</a>
              <span className="text-gray-700">|</span>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Financial Accountability</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
