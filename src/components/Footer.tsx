import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a1c23] text-white pt-24">
      <div className="container pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Me Column */}
          <div className="space-y-8">
            <h4 className="text-xl font-serif font-bold">About Me</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Maecenas tempus tellus egondime honcus sequam seitmet dipiscing sem eque sedipsuNam quam.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#38bdf8] transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#38bdf8] transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#38bdf8] transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#38bdf8] transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Courses Column */}
          <div className="space-y-8">
            <h4 className="text-xl font-serif font-bold">Courses</h4>
            <ul className="space-y-4 text-sm">
              {[
                'Airline Pilot For USA',
                'Airline Pilot For Asian',
                'Airkine Direct Program',
                'College Degree Program',
                'Mechanic Training'
              ].map((item) => (
                <li key={item}>
                  <Link to="/courses" className="text-gray-400 hover:text-[#38bdf8] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Link Column */}
          <div className="space-y-8">
            <h4 className="text-xl font-serif font-bold">Quick Link</h4>
            <ul className="space-y-4 text-sm">
              {[
                { name: 'About', path: '/about' },
                { name: 'Faq', path: '/faq' },
                { name: 'Privacy & Policy', path: '/privacy' },
                { name: 'Admission', path: '/admission' },
                { name: 'Trainer', path: '/trainers' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-[#38bdf8] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-8">
            <h4 className="text-xl font-serif font-bold">Newsletter</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Boluptatem accusantiu dolor laudantium totaaperiam.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-white/20 py-3 pr-10 text-sm focus:outline-none focus:border-[#38bdf8] transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-[#38bdf8] transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#15171c] py-8">
        <div className="container text-center text-sm text-gray-500">
          <p>Copyright © 2022. All Rights Reserved By Viserfly</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
