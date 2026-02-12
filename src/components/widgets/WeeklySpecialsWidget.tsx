"use client";

import { Utensils } from "lucide-react";

interface SpecialItem {
    name: string;
    special: string;
    url: string;
    day: string; // "Monday", "Tuesday", etc.
}

interface WeeklySpecialsWidgetProps {
    items?: SpecialItem[];
}

const DEFAULT_ITEMS: SpecialItem[] = [
    { day: "Monday", name: "The Olde Town Pub", special: "Burger Night", url: "#" },
    { day: "Tuesday", name: "Main St. Pizza", special: "2 Large for $20", url: "#" },
    { day: "Wednesday", name: "Riverside Bistro", special: "Happy Hour 4-6", url: "#" },
    { day: "Thursday", name: "Coffee Corner", special: "Free Pastry w/ Latte", url: "#" },
    { day: "Friday", name: "Fish House", special: "Fish & Chips", url: "#" },
    { day: "Saturday", name: "Brunch Spot", special: "Bottomless Mimosas", url: "#" },
    { day: "Sunday", name: "Sunday Roast", special: "All Day Roast", url: "#" },
];

export function WeeklySpecialsWidget({ items = DEFAULT_ITEMS }: WeeklySpecialsWidgetProps) {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const fullDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    // Filter for today's specials
    const todaysSpecials = items.filter(item => item.day === today);

    // Fallback if no specials for today
    const displayItems = todaysSpecials.length > 0 ? todaysSpecials : [{ name: "Check back tomorrow!", special: "No specials listed today.", url: "#", day: today }];

    return (
        <div className="flex h-full flex-col rounded-xl bg-orange-50/90 p-4 shadow-lg backdrop-blur-sm border border-orange-100">
            <div className="flex items-center gap-2 mb-3 border-b border-orange-200/50 pb-2">
                <Utensils className="h-5 w-5 text-orange-600" />
                <div className="flex flex-col">
                    <h3 className="font-bold text-orange-900 leading-none">Weekly Specials</h3>
                    <span className="text-[10px] font-bold text-orange-700/70 uppercase tracking-widest">{fullDate}</span>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-orange-200">
                {displayItems.map((item, idx) => (
                    <a
                        key={idx}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-lg bg-white p-3 shadow-sm border border-orange-100 hover:shadow-md hover:border-orange-300 transition-all group"
                    >
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-1">
                                {item.name}
                            </span>
                            <span className="text-sm font-medium text-slate-800 group-hover:text-orange-900 transition-colors">
                                {item.special}
                            </span>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}
