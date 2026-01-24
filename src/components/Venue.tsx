import React from 'react';
import { MapPin, Bus, Train, Plane } from 'lucide-react';

const Venue: React.FC = () => {
    return (
        <section id="venue" className="py-20 bg-[#fffbeb] border-t-4 border-black">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Section Title */}
                <div className="mb-12">
                    <h2 className="inline-block text-4xl md:text-6xl font-black uppercase tracking-tighter transform -rotate-1">
                        <span className="bg-[#FFDE59] px-6 py-2 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                            Venue
                        </span>
                    </h2>
                </div>

                {/* Main Content Box */}
                <div className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-4 md:p-8 flex flex-col lg:flex-row gap-8">

                    {/* Map Area */}
                    <div className="w-full lg:w-1/2 min-h-[300px] md:min-h-[400px] border-4 border-black relative">
                        {/* Placeholder for Map - Using an iframe for real Google Maps would be better, but image for now as per request/screenshot */}
                        <iframe
                            src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Dayananda%20Sagar%20College%20of%20Engineering%20Bengaluru&t=&z=15&ie=UTF8&iwloc=B&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 w-full h-full object-cover"
                            title="DSCE Map"
                        ></iframe>
                    </div>

                    {/* Info Area */}
                    <div className="w-full lg:w-1/2 flex flex-col space-y-8">

                        {/* Address Header */}
                        <div>
                            <h3 className="text-3xl font-black mb-4">Dayananda Sagar College of Engineering</h3>
                            <p className="text-xl font-bold text-gray-700 leading-relaxed mb-4">
                                Shavige Malleshwara Hills, Kumaraswamy Layout,<br />
                                Bengaluru, Karnataka 560078
                            </p>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Dayananda+Sagar+College+of+Engineering+Bengaluru"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-[#FF9F1C] font-black text-lg hover:underline decoration-2 underline-offset-4"
                            >
                                <MapPin size={24} />
                                Open in Google Maps
                            </a>
                        </div>

                        {/* Getting There */}
                        <div>
                            <h4 className="text-2xl font-black mb-6 border-b-4 border-black inline-block pb-1">Getting There</h4>

                            <div className="space-y-4">
                                {/* Bus Card */}
                                <div className="border-2 border-black p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-purple-100 border-2 border-black rounded-none">
                                            <Bus size={24} className="text-purple-600" />
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg mb-2">Bus</h5>
                                            <ul className="list-disc list-inside space-y-1 font-medium text-sm md:text-base">
                                                <li><strong>15E, 15G, 210</strong> From Majestic / KR Market to Dayananda Sagar College</li>
                                                <li><strong>600F, 600C:</strong> From Electronic City</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* Metro Card */}
                                <div className="border-2 border-black p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-green-100 border-2 border-black rounded-none">
                                            <Train size={24} className="text-green-600" />
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg mb-2">Metro</h5>
                                            <ul className="list-disc list-inside space-y-1 font-medium text-sm md:text-base">
                                                <li><strong>Green Line:</strong> Alight at Banashankari, then take bus/auto</li>
                                                <li><strong>Purple Line:</strong> Change at Majestic for Green Line</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* Airport Card */}
                                <div className="border-2 border-black p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-blue-100 border-2 border-black rounded-none">
                                            <Plane size={24} className="text-blue-600" />
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg mb-2">Airport</h5>
                                            <ul className="list-disc list-inside space-y-1 font-medium text-sm md:text-base">
                                                <li><strong>KIA-5:</strong> To Banashankari</li>
                                                <li><strong>KIA-9:</strong> To Majestic</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Get in Touch */}
                        <div>
                            <h4 className="text-2xl font-black mb-6 border-b-4 border-black inline-block pb-1">Get in Touch</h4>
                            <div className="space-y-4">
                                <div className="border-2 border-black p-4 hover:bg-gray-50 transition-colors">
                                    <h5 className="font-black text-lg mb-1">Samarth BC</h5>
                                    <p className="font-medium flex items-center gap-2">
                                        <span className="font-bold">Phone:</span> +91 91138 31425
                                    </p>
                                </div>
                                <div className="border-2 border-black p-4 hover:bg-gray-50 transition-colors">
                                    <h5 className="font-black text-lg mb-1">Kanishk Singh</h5>
                                    <p className="font-medium flex items-center gap-2">
                                        <span className="font-bold">Phone:</span> +91 83181 69851
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Venue;
