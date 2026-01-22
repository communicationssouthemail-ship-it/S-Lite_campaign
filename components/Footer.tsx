
import React from 'react';
import { Linkedin, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-brown text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-16 pb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-3xl font-black uppercase tracking-tighter">
            <span className="text-orange-cta">👑</span>
            <span>COFFEE KING</span>
          </div>
          <p className="text-gray-400 text-lg font-medium">Life's too short for bad coffee.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-orange-cta transition-colors bg-white/10 p-2 rounded-full"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-orange-cta transition-colors bg-white/10 p-2 rounded-full"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-orange-cta transition-colors bg-white/10 p-2 rounded-full"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-xl font-black uppercase tracking-wide">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 font-bold">
            <li><a href="#" className="hover:text-white transition-colors">Shop All Coffee</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Machines</a></li>
            <li><a href="#" className="hover:text-white transition-colors">For Business</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-xl font-black uppercase tracking-wide">Contact</h4>
          <ul className="space-y-4 text-gray-400 font-bold">
            <li>sales@coffeeking.org.uk</li>
            <li>03300 415 435</li>
            <li>Unit 12, Bean Business Park,<br />Manchester, M1 1AA</li>
          </ul>
        </div>
      </div>

      <div className="bg-[#2D1B10] py-8 text-center text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 font-bold">
          <p>© 2025 Coffee King. All rights reserved.</p>
          <div className="flex gap-6 uppercase tracking-widest text-[10px]">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
