import React from 'react';

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Airline Crew Training",
      description: "Lorem ipsum dolor sit amnectetur adipiscing elit, sedo Training Cources",
      requirements: [
        "You must be 16 years old",
        "You must have a diploma",
        "Must have medical certificat",
        "You must be 16 years old"
      ],
      image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "ATP Courses",
      description: "Lorem ipsum dolor sit amnectetur adipiscing elit, sedo Training Cources",
      requirements: [
        "You must be 16 years old",
        "You must have a diploma",
        "Must have medical certificat",
        "You must be 16 years old"
      ],
      image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "Aircaft Maintenance",
      description: "Lorem ipsum dolor sit amnectetur adipiscing elit, sedo Training Cources",
      requirements: [
        "You must be 16 years old",
        "You must have a diploma",
        "Must have medical certificat",
        "You must be 16 years old"
      ],
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 4,
      title: "Air Traffic Control",
      description: "Lorem ipsum dolor sit amnectetur adipiscing elit, sedo Training Cources",
      requirements: [
        "You must be 16 years old",
        "You must have a diploma",
        "Must have medical certificat",
        "You must be 16 years old"
      ],
      image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 5,
      title: "Safety & Risk Management",
      description: "Lorem ipsum dolor sit amnectetur adipiscing elit, sedo Training Cources",
      requirements: [
        "You must be 16 years old",
        "You must have a diploma",
        "Must have medical certificat",
        "You must be 16 years old"
      ],
      image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 6,
      title: "Flight Operations",
      description: "Lorem ipsum dolor sit amnectetur adipiscing elit, sedo Training Cources",
      requirements: [
        "You must be 16 years old",
        "You must have a diploma",
        "Must have medical certificat",
        "You must be 16 years old"
      ],
      image: "https://images.unsplash.com/photo-1464039397811-476f652a343b?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[450px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1506012733851-bb0755184526?auto=format&fit=crop&q=80&w=1920')`,
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="container relative z-10 text-center text-white">
          <h1 className="text-5xl lg:text-6xl font-serif font-bold mb-4">Training Courses</h1>
          <div className="flex justify-center items-center space-x-2 text-xs uppercase tracking-[0.2em] font-bold">
            <a href="/" className="hover:text-[#38bdf8] transition-colors">HOME</a>
            <span className="text-gray-400">/</span>
            <span className="text-white">COURSES</span>
          </div>
        </div>
        {/* Curved Cutout (Convex) */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[80px] fill-white">
            <path d="M0,0V120H1200V0C1200,0,900,100,600,100S0,0,0,0Z"></path>
          </svg>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-20">
            {courses.map((course) => (
              <div key={course.id} className="flex flex-col sm:flex-row gap-8 items-start">
                <div className="w-full sm:w-[280px] flex-shrink-0 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-[240px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-grow space-y-4">
                  <h3 className="text-2xl font-serif font-bold text-[#002147]">
                    {course.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {course.description}
                  </p>
                  <ul className="space-y-2">
                    {course.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center text-gray-600 text-[13px]">
                        <span className="w-2 h-2 bg-[#38bdf8] rounded-full mr-3 flex-shrink-0"></span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-[#38bdf8] py-20 text-white overflow-hidden">
        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-10">
              <div className="hidden md:block border-r border-white/30 pr-10">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 mb-2">
                    <svg viewBox="0 0 100 100" className="fill-white">
                      <path d="M50 5 L95 25 L95 75 L50 95 L5 75 L5 25 Z M50 15 L85 30 L85 70 L50 85 L15 70 L15 30 Z" />
                      <path d="M50 35 L70 45 L50 55 L30 45 Z" />
                      <path d="M50 60 L65 70 L50 80 L35 70 Z" />
                    </svg>
                  </div>
                  <span className="font-display font-extrabold text-2xl tracking-tighter">VISERFLY</span>
                </div>
              </div>
              <div className="text-center lg:text-left">
                <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-3">Like To Become A Pilot</h2>
                <p className="text-white/90 text-sm">Lorem ipsum dolor sit amet consectetuer</p>
              </div>
            </div>
            <button className="bg-white text-[#38bdf8] font-bold py-5 px-12 rounded-sm hover:bg-[#002147] hover:text-white transition-all duration-300 uppercase tracking-widest text-xs shadow-lg">
              Become An Pilot
            </button>
          </div>
        </div>
        {/* Bottom V Cutout (Sharp V) */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[50px] fill-[#002147]">
            <path d="M0,0 L600,100 L1200,0 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>
    </div>
  );
};

export default Courses;
