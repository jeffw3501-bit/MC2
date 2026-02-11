"use client";

import { useEffect, useState } from "react";
import { Newspaper } from "lucide-react";

interface NewsItem {
    id: string;
    title: string;
    source: string;
    time: string;
}

const MOCK_NEWS = [
    { id: "1", title: "Local High School Wins State Championship", source: "Community News", time: "2h ago" },
    { id: "2", title: "New Public Park Opens Downtown", source: "City Gazette", time: "4h ago" },
    { id: "3", title: "Weekly Farmers Market Returns This Saturday", source: "Events Weekly", time: "5h ago" },
    { id: "4", title: "Traffic Alert: Main Street Construction Update", source: "Traffic Watch", time: "6h ago" },
];

export function NewsTickerWidget() {
    const [news, setNews] = useState<NewsItem[]>([]);

    useEffect(() => {
        // In real app, fetch RSS based on zip
        setNews(MOCK_NEWS);
    }, []);

    return (
        <div className="flex h-full flex-col rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                <Newspaper className="h-5 w-5 text-blue-600" />
                <h3 className="font-bold text-slate-800">Latest Headlines</h3>
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                {news.map((item) => (
                    <div key={item.id} className="group cursor-pointer">
                        <h4 className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                            {item.title}
                        </h4>
                        <div className="flex justify-between mt-1">
                            <span className="text-xs text-slate-500">{item.source}</span>
                            <span className="text-xs text-slate-400">{item.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
