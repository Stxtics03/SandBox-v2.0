import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import aegisLogo from '../assets/aegis.png';
import dsceLogo from '../assets/dsce.png';

const Footer: React.FC = () => {
    return (
        <footer className="bg-black text-white py-8 md:py-12 border-t-4 border-black">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 md:mb-12">
                    {/* Column 1: Logos & Org Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <img
                                src={aegisLogo}
                                alt="Aegis Logo"
                                className="h-12 w-auto"
                                style={{ filter: 'brightness(0) saturate(100%) invert(84%) sepia(20%) saturate(1072%) hue-rotate(357deg) brightness(104%) contrast(104%)' }}
                            />
                            <div className="flex flex-col leading-none">
                                <span className="font-bold text-2xl tracking-tighter">Sand<span className="text-[#FFDE59]">Box</span></span>
                                <span className="font-bold text-lg tracking-tighter text-[#FFDE59]">v2.0</span>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <img src={dsceLogo} alt="DSCE Logo" className="h-12 w-auto" />
                            <p className="text-sm text-gray-300">
                                Dept. of Computer Science &<br />
                                Engineering (Cyber Security), DSCE
                            </p>
                        </div>
                        <div className="flex gap-4 text-gray-400 text-sm font-medium">
                            <a href="https://discord.gg/Y7W57ccR" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Discord</a>
                            <a href="https://www.instagram.com/dsce_cscy/" className="hover:text-white transition-colors">Instagram</a>
                            <a href="https://www.linkedin.com/company/aegis-cs-cyber-dsce/" className="hover:text-white transition-colors">LinkedIn</a>
                        </div>
                    </div>

                    {/* Column 2: Contact Us */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-gray-300">
                            <li className="flex items-center gap-2">
                                <Mail size={16} />
                                <a href="mailto:aegis-cscyber@dayanandasagar.edu" className="hover:text-white">aegis-cscyber@dayanandasagar.edu</a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={16} />
                                <span>+91 91138 31425</span>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Venue */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Venue</h4>
                        <div className="flex items-start gap-2 text-sm text-gray-300">
                            <MapPin size={16} className="mt-1 flex-shrink-0" />
                            <p>
                                Dayananda Sagar College of Engineering<br />
                                Kumaraswamy Layout<br />
                                Bangalore - 560078
                            </p>
                        </div>
                    </div>

                    {/* Column 4: Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                            <li><a href="#tracks" className="hover:text-white transition-colors">Tracks</a></li>
                            <li><a href="#schedule" className="hover:text-white transition-colors">Schedule</a></li>
                            <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
                    <p>© 2026 SandBox Hackathon. All rights reserved.</p>
                    <p className="mt-2 text-gray-600 flex items-center justify-center gap-2">
                        Made with
                        <svg width="20" height="20" viewBox="0 0 8 8" className="inline-block" style={{ imageRendering: 'pixelated' }}>
                            <path d="M1 0h2v1h-2zM5 0h2v1h-2zM0 1h8v2h-8zM1 3h6v1h-6zM2 4h4v1h-4zM3 5h2v1h-2z" fill="#FFDE59" />
                        </svg>
                        by Aegis
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
