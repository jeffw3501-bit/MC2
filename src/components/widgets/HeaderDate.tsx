"use client";

import { useEffect, useState } from 'react';

export function HeaderDate() {
    const [date, setDate] = useState<Date | null>(null);

    useEffect(() => {
        setDate(new Date());
        const timer = setInterval(() => {
            setDate(new Date());
        }, 60000); // Update every minute

        return () => clearInterval(timer);
    }, []);

    if (!date) return null;

    return (
        <p className="text-slate-200 text-xs md:text-sm font-medium mt-1 uppercase tracking-widest opacity-80">
            {date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
    );
}
