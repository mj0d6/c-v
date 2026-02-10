
import React, { useState, useEffect } from 'react';
import SectionHeader from './components/SectionHeader.tsx';
import ExperienceItem from './components/ExperienceItem.tsx';
import SkillCard from './components/SkillCard.tsx';
import LicenseCard from './components/LicenseCard.tsx';
import CourseCard from './components/CourseCard.tsx';
import CoverLetter from './components/CoverLetter.tsx';
import Header from './components/Header.tsx';
import { cvData, PROFILE_IMAGE_URL } from './constants.ts';

const App: React.FC = () => {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const data = cvData[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  };

  return (
    <div className="min-h-screen flex flex-col items-center pb-10">
      
      {/* Navigation Bar */}
      <nav className="w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm no-print sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <img 
              src={PROFILE_IMAGE_URL} 
              className="w-8 h-8 rounded-full object-cover border border-[#C7A969]/30" 
              alt="Profile" 
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="text-[#22042C] font-black text-[11px] leading-tight">{data.name}</span>
              <span className="text-[#C7A969] text-[9px] font-bold uppercase tracking-widest">{data.jobTitle}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button onClick={() => window.print()} className="bg-[#22042C] text-white px-3 md:px-4 py-1.5 rounded-lg font-bold text-[10px] md:text-[11px] shadow-lg hover:bg-[#3B0E49] transition-all transform hover:scale-105 flex items-center gap-2">
              <span>🖨️</span> <span>تحميل PDF</span>
            </button>
            <a href={data.contact.wordUrl} download className="bg-[#2B579A] text-white px-3 md:px-4 py-1.5 rounded-lg font-bold text-[10px] md:text-[11px] shadow-lg hover:bg-[#1E3E6D] transition-all transform hover:scale-105 flex items-center gap-2">
              <span>📝</span> <span>تحميل Word</span>
            </a>
            <button onClick={toggleLang} className="bg-white text-[#22042C] px-3 py-1.5 rounded-full font-bold text-[10px] md:text-[11px] shadow-sm border border-gray-200 flex items-center gap-1.5 hover:bg-gray-50 transition-colors">
              <span>🌐</span> <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Page 1: Main Info, Summary & Objective */}
      <div className={`a4-page flex flex-col ${lang === 'en' ? 'font-poppins' : ''}`}>
        <div className="flex-1 flex flex-col pb-8">
          <Header data={data} />
          
          <div className="flex-1 flex flex-col justify-center space-y-6 mt-2">
            <section className="avoid-break relative">
              <div className="absolute -right-4 top-0 bottom-0 w-1 bg-[#22042C] rounded-full opacity-10"></div>
              <SectionHeader label={data.labels.summary} />
              <div className="bg-white border-2 border-gray-50 p-5 rounded-xl text-[14.5px] leading-relaxed text-justify whitespace-pre-line tracking-tight shadow-xs text-gray-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#22042C]/5 rounded-bl-full -mr-4 -mt-4 pointer-events-none"></div>
                {data.summary}
              </div>
            </section>

            <section className="avoid-break relative">
              <div className="absolute -right-4 top-0 bottom-0 w-1 bg-[#C7A969] rounded-full opacity-10"></div>
              <SectionHeader label={data.labels.careerObjective} />
              <div className="bg-white border-2 border-[#C7A969]/5 p-5 rounded-xl text-[14.5px] leading-relaxed text-justify whitespace-pre-line tracking-tight shadow-xs text-gray-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-16 h-16 bg-[#C7A969]/5 rounded-br-full -ml-4 -mt-4 pointer-events-none"></div>
                {data.careerObjective}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Page 2: Cover Letter */}
      <div className={`a4-page ${lang === 'en' ? 'font-poppins' : ''}`}>
        <div className="flex-1 flex flex-col overflow-hidden pb-12">
          <SectionHeader label={data.labels.coverLetter} />
          <CoverLetter content={data.coverLetter} name={data.name} />
        </div>
      </div>

      {/* Page 3: Education & Specialized Skills */}
      <div className={`a4-page ${lang === 'en' ? 'font-poppins' : ''}`}>
        <div className="space-y-6 pb-12">
          <section>
            <SectionHeader label={data.labels.education} />
            <div className="bg-white border border-gray-100 p-5 rounded-xl flex items-center gap-4 shadow-xs border-r-4 border-r-[#22042C]">
              <div className="w-12 h-12 bg-[#22042C] text-white rounded-xl flex items-center justify-center text-2xl shrink-0">🎓</div>
              <div className="font-bold text-[#22042C] text-[16px] leading-relaxed">{data.education}</div>
            </div>
          </section>

          <section>
            <SectionHeader label={data.labels.certificates} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {data.certificates.map((cert, idx) => (
                <LicenseCard key={idx} {...cert} />
              ))}
            </div>
          </section>

          <section>
            <SectionHeader label={data.labels.specializedSkills} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {data.specializedSkills.map((skill, idx) => (
                <SkillCard key={idx} title={skill.title} items={skill.items} isList={true} />
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Page 4: Experience 1 (Current Role) */}
      <div className={`a4-page ${lang === 'en' ? 'font-poppins' : ''}`}>
        <div className="flex-1 pb-12">
          <SectionHeader label={data.labels.experience} />
          <ExperienceItem {...data.experience[0]} />
        </div>
      </div>

      {/* Page 5: Experience 2 (Previous Role) */}
      <div className={`a4-page ${lang === 'en' ? 'font-poppins' : ''}`}>
        <div className="flex-1 pb-12">
          <SectionHeader label={data.labels.experience} />
          <ExperienceItem {...data.experience[1]} />
        </div>
      </div>

      {/* Page 6: Training Courses, Awards & Languages */}
      <div className={`a4-page ${lang === 'en' ? 'font-poppins' : ''}`}>
        <div className="flex flex-col h-full gap-8 pb-12">
          <section>
            <SectionHeader label={data.labels.courses} />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {data.courses.map((course, idx) => (
                <CourseCard key={idx} {...course} />
              ))}
            </div>
          </section>

          <section>
            <SectionHeader label={data.labels.awards} />
            <div className="grid grid-cols-2 gap-4">
              {data.awards.map((award, idx) => (
                <div key={idx} className="bg-white border-r-4 border-[#C7A969] p-4 rounded-xl shadow-xs flex flex-col gap-1.5 border border-gray-50 h-full">
                  <div className="flex items-center gap-2.5">
                     <span className="text-xl">🏆</span>
                     <h4 className="font-bold text-[#22042C] text-[13.5px] leading-tight">{award.title}</h4>
                  </div>
                  <p className="text-gray-500 text-[12px] leading-relaxed text-justify">{award.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
             <SectionHeader label={data.labels.languages} />
             <div className="grid grid-cols-2 gap-4">
               {data.languages.map((l, i) => (
                 <div key={i} className="flex justify-between items-center p-5 bg-[#22042C] text-white rounded-xl shadow-sm border-r-4 border-r-[#C7A969]">
                   <span className="font-bold text-[15px] tracking-wide">{l.name}</span>
                   <span className="text-[#C7A969] font-bold uppercase text-[11px]">{l.level}</span>
                 </div>
               ))}
             </div>
          </section>
        </div>
      </div>

    </div>
  );
};

export default App;
