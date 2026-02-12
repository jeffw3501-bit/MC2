"use client";

import { CloudSun, CloudRain, Wind, ThermometerSun } from "lucide-react";

interface WeatherWidgetProps {
    zipCode?: string;
}

export function WeatherWidget({ zipCode }: WeatherWidgetProps) {
    // Mock Data for now
    const currentTemp = 72;
    const condition = "Partly Cloudy";
    const high = 78;
    const low = 62;

    const activities = [
        { time: "Now", temp: 72, icon: CloudSun, label: "Great for Walk" },
        { time: "1h", temp: 74, icon: CloudSun, label: "Ideal" },
        { time: "2h", temp: 71, icon: CloudRain, label: "Shower Likely" },
    ];

    return (
        <div className="flex h-full flex-col font-sans text-white">
            {/* Main Weather Card */}
            <div className="flex-1 rounded-xl bg-gradient-to-br from-blue-500/80 to-blue-700/80 p-4 shadow-lg backdrop-blur-md border border-white/10 mb-2 relative overflow-hidden">
                <div className="relative z-10 flex justify-between items-start">
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-blue-100">Weather • {zipCode}</h3>
                        <div className="flex items-center mt-1">
                            <span className="text-4xl font-bold tracking-tighter">{currentTemp}°</span>
                            <CloudSun className="h-8 w-8 ml-3 text-yellow-300" />
                        </div>
                        <p className="text-sm font-medium text-blue-50 mt-1">{condition}</p>
                        <p className="text-xs text-blue-200 mt-0.5">H: {high}° L: {low}°</p>
                    </div>
                </div>
            </div>

            {/* Next 60-min Activity Forecast */}
            <div className="rounded-xl bg-slate-900/60 p-4 shadow-lg backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                    <ThermometerSun className="h-4 w-4 text-orange-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Outdoor Activity Forecast - your weather for the next 60 minutes</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {activities.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center bg-white/5 rounded-lg p-2 text-center">
                            <span className="text-[10px] text-slate-400 font-medium mb-1">{item.time}</span>
                            <item.icon className="h-4 w-4 text-white mb-1" />
                            <span className="text-xs font-bold">{item.temp}°</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
