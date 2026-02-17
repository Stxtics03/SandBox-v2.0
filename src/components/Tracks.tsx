import React from 'react';
import { ShieldAlert, Bot, Database, Gamepad2, AppWindow, Bitcoin, Ghost, Lightbulb } from 'lucide-react';

const Tracks: React.FC = () => {
    const tracks = [
        {
            title: 'Threat Detection & Incident Response',
            icon: <ShieldAlert size={48} />,
            description: 'Master the art of identifying threats and responding swiftly. Build solutions that protect against attacks and mitigate risks in real-time.',
        },
        {
            title: 'AI Security Copilot',
            icon: <Bot size={48} />,
            description: 'Autonomous Security Systems Create self-learning or self-adaptive security solutions that reduce human intervention in monitoring, detection, and response.',
        },
        {
            title: 'Application Security',
            icon: <AppWindow size={48} />,
            description: (
                <>
                    <p className="mb-3">
                        <strong>Web Application Security:</strong> Fortify the web—secure APIs, e-commerce platforms, and cloud-based services.
                    </p>
                    <p>
                        <strong>End-User Application Security:</strong> Develop innovative approaches to protect user-facing applications from exploitation.
                    </p>
                </>
            ),
        },
        {
            title: 'Web3 Security (WEB3SEC)',
            icon: <Bitcoin size={48} />,
            description: 'Step into the decentralized future. Create solutions to enhance the security of blockchain technologies, smart contracts, and decentralized applications.',
        },
        {
            title: 'Data Privacy & Protection',
            icon: <Database size={48} />,
            description: 'Defend the cornerstone of trust. Create solutions to manage, encrypt, and protect sensitive data in compliance with global privacy regulations.',
        },
        {
            title: 'Gamification in Cybersecurity',
            icon: <Gamepad2 size={48} />,
            description: 'Make learning fun! Build games or simulations that teach cybersecurity skills or raise awareness about cyber threats.',
        },
        {
            title: 'Dark Web Monitoring',
            icon: <Ghost size={48} />,
            description: 'Venture into the shadows. Develop tools to monitor and analyze dark web activities for threat intelligence and early warning systems',
        },
        {
            title: 'Open Innovation',
            icon: <Lightbulb size={48} />,
            description: 'Think outside the box! Bring your unique ideas and solutions to any cybersecurity challenge. The sky\'s the limit!',
        },
    ];

    return (
        <section id="tracks" className="pt-10 md:pt-20 bg-[#FFFBEB]">
            <div className="container mx-auto px-4">
                <h2 className="section-title bg-[#FFDE59] mb-8 md:mb-12 text-2xl md:text-4xl lg:text-5xl">Security Tracks</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {tracks.map((track, index) => (
                        <div key={index} className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col h-full relative">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-black uppercase leading-tight pr-4">{track.title}</h3>
                                <div className="shrink-0 p-2 border-2 border-black rounded-lg">
                                    {track.icon}
                                </div>
                            </div>
                            <div className="font-bold text-sm leading-relaxed border-t-2 border-dashed border-gray-300 pt-4 text-justify">
                                {track.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="w-full border-y-6 border-black mt-20 pixel-bg-yellow py-8"></div>
        </section>
    );
};

export default Tracks;

