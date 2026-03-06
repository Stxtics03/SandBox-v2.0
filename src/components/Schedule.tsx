import React, { useState, useEffect } from 'react';

interface TimelineEvent {
    date: string;
    month: string;
    year: number;
    title: string;
    subtitle: string;
    extra?: string;
    color: 'yellow' | 'blue';
}

const Schedule: React.FC = () => {
    const timelineEvents: TimelineEvent[] = [
        { date: '01', month: 'Feb', year: 2026, title: 'Registrations', subtitle: 'Begin', color: 'yellow' },
        { date: '22', month: 'Feb', year: 2026, title: 'Registrations', subtitle: 'Ends', extra: '(Extended till 28th Feb)', color: 'blue' },
        { date: '28', month: 'Feb', year: 2026, title: 'Extended', subtitle: 'Registrations Ends', color: 'yellow' },
        { date: '01', month: 'Mar', year: 2026, title: 'Release of', subtitle: 'Finalized list of', extra: 'Participants', color: 'blue' },
        { date: '05', month: 'Mar', year: 2026, title: 'GlitchCraft', subtitle: 'Day 1', extra: 'Tech Cultural Fest', color: 'yellow' },
        { date: '06', month: 'Mar', year: 2026, title: 'GlitchCraft', subtitle: 'Day 2', extra: 'Tech Cultural Fest', color: 'blue' },
        { date: '07', month: 'Mar', year: 2026, title: 'SandBox', subtitle: 'Day 1', extra: 'Hackathon', color: 'yellow' },
        { date: '08', month: 'Mar', year: 2026, title: 'SandBox', subtitle: 'Day 2', extra: 'Hackathon', color: 'blue' },
    ];

    const now = new Date();

    const getEventDate = (event: TimelineEvent): Date => {
        const monthMap: { [key: string]: number } = {
            'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
            'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
        };
        return new Date(event.year, monthMap[event.month], parseInt(event.date));
    };

    const getStatus = (event: TimelineEvent): 'completed' | 'current' | 'upcoming' => {
        const eventDate = getEventDate(event);
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        if (eventDate < today) return 'completed';
        if (eventDate.getTime() === today.getTime()) return 'current';
        return 'upcoming';
    };

    const completedCount = timelineEvents.filter((e) => getStatus(e) === 'completed').length;
    const currentCount = timelineEvents.filter((e) => getStatus(e) === 'current').length;
    const progressPercent = ((completedCount + (currentCount * 0.5)) / timelineEvents.length) * 100;

    return (
        <section id="schedule" className="py-20 bg-[#FFFBEB] relative overflow-hidden">
            <div className="container mx-auto px-4">
                {/* Neobrutalist Title */}
                <div className="text-center mb-12">
                    <h2 className="inline-block text-3xl md:text-7xl font-black uppercase tracking-tighter">
                        <span className="bg-[#FEF08A] px-4 md:px-6 py-2 md:py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] inline-block transform -rotate-2 hover:rotate-0 transition-transform text-2xl md:text-7xl">
                            Hackathon
                        </span>
                        <span className="ml-2 md:ml-4 relative text-2xl md:text-7xl">
                            Schedule
                            <div className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-1 md:h-2 bg-black"></div>
                        </span>
                    </h2>
                </div>

                {/* Neobrutalist Progress Bar */}
                <div className="max-w-3xl mx-auto mb-16">
                    <div className="bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between text-sm font-black uppercase mb-3">
                            <span>Event Progress</span>
                            <span className="bg-black text-white px-2 py-1">{Math.round(progressPercent)}%</span>
                        </div>
                        <div className="h-6 bg-gray-200 border-4 border-black relative overflow-hidden">
                            <div
                                className="h-full bg-[#FEF08A] transition-all duration-1000 ease-out relative"
                                style={{ width: `${progressPercent}%` }}
                            >
                                {/* Striped pattern for brutalist feel */}
                                <div className="absolute inset-0 opacity-30" style={{
                                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)'
                                }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Timeline */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Thick Brutalist Spine */}
                    <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-2 bg-black h-full top-0" />

                    <div className="flex flex-col gap-8">
                        {timelineEvents.map((event, index) => {
                            const status = getStatus(event);
                            const isLeft = index % 2 === 0;

                            return (
                                <div
                                    key={index}
                                    className={`relative flex items-stretch ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
                                >
                                    {/* Brutalist Node */}
                                    <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-10">
                                        <div className={`
                                            w-14 h-14 md:w-16 md:h-16 flex items-center justify-center
                                            border-4 border-black
                                            ${status === 'completed' ? 'bg-green-400' : status === 'current' ? 'bg-[#FEF08A]' : 'bg-white'}
                                            ${status === 'current' ? 'animate-pulse shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}
                                            transition-all duration-300
                                        `}>
                                            {status === 'completed' ? (
                                                <span className="text-2xl font-black">✓</span>
                                            ) : (
                                                <div className="text-center">
                                                    <div className="text-lg md:text-xl font-black leading-none">{event.date}</div>
                                                    <div className="text-[10px] md:text-xs font-bold uppercase">{event.month}</div>
                                                </div>
                                            )}
                                        </div>
                                        {/* Live Indicator */}
                                        {status === 'current' && (
                                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 border-2 border-black flex items-center justify-center">
                                                <span className="animate-ping absolute w-4 h-4 bg-red-400"></span>
                                                <span className="text-white text-xs font-black">!</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Connector Line */}
                                    <div className={`
                                        hidden md:block absolute top-1/2 h-1 bg-black
                                        ${isLeft ? 'right-1/2 mr-8 w-12' : 'left-1/2 ml-8 w-12'}
                                    `} />

                                    {/* Content Card - NEOBRUTALIST */}
                                    <div className={`
                                        ml-12 md:ml-0 md:w-5/12
                                        ${isLeft ? 'md:mr-auto md:pr-16' : 'md:ml-auto md:pl-16'}
                                    `}>
                                        <div className={`
                                            p-5 border-4 border-black
                                            ${status === 'completed'
                                                ? 'bg-green-100 shadow-[6px_6px_0px_0px_rgba(34,197,94,1)]'
                                                : status === 'current'
                                                    ? 'bg-[#FEF08A] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]'
                                                    : 'bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] opacity-70'}
                                            hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-1 hover:-translate-y-1
                                            transition-all duration-200 cursor-pointer
                                        `}>
                                            {/* Status Tag */}
                                            <div className={`
                                                inline-block px-3 py-1 text-xs font-black uppercase mb-3 border-2 border-black
                                                ${status === 'completed'
                                                    ? 'bg-green-400 text-black'
                                                    : status === 'current'
                                                        ? 'bg-red-500 text-white animate-pulse'
                                                        : 'bg-gray-200 text-gray-600'}
                                            `}>
                                                {status === 'completed' ? '✓ DONE' : status === 'current' ? '● LIVE' : '○ SOON'}
                                            </div>

                                            {/* Event Info */}
                                            <h3 className={`
                                                font-black text-xl md:text-2xl uppercase leading-none tracking-tight
                                                ${status === 'completed' ? 'line-through decoration-4' : ''}
                                            `}>
                                                {event.title}
                                            </h3>
                                            <p className={`
                                                font-black text-lg uppercase mt-1
                                                ${event.color === 'yellow' ? 'text-amber-600' : 'text-blue-600'}
                                                ${status === 'completed' ? 'opacity-50' : ''}
                                            `}>
                                                {event.subtitle}
                                            </p>
                                            {event.extra && (
                                                <p className={`
                                                    text-sm font-bold mt-2 uppercase tracking-wide
                                                    ${status === 'completed' ? 'text-gray-400' : 'text-gray-600'}
                                                `}>
                                                    → {event.extra}
                                                </p>
                                            )}

                                            {/* Current Event Banner */}
                                            {status === 'current' && (
                                                <div className="mt-4 bg-black text-white px-3 py-2 font-black text-sm uppercase tracking-wider">
                                                    🔴 Happening Today!
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Spacer */}
                                    <div className="hidden md:block md:w-5/12" />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Legend - Brutalist Style */}
                <div className="flex justify-center gap-4 md:gap-8 mt-16 flex-wrap">
                    {[
                        { label: 'Completed', bg: 'bg-green-400', icon: '✓' },
                        { label: 'Live Now', bg: 'bg-[#FEF08A]', icon: '●' },
                        { label: 'Upcoming', bg: 'bg-white', icon: '○' }
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 bg-white border-3 border-black px-3 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                            <div className={`w-6 h-6 ${item.bg} border-2 border-black flex items-center justify-center font-black text-xs`}>
                                {item.icon}
                            </div>
                            <span className="font-black text-sm uppercase">{item.label}</span>
                        </div>
                    ))}
                </div>

                {/* Countdown Timer */}
                <CountdownTimer />
            </div>
        </section>
    );
};

// Countdown Timer Component
const CountdownTimer: React.FC = () => {
    const istOffsetMs = 5.5 * 60 * 60 * 1000;
    // Fixed IST times so the switch happens exactly at 11:00 AM IST for all visitors.
    const hackathonStartMs = Date.UTC(2026, 2, 7, 11, 0, 0) - istOffsetMs;
    const hackathonEndMs = Date.UTC(2026, 2, 8, 11, 0, 0) - istOffsetMs;
    const forcedMode = (() => {
        const fromSearch = new URLSearchParams(window.location.search).get('timerMode');
        if (fromSearch) return fromSearch;

        const hash = window.location.hash || '';
        const hashQueryIndex = hash.indexOf('?');
        if (hashQueryIndex === -1) return null;

        const hashQuery = hash.slice(hashQueryIndex + 1);
        return new URLSearchParams(hashQuery).get('timerMode');
    })();

    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });
    const [timerMode, setTimerMode] = useState<'countdown' | 'elapsed' | 'ended'>('countdown');

    useEffect(() => {
        const calculateTimeLeft = () => {
            const nowMs = Date.now();

            if (forcedMode === 'countdown') {
                const difference = Math.max(0, hackathonStartMs - nowMs);
                setTimerMode('countdown');
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
                return false;
            }

            if (forcedMode === 'elapsed') {
                const elapsed = Math.max(0, nowMs - hackathonStartMs);
                setTimerMode('elapsed');
                setTimeLeft({
                    days: Math.floor(elapsed / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((elapsed / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((elapsed / 1000 / 60) % 60),
                    seconds: Math.floor((elapsed / 1000) % 60)
                });
                return false;
            }

            if (forcedMode === 'ended') {
                setTimerMode('ended');
                setTimeLeft({ days: 1, hours: 0, minutes: 0, seconds: 0 });
                return true;
            }

            if (nowMs < hackathonStartMs) {
                const difference = hackathonStartMs - nowMs;
                setTimerMode('countdown');
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
                return false;
            }

            if (nowMs < hackathonEndMs) {
                const elapsed = nowMs - hackathonStartMs;
                setTimerMode('elapsed');
                setTimeLeft({
                    days: Math.floor(elapsed / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((elapsed / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((elapsed / 1000 / 60) % 60),
                    seconds: Math.floor((elapsed / 1000) % 60)
                });
                return false;
            }

            setTimerMode('ended');
            setTimeLeft({
                days: 1,
                hours: 0,
                minutes: 0,
                seconds: 0
            });
            return true;
        };

        calculateTimeLeft();
        const timer = setInterval(() => {
            const ended = calculateTimeLeft();
            if (ended) clearInterval(timer);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const timeUnits = [
        { value: timeLeft.days, label: 'Days' },
        { value: timeLeft.hours, label: 'Hours' },
        { value: timeLeft.minutes, label: 'Minutes' },
        { value: timeLeft.seconds, label: 'Seconds' }
    ];
    const periodMessage =
        timerMode === 'countdown'
            ? 'Countdown to kickoff on March 7, 2026 at 11:00 AM IST.'
            : timerMode === 'elapsed'
                ? 'Welcome SandBox v2.0. The showdown has begun. Prove you are the best hacker in this Sandbox. All the best to all the participants.'
                : 'Submissions to Sandbox v2.0 have been closed! See you again next time.';

    return (
        <div className="mt-16 text-center">
            <h3
                className={`text-2xl md:text-3xl font-black uppercase mb-6 inline-block px-4 py-2 ${timerMode === 'countdown' ? 'bg-black text-white' : 'bg-[#2596be] text-white'
                    }`}
            >
                {timerMode === 'countdown'
                    ? '🚀 Hackathon Starts In'
                    : timerMode === 'elapsed'
                        ? 'Welcome To SandBox v2.0'
                        : '📩 Submission Window Closed'}
            </h3>
            <p
                className={`max-w-3xl mx-auto mb-6 font-bold border-2 border-black px-4 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${timerMode === 'countdown' ? 'bg-white text-gray-700' : timerMode === 'elapsed' ? 'bg-[#d9f0fb] text-[#1a365d]' : 'bg-green-100 text-green-900'
                    }`}
            >
                {periodMessage}
            </p>
            <div className="flex justify-center gap-3 md:gap-6 flex-wrap">
                {timeUnits.map((unit, i) => (
                    <div key={i} className="bg-white border-4 border-black p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] min-w-[80px] md:min-w-[120px]">
                        <div className={`text-3xl md:text-5xl font-black ${timerMode === 'countdown' ? 'text-[#FFDE59]' : 'text-[#2596be]'}`}>
                            {String(unit.value).padStart(2, '0')}
                        </div>
                        <div className="text-xs md:text-sm font-black uppercase mt-1 text-gray-600">
                            {unit.label}
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-6 font-bold text-gray-600">
                Start: March 7, 2026, 11:00 AM IST | End: March 8, 2026, 11:00 AM IST
            </p>

            {/* Detailed Schedule */}
            <div className="mt-16 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Day 1 */}
                <div className="bg-[#E0F2FE] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
                    <h4 className="text-xl md:text-2xl font-black uppercase text-center mb-1 text-[#1a365d]">SandBox</h4>
                    <p className="text-center font-black text-lg mb-4 text-[#1a365d]">
                        Day 1: <span className="text-[#2596be]">MAR 7 '26</span>
                    </p>
                    <div className="border-t-2 border-[#1a365d]/30 pt-4 space-y-2">
                        {[
                            { activity: 'Registration', time: '9:00 AM' },
                            { activity: 'Opening Ceremony', time: '10:00 AM' },
                            { activity: 'Hacking Begins', time: '11:00 AM' },
                            { activity: 'Lunch', time: '2:30 PM' },
                            { activity: 'First Round of Mentoring', time: '5:00 PM' },
                            { activity: 'Evening Snacks', time: '6:00 PM' },
                            { activity: 'Initial Evaluation', time: '7:00 PM' },
                            { activity: 'Dinner', time: '9:00 PM' },
                            { activity: 'Midnight Activity', time: '12:00 AM' },
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between text-sm font-medium text-[#1a365d]">
                                <span>{item.activity}</span>
                                <span className="font-bold">{item.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Day 2 */}
                <div className="bg-[#E0F2FE] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
                    <h4 className="text-xl md:text-2xl font-black uppercase text-center mb-1 text-[#1a365d]">SandBox</h4>
                    <p className="text-center font-black text-lg mb-4 text-[#1a365d]">
                        Day 2: <span className="text-[#2596be]">MAR 8 '26</span>
                    </p>
                    <div className="border-t-2 border-[#1a365d]/30 pt-4 space-y-2">
                        {[
                            { activity: 'Breakfast', time: '7:00 AM' },
                            { activity: 'Second Round of Mentoring', time: '8:00 AM' },
                            { activity: 'Hacking Ends', time: '11:00 AM' },
                            { activity: 'Project Submission', time: '11:30 AM' },
                            { activity: 'Final Evaluation', time: '12:00 PM' },
                            { activity: 'Lunch', time: '1:00 PM' },
                            { activity: 'Judging & Demos', time: '2:00 PM' },
                            { activity: 'Closing Ceremony', time: '3:00 PM' },
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between text-sm font-medium text-[#1a365d]">
                                <span>{item.activity}</span>
                                <span className="font-bold">{item.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Schedule;

