import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
    { question: "What is SandBox?", answer: "SandBox v2.0 is a 24-hour cybersecurity-themed hackathon organized by Aegis Club of Computer Science(Cyber Security) Dept. at DSCE, Bangalore." },
    { question: "Who can participate?", answer: "SandBox v2.0 is open to all college students passionate about cybersecurity and innovation." },
    { question: "How do I register?", answer: "Registration is done through Devfolio. Click the 'Apply with Devfolio' button on our website to start your application." },
    { question: "What should I bring?", answer: "Bring your laptop, charger, and any other devices you might need. Don't forget your student ID!" },
    { question: "Is there a code of conduct?", answer: "Yes, all participants are expected to follow our code of conduct, which promotes a respectful and inclusive environment." },
    { question: "Is the hackathon offline?", answer: "Yes, SandBox v2.0 is an offline hackathon held at DSCE, Bangalore." },
    { question: "What is the maximum team size?", answer: "Each team can have a maximum of 4 members. Collaborate and bring your best ideas!" },
    { question: "Is there a registration fee?", answer: "No, there is no registration fee to participate in SandBox v2.0." },
    { question: "Can I participate without a team?", answer: "No lone wolves in this hackathon! Whether it's a duo, trio, or a full squad of four, teamwork is essential. Grab your crew and get ready to build something awesome together!" },
    { question: "Will accommodation and food be provided?", answer: "Yes, all participants will be provided with comfortable accommodation and delicious meals throughout the event to ensure a great experience." },
    { question: "Will Wi-Fi or connectivity be provided?", answer: "We will make every effort to provide reliable, high-speed Wi-Fi and stable internet connectivity throughout the hackathon. However, to ensure uninterrupted participation, we strongly recommend that attendees carry an alternative internet backup (such as mobile hotspots) as a precaution." },
    { question: "What is the selection criteria?", answer: "Teams will be selected based on the creativity, innovation and feasibility of their project ideas submitted during registration." },
    { question: "Will accommodation be provided before the hackathon day?", answer: "Accommodation will not be provided before or after the hackathon days. Participants are advised to make their own arrangements if they plan to arrive earlier." },
    { question: "What does OPEN INNOVATION mean in this hackathon?", answer: "In SANDBOX v2.0 2026, Open Innovation strictly refers to cybersecurity-related projects that do not directly fit into the listed themes but still solve security challenges. Non-cybersecurity projects will not be considered." },
];

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-[#fffbeb] border-t-4 border-black">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="inline-block text-3xl md:text-7xl font-black uppercase tracking-tighter">
                        <span className="bg-white px-6 py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] inline-block transform rotate-1 hover:rotate-0 transition-transform">
                            FAQ
                        </span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className={`
                                bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
                                transition-all duration-200
                                ${openIndex === index ? 'translate-x-[2px] translate-y-[2px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]'}
                            `}
                        >
                            <button
                                className="w-full text-left p-6 font-black text-xl md:text-2xl uppercase flex justify-between items-center focus:outline-none"
                                onClick={() => toggleFAQ(index)}
                            >
                                <span className='mr-4'>{item.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="w-8 h-8 flex-shrink-0" strokeWidth={3} />
                                ) : (
                                    <ChevronDown className="w-8 h-8 flex-shrink-0" strokeWidth={3} />
                                )}
                            </button>
                            <div
                                className={`
                                    overflow-hidden transition-all duration-300 ease-in-out
                                    ${openIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}
                                `}
                            >
                                <div className="p-6 pt-0 font-bold text-lg leading-relaxed text-gray-800 border-t-2 border-black/10">
                                    {item.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
