"use client";

import { Megaphone } from "lucide-react";

interface CommunityBoardWidgetProps {
    advertiserName?: string;
    bannerUrl?: string;
    linkUrl?: string;
}

export function CommunityBoardWidget({
    advertiserName = "Your Business Here",
    bannerUrl,
    linkUrl = "#"
}: CommunityBoardWidgetProps) {
    return (
        <div className="flex h-full flex-col rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-2">
                <Megaphone className="h-5 w-5 text-purple-600" />
                <h3 className="font-bold text-slate-800">Community Board</h3>
            </div>
            <a
                href={linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 relative rounded-lg overflow-hidden group border border-slate-100 bg-slate-50 flex items-center justify-center"
            >
                {bannerUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={bannerUrl}
                        alt={advertiserName}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="text-center p-4">
                        <p className="text-sm font-bold text-slate-400">Place Your Ad Here</p>
                        <p className="text-xs text-slate-300 mt-1">Support Local Community</p>
                    </div>
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-sm font-bold bg-black/50 px-3 py-1 rounded-full backdrop-blur-md">
                        Visit Website
                    </span>
                </div>
            </a>
            <p className="text-[10px] text-center text-slate-400 mt-2 uppercase tracking-wide">
                Sponsored by {advertiserName}
            </p>
        </div>
    );
}
