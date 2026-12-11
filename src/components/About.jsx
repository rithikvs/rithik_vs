import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import stackImage from '../assets/about/profile.jpg';
import reactImage from '../assets/about/react.png';
import nodeImage from '../assets/about/node.png';
import mongoImage from '../assets/about/mongodb.png';

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  const interests = [
    "Full Stack Development",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Generative AI",
    "Artificial Intelligence",
    "Web Application Development",
    "Cloud Technologies"
  ];

  const softSkills = [
    "Creative Thinking",
    "Adaptability",
    "Team Collaboration",
    "Communication",
    "Time Management"
  ];

  return (
    <section id="about" className="bg-[#ff2a2a] pt-36 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-start w-full relative z-20">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full lg:w-[350px] shrink-0 mt-12 lg:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Profile" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">Hello!</h2>
          <h3 className="text-2xl md:text-3xl font-black text-white mb-6">
            I'm <span className="text-black uppercase">Rithik V S</span>
          </h3>
          <p className="text-base md:text-lg font-bold mb-6 leading-relaxed max-w-3xl text-red-50">
            I am an Information Technology student at Kongu Engineering College with skills in programming, Full Stack Development, Database Management Systems, and Generative AI.
          </p>
          <p className="text-sm md:text-base font-semibold mb-8 leading-relaxed max-w-3xl text-red-100">
            My goal is to create modern, user-friendly, and scalable applications that solve real-world problems. I enjoy learning emerging technologies and continuously improving my development skills through projects, certifications, and technical competitions.
          </p>

          {/* Grid for Soft Skills & Areas of Interest */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {/* Areas of Interest */}
            <div className="bg-black/10 border border-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-black/20 transition-all duration-300">
              <h4 className="text-lg font-black text-black mb-4 uppercase tracking-wider">
                Areas of Interest
              </h4>
              <ul className="space-y-2 text-sm font-bold text-red-50">
                {interests.map((interest, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Soft Skills */}
            <div className="bg-black/10 border border-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-black/20 transition-all duration-300">
              <h4 className="text-lg font-black text-black mb-4 uppercase tracking-wider">
                Soft Skills
              </h4>
              <ul className="space-y-2 text-sm font-bold text-red-50">
                {softSkills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Horizontal Skills Row (Transparent & Large) */}
          <div className="flex items-center gap-8 mt-8">
            <img 
              data-aos="zoom-in" data-aos-delay="300"
              src={reactImage} 
              alt="React" 
              className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl" 
            />
            <img 
              data-aos="zoom-in" data-aos-delay="450"
              src={nodeImage} 
              alt="Node.js" 
              className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl" 
            />
            <img 
              data-aos="zoom-in" data-aos-delay="600"
              src={mongoImage} 
              alt="MongoDB" 
              className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl" 
            />
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
