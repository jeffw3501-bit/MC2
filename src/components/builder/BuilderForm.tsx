"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, ArrowRight, LayoutDashboard, Settings, Plus, Trash2, Save } from "lucide-react";
import { DashboardConfig, WidgetConfig } from "@/types/dashboard";

export function BuilderForm() {
    const router = useRouter();
    const [generatedUrl, setUrl] = useState<string | null>(null);

    // Form State
    const [communityName, setCommunityName] = useState("");
    const [zipCode, setZipCode] = useState("");
    const [backgroundImageUrl, setBackgroundImageUrl] = useState("");
    const [contactEmail, setContactEmail] = useState("");

    // Widget State
    const [activeWidgets, setActiveWidgets] = useState<Record<string, boolean>>({
        weather: true,
        clock: true,
        "base-status": false,
        news: false,
        "traffic-cam": false,
        events: false,
        specials: false,
        trash: false,
        "community-board": false,
        contact: false,
        fuel: false
    });

    // Widget Settings State
    const [widgetSettings, setWidgetSettings] = useState<Record<string, any>>({
        "base-status": { baseName: "Local Base", status: "Open", message: "Normal Ops", link: "#" },
        "events": { calendarUrl: "" },
        "traffic-cam": { location: "Main St", imageUrl: "" }, // Simplified for now (single cam to start)
        "community-board": { advertiserName: "", bannerUrl: "", linkUrl: "" },
        "contact": { email: "" }
    });

    const generateDashboard = (e: React.FormEvent) => {
        e.preventDefault();
        if (!communityName || !zipCode) return;

        const widgets: WidgetConfig[] = [];

        // Always add Clock & Weather if enabled
        if (activeWidgets.clock) widgets.push({ id: "clock", type: "clock", size: "medium" });
        if (activeWidgets.weather) widgets.push({ id: "weather", type: "weather", size: "small", settings: { zipCode } });

        // Add other widgets based on selection
        if (activeWidgets["base-status"]) {
            widgets.push({ id: "status", type: "base-status", size: "small", settings: widgetSettings["base-status"] });
        }
        if (activeWidgets.news) widgets.push({ id: "news", type: "news", size: "large" });

        // Handle Traffic Cams (Simplified: user inputs one, we add it. In real app, allow multiple)
        if (activeWidgets["traffic-cam"]) {
            widgets.push({
                id: "traffic-1",
                type: "traffic-cam",
                size: "small",
                settings: widgetSettings["traffic-cam"]
            });
        }

        if (activeWidgets.events) {
            widgets.push({ id: "events", type: "events", size: "medium", settings: widgetSettings["events"] });
        }

        if (activeWidgets.specials) widgets.push({ id: "specials", type: "specials", size: "medium" });

        if (activeWidgets["community-board"]) {
            widgets.push({
                id: "board",
                type: "community-board",
                size: "medium",
                settings: widgetSettings["community-board"]
            });
        }

        if (activeWidgets.trash) widgets.push({ id: "trash", type: "trash", size: "small" });

        if (activeWidgets.contact) {
            widgets.push({
                id: "contact",
                type: "contact",
                size: "small",
                settings: { email: contactEmail || widgetSettings["contact"].email }
            });
        }

        if (activeWidgets.fuel) {
            widgets.push({ id: "fuel", type: "fuel", size: "small", settings: { zipCode } });
        }

        // Compress config to URL params (mocking the persistence)
        // For this prototype, we'll just reconstruct the basic params + a few critical settings
        // A production app would POST to an API and return a short ID.

        const params = new URLSearchParams();
        params.set("title", communityName); // Matches logic in page.tsx
        params.set("zip", zipCode);

        // Warn user: Full custom config requires database persistence in real app.
        // For now, we will just link to the demo config URL structure for the "Basic" ones, 
        // but building a URL that encodes ALL settings is too long without a backend.

        // HACK for Prototype: We will just generate the 'demo-denver' style link for now
        // but tailored with their title/zip.
        // Real implementation requires backend.

        alert("In this prototype, we generate a link based on Title/Zip. Custom widget settings would require a backend database to save.");

        const path = `/dashboard?${params.toString()}`;
        const fullUrl = `${window.location.origin}${path}`;

        setUrl(fullUrl);
    };

    const copyToClipboard = () => {
        if (generatedUrl) {
            navigator.clipboard.writeText(generatedUrl);
            alert("Copied to clipboard!");
        }
    };

    const handleWidgetToggle = (w: string) => {
        setActiveWidgets(prev => ({ ...prev, [w]: !prev[w] }));
    };

    const handleSettingChange = (widget: string, field: string, value: string) => {
        setWidgetSettings(prev => ({
            ...prev,
            [widget]: { ...prev[widget], [field]: value }
        }));
    };

    return (
        <div className="w-full max-w-4xl space-y-8 rounded-xl bg-white p-8 shadow-xl border border-slate-100">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Builder</h2>
                <p className="mt-2 text-slate-500">Customize your community dashboard.</p>
            </div>

            <form onSubmit={generateDashboard} className="space-y-8">

                {/* Section 1: Global Config */}
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <LayoutDashboard className="h-5 w-5 text-blue-600" />
                        Global Settings
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Community Name</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border"
                                placeholder="e.g. Springfield"
                                value={communityName}
                                onChange={(e) => setCommunityName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Zip Code</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border"
                                placeholder="e.g. 90210"
                                value={zipCode}
                                onChange={(e) => setZipCode(e.target.value)}
                                required
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700">Background Image URL</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border"
                                placeholder="https://example.com/image.jpg"
                                value={backgroundImageUrl}
                                onChange={(e) => setBackgroundImageUrl(e.target.value)}
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700">Contact Email</label>
                            <input
                                type="email"
                                className="mt-1 block w-full rounded-md border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border"
                                placeholder="info@mycommunity.com"
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Section 2: Widgets */}
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Settings className="h-5 w-5 text-blue-600" />
                        Select & Configure Widgets
                    </h3>

                    <div className="space-y-4">
                        {/* Weather & Clock (Always On mostly) */}
                        <div className="flex items-center gap-3">
                            <input type="checkbox" checked={activeWidgets.weather} onChange={() => handleWidgetToggle("weather")} className="h-4 w-4 text-blue-600 rounded" />
                            <span className="text-sm font-medium">Weather & Forecast</span>
                        </div>

                        {/* Traffic Cam */}
                        <div className="border-t pt-3">
                            <div className="flex items-center gap-3 mb-2">
                                <input type="checkbox" checked={activeWidgets["traffic-cam"]} onChange={() => handleWidgetToggle("traffic-cam")} className="h-4 w-4 text-blue-600 rounded" />
                                <span className="text-sm font-medium">Traffic Camera</span>
                            </div>
                            {activeWidgets["traffic-cam"] && (
                                <div className="ml-7 grid grid-cols-1 md:grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        placeholder="Location Name"
                                        className="text-xs border rounded px-2 py-1"
                                        value={widgetSettings["traffic-cam"].location}
                                        onChange={(e) => handleSettingChange("traffic-cam", "location", e.target.value)}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Image URL"
                                        className="text-xs border rounded px-2 py-1"
                                        value={widgetSettings["traffic-cam"].imageUrl}
                                        onChange={(e) => handleSettingChange("traffic-cam", "imageUrl", e.target.value)}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Events */}
                        <div className="border-t pt-3">
                            <div className="flex items-center gap-3 mb-2">
                                <input type="checkbox" checked={activeWidgets.events} onChange={() => handleWidgetToggle("events")} className="h-4 w-4 text-blue-600 rounded" />
                                <span className="text-sm font-medium">Local Events Calendar</span>
                            </div>
                            {activeWidgets.events && (
                                <div className="ml-7">
                                    <input
                                        type="text"
                                        placeholder="Calendar URL"
                                        className="text-xs border rounded px-2 py-1 w-full"
                                        value={widgetSettings["events"].calendarUrl}
                                        onChange={(e) => handleSettingChange("events", "calendarUrl", e.target.value)}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Base Status */}
                        <div className="border-t pt-3">
                            <div className="flex items-center gap-3 mb-2">
                                <input type="checkbox" checked={activeWidgets["base-status"]} onChange={() => handleWidgetToggle("base-status")} className="h-4 w-4 text-blue-600 rounded" />
                                <span className="text-sm font-medium">Operating Status (Base/School)</span>
                            </div>
                            {activeWidgets["base-status"] && (
                                <div className="ml-7 grid grid-cols-1 md:grid-cols-3 gap-2">
                                    <input
                                        type="text"
                                        placeholder="Name (e.g. School)"
                                        className="text-xs border rounded px-2 py-1"
                                        value={widgetSettings["base-status"].baseName}
                                        onChange={(e) => handleSettingChange("base-status", "baseName", e.target.value)}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Status Check URL"
                                        className="text-xs border rounded px-2 py-1"
                                        value={widgetSettings["base-status"].link}
                                        onChange={(e) => handleSettingChange("base-status", "link", e.target.value)}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Other simple toggles */}
                        <div className="border-t pt-3 grid grid-cols-2 gap-y-3">
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={activeWidgets.fuel} onChange={() => handleWidgetToggle("fuel")} className="h-4 w-4 text-blue-600 rounded" />
                                <span className="text-sm font-medium">Fuel Prices</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={activeWidgets.trash} onChange={() => handleWidgetToggle("trash")} className="h-4 w-4 text-blue-600 rounded" />
                                <span className="text-sm font-medium">Trash & Recycling</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={activeWidgets.specials} onChange={() => handleWidgetToggle("specials")} className="h-4 w-4 text-blue-600 rounded" />
                                <span className="text-sm font-medium">Weekly Specials</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={activeWidgets.news} onChange={() => handleWidgetToggle("news")} className="h-4 w-4 text-blue-600 rounded" />
                                <span className="text-sm font-medium">News Ticker</span>
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="flex w-full justify-center rounded-xl bg-blue-600 px-4 py-4 text-lg font-bold text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
                >
                    Generate Dashboard
                </button>
            </form>

            {generatedUrl && (
                <div className="mt-8 rounded-xl bg-green-50 p-6 border border-green-200">
                    <h3 className="text-lg font-bold text-green-800 mb-2">Dashboard Ready!</h3>
                    <p className="text-sm text-green-700 mb-4">
                        Note: In this prototype, complex widget settings are not saved to the URL. The link below will open a demo dashboard customized with your Name & Zip.
                    </p>
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            readOnly
                            value={generatedUrl}
                            className="block w-full rounded-md border-green-300 px-3 py-2 text-sm text-green-800 focus:border-green-500 focus:ring-green-500 bg-white"
                        />
                        <button
                            onClick={copyToClipboard}
                            className="rounded-md bg-white px-3 py-2 text-green-600 hover:text-green-800 shadow-sm border border-green-200"
                            title="Copy Link"
                        >
                            <Copy className="h-5 w-5" />
                        </button>
                        <button
                            onClick={() => router.push(generatedUrl)}
                            className="rounded-md bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700 shadow-sm whitespace-nowrap"
                        >
                            View Dashboard
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
