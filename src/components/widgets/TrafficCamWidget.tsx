"use client";

import { Video } from "lucide-react";

interface TrafficCamProps {
    location?: string;
    imageUrl?: string;
}

export function TrafficCamWidget({ location = "Main St & 1st Ave", imageUrl }: TrafficCamProps) {
    return (
        <div className="flex h-full flex-col overflow-hidden rounded-xl bg-slate-900 shadow-lg border border-slate-700">
            <div className="flex items-center justify-between bg-slate-800 px-3 py-2">
                <div className="flex items-center gap-2">
                    <Video className="h-4 w-4 text-red-500 animate-pulse" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Live Traffic</span>
                </div>
                <span className="text-xs text-slate-400 truncate max-w-[120px]">{location}</span>
            </div>
            <div className="relative flex-1 bg-black group">
                {imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={imageUrl}
                        alt={`Traffic Cam at ${location}`}
                        className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center text-slate-600">
                        <Video className="h-8 w-8 mb-2 opacity-50" />
                        <span className="text-xs uppercase tracking-widest">Signal Lost</span>
                    </div>
                )}
                <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded animate-pulse">
                    LIVE
                </div>
            </div>
        </div>
    );
}
