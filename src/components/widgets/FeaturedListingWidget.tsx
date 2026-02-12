"use client";

import { Home, ExternalLink } from "lucide-react";

interface FeaturedListingWidgetProps {
    title?: string;
    price?: string;
    address?: string;
    imageUrl?: string;
    linkUrl?: string;
    provider?: string;
}

export function FeaturedListingWidget({
    title = "Featured Listing",
    price = "$0",
    address = "123 Main St",
    imageUrl,
    linkUrl = "#",
    provider = "MC2 Properties"
}: FeaturedListingWidgetProps) {
    return (
        <div className="flex h-full flex-col rounded-xl bg-slate-900/80 p-0 shadow-lg backdrop-blur-md border border-slate-700 overflow-hidden group relative">
            {/* Background Image Layer */}
            {imageUrl && (
                <div className="absolute inset-0 z-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={imageUrl}
                        alt={title}
                        className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                </div>
            )}

            <div className="relative z-10 flex flex-col h-full p-4">
                <div className="flex items-center gap-2 mb-auto">
                    <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm">
                        <Home className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200 bg-blue-900/50 px-2 py-0.5 rounded-full backdrop-blur-sm">
                        {provider} Feature
                    </span>
                </div>

                <div className="mt-4">
                    <h3 className="text-2xl font-bold text-white tracking-tight">{price}</h3>
                    <p className="text-sm font-medium text-slate-200 leading-tight mt-1">{address}</p>
                </div>

                <a
                    href={linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 hover:text-white text-slate-200 text-xs font-bold py-2 rounded-lg backdrop-blur-sm transition-all border border-white/10"
                >
                    View Listing <ExternalLink className="h-3 w-3" />
                </a>
            </div>
        </div>
    );
}
