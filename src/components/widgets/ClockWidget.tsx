"use client";

import { useEffect, useState } from 'react';
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function ClockWidget() {
    const [time, setTime] = useState<Date | null>(null);

    useEffect(() => {
        setTime(new Date());
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (!time) return (
        <div className="flex h-full items-center justify-center rounded-xl bg-slate-900/50 p-4 text-white shadow-lg backdrop-blur-md border border-white/10">
            <Clock className="animate-pulse h-8 w-8 text-slate-400" />
        </div>
    );

    return (
        <div className="flex h-full flex-col items-center justify-center rounded-xl bg-slate-900/60 p-6 text-white shadow-xl backdrop-blur-md border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h2 className="text-5xl font-bold tracking-tight md:text-6xl tabular-nums relative z-10">
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </h2>
            <p className="mt-2 text-sm font-medium text-blue-200 uppercase tracking-widest relative z-10">
                {time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
        </div>
    );
}
