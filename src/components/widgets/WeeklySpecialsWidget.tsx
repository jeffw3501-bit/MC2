"use client";

import { Utensils } from "lucide-react";

interface SpecialItem {
    name: string;
    url: string;
}

interface WeeklySpecialsWidgetProps {
    items?: SpecialItem[];
}

const DEFAULT_ITEMS: SpecialItem[] = [
    { name: "The Olde Town Pub - Burger Night", url: "#" },
    { name: "Main St. Pizza - 2 Large for $20", url: "#" },
    { name: "Riverside Bistro - Happy Hour 4-6", url: "#" },
    { name: "Coffee Corner - Free Pastry w/ Latte", url: "#" },
];

export function WeeklySpecialsWidget({ items = DEFAULT_ITEMS }: WeeklySpecialsWidgetProps) {
    return (
        <div className="flex h-full flex-col rounded-xl bg-orange-50/90 p-4 shadow-lg backdrop-blur-sm border border-orange-100">
            <div className="flex items-center gap-2 mb-3 border-b border-orange-200/50 pb-2">
                <Utensils className="h-5 w-5 text-orange-600" />
                <h3 className="font-bold text-orange-900">Weekly Specials</h3>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-orange-200">
                {items.map((item, idx) => (
                    <a
                        key={idx}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-lg bg-white p-3 shadow-sm border border-orange-100 hover:shadow-md hover:border-orange-300 transition-all group"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-800 group-hover:text-orange-700 transition-colors">
                                {item.name}
                            </span>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}
