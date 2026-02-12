"use client";

import { useSearchParams } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DashboardGrid } from "@/components/engine/DashboardGrid";
import { DashboardConfig } from "@/types/dashboard";
import { Suspense } from "react";
import { HeaderDate } from "@/components/widgets/HeaderDate";

function DashboardContent() {
    const searchParams = useSearchParams();

    const configParam = searchParams.get("config");

    let demoConfig: DashboardConfig;

    if (configParam) {
        try {
            const decoded = atob(configParam);
            demoConfig = JSON.parse(decoded);
        } catch (e) {
            console.error("Failed to parse config from URL", e);
            // Fallback to error or default
            demoConfig = {
                id: "error",
                communityName: "Error Loading Config",
                zipCode: "00000",
                theme: "default",
                widgets: []
            };
        }
    } else {
        // Legacy/Demo Mode Logic
        const zipCodeParam = searchParams.get("zip") || "80016";
        const titleParams = searchParams.get("title");

        // Default to Aurora 80016 if no title provided
        const communityName = titleParams || (zipCodeParam === "80016" ? "Aurora" : "Community");

        // Robust Demo Config for 80016
        demoConfig = {
            id: "demo-aurora-80016",
            communityName: communityName,
            zipCode: zipCodeParam,
            backgroundImageUrl: "https://dlajgvw9htjpb.cloudfront.net/cms/d66646a7-0b0a-44fc-b432-46407fb3f985/2282446/-7287908860828249403.jpg", // Featured Listing Background
            contactEmail: "info@mc2propertiescolorado.com",
            headerSponsor: {
                name: "MC2 Properties",
                logoUrl: "https://mc2propertiescolorado.com/wp-content/uploads/2021/04/MC2-Logo-Horizontal-Color.png",
                linkUrl: "https://mc2propertiescolorado.com",
                tagline: "Your local real estate experts and neighbors"
            },
            theme: "glass",
            widgets: [
                // Row 1: Clock (Medium), Weather (Small), Base Status (Small)
                { id: "clock-main", type: "clock", size: "medium" },
                { id: "weather-main", type: "weather", size: "small", settings: { zipCode: "80016" } },
                {
                    id: "status-main",
                    type: "base-status",
                    size: "small",
                    settings: { baseName: "Cherry Creek Schools", status: "Open", message: "Normal Schedule", link: "https://www.cherrycreekschools.org/" }
                },

                // Row 2: News Ticker (Large), Events (Medium)
                { id: "news-feed", type: "news", size: "large" },
                {
                    id: "events-main",
                    type: "events",
                    size: "medium",
                    settings: { calendarUrl: "https://www.auroragov.org/things_to_do/events" }
                },

                // Row 3: Traffic Cams (2 Small), Specials (Medium)
                {
                    id: "traffic-1",
                    type: "traffic-cam",
                    size: "small",
                    settings: { location: "E-470 & Gartrell", imageUrl: "https://www.cotrip.org/images/cameras/CDOT/470E009.65.jpg" }
                },
                {
                    id: "traffic-2",
                    type: "traffic-cam",
                    size: "small",
                    settings: { location: "Parker Rd & Arapahoe", imageUrl: "https://www.cotrip.org/images/cameras/CDOT/083N006.10.jpg" }
                },
                {
                    id: "specials-main",
                    type: "specials",
                    size: "medium",
                    settings: {
                        items: [
                            { name: "Heritage Cafe - Kids Eat Free Tue", url: "https://img1.wsimg.com/isteam/ip/9d6ee24e-4f30-466d-926c-d2c700388d08/Menu%202024.jpg" },
                            { name: "Southlands - Summer Concerts", url: "https://www.shopsouthlands.com/" },
                            { name: "Bentley's Pet Stuff - 20% Off", url: "#" },
                            { name: "Legends Coffee - Happy Hour", url: "#" }
                        ]
                    }
                },

                // Row 4: Community Board (Medium - Branding), Trash (Small), Fuel (Small)
                {
                    id: "mc2-branding",
                    type: "community-board",
                    size: "medium",
                    settings: {
                        advertiserName: "MC2 Properties",
                        bannerUrl: "https://mc2propertiescolorado.com/wp-content/uploads/2021/04/MC2-Logo-Horizontal-Color.png", // Attempting to guess logo or use placeholder if not found. Using text fallback if image breaks.
                        linkUrl: "https://mc2propertiescolorado.com"
                    }
                },
                {
                    id: "trash-main",
                    type: "trash",
                    size: "small",
                    settings: { provider: "Waste Management", trashDay: "Wednesday", recycleDay: "Wednesday", scheduleUrl: "https://www.wm.com" }
                },
                { id: "fuel-main", type: "fuel", size: "small", settings: { zipCode: "80016" } },

                // Row 5: Featured Listing (Medium), Contact (Small)
                {
                    id: "featured-listing",
                    type: "featured-listing",
                    size: "medium",
                    settings: {
                        title: "23451 E Rockinghorse Parkway",
                        address: "23451 E Rockinghorse Parkway, Aurora, CO 80016",
                        price: "$1,075,000",
                        imageUrl: "https://dlajgvw9htjpb.cloudfront.net/cms/d66646a7-0b0a-44fc-b432-46407fb3f985/2282446/-7287908860828249403.jpg",
                        linkUrl: "https://mc2propertiescolorado.com/properties/23451-e-rockinghorse-parkway-aurora-co-us-80016-rec2282446"
                    }
                },
                { id: "contact-main", type: "contact", size: "medium", settings: { email: "info@mc2propertiescolorado.com" } },
            ]
        };
    }


    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
            {/* Background - fixed and covered */}
            <div className="fixed inset-0 z-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={demoConfig.backgroundImageUrl}
                    alt="Background"
                    className="h-full w-full object-cover opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/30" />
            </div>

            <div className="flex h-screen flex-col overflow-hidden relative z-10">
                {/* Header */}
                <header className="border-b border-white/10 bg-slate-900/40 backdrop-blur-md z-10">
                    <div className="mx-auto max-w-7xl px-4 md:px-8 py-4 flex flex-col md:flex-row h-auto md:h-24 items-center justify-between gap-4">
                        <div className="bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-6 shadow-xl w-full md:w-auto text-center md:text-left">
                            <h1 className="text-xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-cyan-200 to-white drop-shadow-sm tracking-tight leading-tight">
                                {demoConfig.communityName} Now
                            </h1>
                            <p className="text-slate-200 text-xs md:text-sm font-medium mt-1 tracking-wide opacity-90">Your Live Community Dashboard</p>
                            <div className="mt-2 flex items-center justify-center md:justify-start gap-2 text-slate-400 text-[10px] font-medium uppercase tracking-widest">
                                <HeaderDate />
                            </div>
                        </div>
                        {/* Sponsor Branding */}
                        {demoConfig.headerSponsor && (
                            <div className="bg-white/95 backdrop-blur-md border border-blue-100 rounded-xl p-3 shadow-lg max-w-sm flex items-center gap-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={demoConfig.headerSponsor.logoUrl}
                                    alt={demoConfig.headerSponsor.name}
                                    className="h-10 w-auto object-contain"
                                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Brought to you by</span>
                                    <a href={demoConfig.headerSponsor.linkUrl} target="_blank" className="text-sm font-bold text-slate-800 hover:text-blue-600 transition-colors">
                                        {demoConfig.headerSponsor.name}
                                    </a>
                                    {demoConfig.headerSponsor.tagline && (
                                        <span className="text-[9px] text-slate-400 leading-tight">{demoConfig.headerSponsor.tagline}</span>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
                    <div className="mx-auto max-w-7xl">
                        <DashboardGrid config={demoConfig} />
                    </div>
                    <footer className="mt-12 text-center text-xs text-slate-500 pb-4">
                        Powered by CommuniDash • {new Date().getFullYear()} • <a href={`mailto:${demoConfig.contactEmail || '#'}`} className="hover:text-blue-400 underline">Contact Us</a>
                    </footer>
                </main>
            </div>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center text-white">Loading dashboard...</div>}>
            <DashboardContent />
        </Suspense>
    )
}
