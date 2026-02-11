"use client";

import { Calendar } from "lucide-react";

interface LocalEventsWidgetProps {
    calendarUrl?: string;
}

export function LocalEventsWidget({ calendarUrl }: LocalEventsWidgetProps) {
    // Mock data for now, in real app we'd scrape/fetch from calendarUrl
    const events = [
        { date: "Fri, Oct 25", title: "Pumpkin Patch Festival", time: "10:00 AM" },
        { date: "Sat, Oct 26", title: "Downtown Farmers Market", time: "8:00 AM" },
        { date: "Sun, Oct 27", title: "Jazz in the Park", time: "2:00 PM" },
        { date: "Wed, Oct 30", title: "Library Story Time", time: "10:30 AM" },
    ];

    return (
        <div className="flex h-full flex-col rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                <Calendar className="h-5 w-5 text-red-500" />
                <h3 className="font-bold text-slate-800">Community Events</h3>
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin scrollbar-thumb-slate-200">
                {events.map((event, idx) => (
                    <div key={idx} className="flex gap-3 group cursor-pointer hover:bg-slate-50 p-1 rounded transition-colors">
                        <div className="flex flex-col items-center justify-center bg-red-100 text-red-700 rounded-md px-2 py-1 min-w-[3.5rem]">
                            <span className="text-[10px] font-bold uppercase">{event.date.split(',')[0]}</span>
                            <span className="text-lg font-bold leading-none">{event.date.split(' ')[2]}</span>
                        </div>
                        <div className="flex flex-col justify-center">
                            <h4 className="text-sm font-semibold text-slate-900 leading-tight group-hover:text-red-600 transition-colors">
                                {event.title}
                            </h4>
                            <span className="text-xs text-slate-500">{event.time}</span>
                        </div>
                    </div>
                ))}
            </div>
            {calendarUrl && (
                <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className="mt-3 text-xs text-center text-blue-600 hover:underline font-medium block">
                    View Full Calendar →
                </a>
            )}
        </div>
    );
}
