"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, LayoutDashboard, Settings, MapPin, Calendar, Megaphone, ShoppingBag, Trash2, Home, Fuel } from "lucide-react";
import { WidgetConfig } from "@/types/dashboard";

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
        clock: false, // Default off
        "base-status": false,
        news: false,
        "traffic-cam": false,
        events: false,
        specials: false,
        trash: false,
        "community-board": false,
        contact: false,
        fuel: false,
        "featured-listing": false
    });

    // Widget Settings State
    const [widgetSettings, setWidgetSettings] = useState<Record<string, any>>({
        "base-status": { baseName: "Local Base", status: "Open", message: "Normal Ops", link: "#" },
        "events": { calendarUrl: "" },
        "traffic-cam": { location: "Main St", imageUrl: "" },
        "community-board": { advertiserName: "", bannerUrl: "", linkUrl: "" },
        "contact": { email: "" },
        "featured-listing": { title: "Featured Home", price: "$0", address: "123 Main St", imageUrl: "", linkUrl: "", provider: "MC2 Properties" },
        "trash": { provider: "Waste Management", trashDay: "Tuesday", recycleDay: "Friday", scheduleUrl: "" },
        "specials": {
            items: [
                { day: "Monday", name: "Monday Place", special: "Special 1", url: "#" },
                { day: "Tuesday", name: "Tuesday Place", special: "Special 2", url: "#" },
                { day: "Wednesday", name: "Wednesday Place", special: "Special 3", url: "#" },
                { day: "Thursday", name: "Thursday Place", special: "Special 4", url: "#" },
                { day: "Friday", name: "Friday Place", special: "Special 5", url: "#" },
                { day: "Saturday", name: "Saturday Place", special: "Special 6", url: "#" },
                { day: "Sunday", name: "Sunday Place", special: "Special 7", url: "#" },
            ]
        }
    });

    // Header Sponsor State
    const [headerSponsor, setHeaderSponsor] = useState({
        enabled: false,
        name: "",
        logoUrl: "",
        linkUrl: "",
        tagline: ""
    });

    // Helper for simple setting changes
    const handleSChange = (widget: string, field: string, value: string) => {
        setWidgetSettings(prev => ({
            ...prev,
            [widget]: { ...prev[widget], [field]: value }
        }));
    };

    // Helper for specials (array based)
    const handleSpecialChange = (index: number, field: string, value: string) => {
        setWidgetSettings(prev => {
            const newItems = [...prev["specials"].items];
            newItems[index] = { ...newItems[index], [field]: value };
            return { ...prev, "specials": { items: newItems } };
        });
    };

    const generateDashboard = (e: React.FormEvent) => {
        e.preventDefault();
        if (!communityName || !zipCode) return;

        const widgets: WidgetConfig[] = [];

        // Always add Clock & Weather if enabled (or default)
        if (activeWidgets.clock) widgets.push({ id: "clock", type: "clock", size: "medium" });
        if (activeWidgets.weather) widgets.push({ id: "weather", type: "weather", size: "small", settings: { zipCode } });
        if (activeWidgets["base-status"]) widgets.push({ id: "status", type: "base-status", size: "small", settings: widgetSettings["base-status"] });
        if (activeWidgets.news) widgets.push({ id: "news", type: "news", size: "large" });
        if (activeWidgets.events) widgets.push({ id: "events", type: "events", size: "medium", settings: widgetSettings["events"] });

        // Traffic (Simplified)
        if (activeWidgets["traffic-cam"]) {
            widgets.push({ id: "traffic-1", type: "traffic-cam", size: "small", settings: widgetSettings["traffic-cam"] });
        }

        if (activeWidgets.specials) widgets.push({ id: "specials", type: "specials", size: "medium", settings: widgetSettings["specials"] });

        if (activeWidgets["community-board"]) {
            widgets.push({ id: "board", type: "community-board", size: "medium", settings: widgetSettings["community-board"] });
        }

        if (activeWidgets.trash) widgets.push({ id: "trash", type: "trash", size: "small", settings: widgetSettings["trash"] });

        if (activeWidgets.fuel) widgets.push({ id: "fuel", type: "fuel", size: "small", settings: { zipCode } });

        if (activeWidgets["featured-listing"]) {
            widgets.push({ id: "featured", type: "featured-listing", size: "medium", settings: widgetSettings["featured-listing"] });
        }

        if (activeWidgets.contact) {
            widgets.push({ id: "contact", type: "contact", size: "medium", settings: { email: contactEmail || widgetSettings["contact"].email } });
        }

        // Create Full Config Object
        const fullConfig = {
            id: `custom-${Date.now()}`,
            communityName,
            zipCode,
            backgroundImageUrl: backgroundImageUrl || undefined,
            contactEmail: contactEmail || undefined,
            headerSponsor: headerSponsor.enabled ? {
                name: headerSponsor.name,
                logoUrl: headerSponsor.logoUrl,
                linkUrl: headerSponsor.linkUrl,
                tagline: headerSponsor.tagline
            } : undefined,
            theme: "glass",
            widgets
        };

        // Serialize to Base64
        const jsonString = JSON.stringify(fullConfig);
        const base64Config = btoa(jsonString);

        const path = `/dashboard?config=${base64Config}`;
        const finalUrl = `${window.location.origin}${path}`;

        setUrl(finalUrl);
    };

    const copyToClipboard = () => {
        if (generatedUrl) {
            navigator.clipboard.writeText(generatedUrl);
            alert("Copied custom link to clipboard!");
        }
    };

    const handleWidgetToggle = (w: string) => {
        setActiveWidgets(prev => ({ ...prev, [w]: !prev[w] }));
    };

    return (
        <div className="w-full max-w-5xl space-y-8 rounded-xl bg-white p-6 md:p-8 shadow-xl border border-slate-100">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Builder</h2>
                <p className="mt-2 text-slate-500">Customize your community dashboard and generate a shareable link.</p>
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

                    <div className="mt-6 border-t pt-4">
                        <div className="flex items-center gap-2 mb-4">
                            <input
                                type="checkbox"
                                checked={headerSponsor.enabled}
                                onChange={(e) => setHeaderSponsor(prev => ({ ...prev, enabled: e.target.checked }))}
                                className="h-4 w-4"
                            />
                            <span className="font-bold text-slate-700">Enable Header Sponsorship</span>
                        </div>

                        {headerSponsor.enabled && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6 border-l-2 border-slate-200">
                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Sponsor Name</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-slate-300 px-2 py-1 text-sm border"
                                        placeholder="e.g. ACME Realty"
                                        value={headerSponsor.name}
                                        onChange={(e) => setHeaderSponsor(prev => ({ ...prev, name: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Tagline (Bottom line)</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-slate-300 px-2 py-1 text-sm border"
                                        placeholder="Your Local Experts"
                                        value={headerSponsor.tagline}
                                        onChange={(e) => setHeaderSponsor(prev => ({ ...prev, tagline: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Logo URL</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-slate-300 px-2 py-1 text-sm border"
                                        placeholder="https://..."
                                        value={headerSponsor.logoUrl}
                                        onChange={(e) => setHeaderSponsor(prev => ({ ...prev, logoUrl: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-600">Link URL</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-slate-300 px-2 py-1 text-sm border"
                                        placeholder="https://..."
                                        value={headerSponsor.linkUrl}
                                        onChange={(e) => setHeaderSponsor(prev => ({ ...prev, linkUrl: e.target.value }))}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Section 2: Widgets */}
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Settings className="h-5 w-5 text-blue-600" />
                        Widgets & Content
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Column 1 */}
                        <div className="space-y-6">
                            {/* Weather */}
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={activeWidgets.weather} onChange={() => handleWidgetToggle("weather")} className="h-4 w-4" />
                                <span className="text-sm font-medium">Weather & Forecast (Zip Based)</span>
                            </div>

                            {/* Events */}
                            <div className="border p-3 rounded-lg bg-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <input type="checkbox" checked={activeWidgets.events} onChange={() => handleWidgetToggle("events")} className="h-4 w-4" />
                                    <Calendar className="h-4 w-4 text-slate-500" />
                                    <span className="text-sm font-medium">Local Events</span>
                                </div>
                                {activeWidgets.events && (
                                    <div className="space-y-2">
                                        <input
                                            type="text"
                                            placeholder="Events Calendar URL (Optional)"
                                            className="text-xs border rounded px-2 py-1 w-full"
                                            value={widgetSettings["events"].calendarUrl}
                                            onChange={(e) => handleSChange("events", "calendarUrl", e.target.value)}
                                        />
                                        <textarea
                                            placeholder="Or List Manual Events (One per line)"
                                            className="text-xs border rounded px-2 py-1 w-full h-16"
                                        // Placeholder for future manual implementation
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Traffic */}
                            <div className="border p-3 rounded-lg bg-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <input type="checkbox" checked={activeWidgets["traffic-cam"]} onChange={() => handleWidgetToggle("traffic-cam")} className="h-4 w-4" />
                                    <MapPin className="h-4 w-4 text-slate-500" />
                                    <span className="text-sm font-medium">Traffic Cam</span>
                                </div>
                                {activeWidgets["traffic-cam"] && (
                                    <div className="grid grid-cols-2 gap-2">
                                        <input
                                            type="text"
                                            placeholder="Location Name"
                                            className="text-xs border rounded px-2 py-1"
                                            value={widgetSettings["traffic-cam"].location}
                                            onChange={(e) => handleSChange("traffic-cam", "location", e.target.value)}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Image URL"
                                            className="text-xs border rounded px-2 py-1"
                                            value={widgetSettings["traffic-cam"].imageUrl}
                                            onChange={(e) => handleSChange("traffic-cam", "imageUrl", e.target.value)}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Featured Listing */}
                            <div className="border p-3 rounded-lg bg-white border-blue-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <input type="checkbox" checked={activeWidgets["featured-listing"]} onChange={() => handleWidgetToggle("featured-listing")} className="h-4 w-4" />
                                    <Home className="h-4 w-4 text-blue-500" />
                                    <span className="text-sm font-medium text-blue-900">Featured Real Estate</span>
                                </div>
                                {activeWidgets["featured-listing"] && (
                                    <div className="space-y-2">
                                        <input type="text" placeholder="Provider Name (e.g. MC2 Properties)" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["featured-listing"].provider} onChange={(e) => handleSChange("featured-listing", "provider", e.target.value)} />
                                        <input type="text" placeholder="Title/Address" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["featured-listing"].title} onChange={(e) => handleSChange("featured-listing", "title", e.target.value)} />
                                        <div className="grid grid-cols-2 gap-2">
                                            <input type="text" placeholder="Price" className="text-xs border rounded px-2 py-1" value={widgetSettings["featured-listing"].price} onChange={(e) => handleSChange("featured-listing", "price", e.target.value)} />
                                            <input type="text" placeholder="Address Subtitle" className="text-xs border rounded px-2 py-1" value={widgetSettings["featured-listing"].address} onChange={(e) => handleSChange("featured-listing", "address", e.target.value)} />
                                        </div>
                                        <input type="text" placeholder="Image URL" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["featured-listing"].imageUrl} onChange={(e) => handleSChange("featured-listing", "imageUrl", e.target.value)} />
                                        <input type="text" placeholder="Detail Link URL" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["featured-listing"].linkUrl} onChange={(e) => handleSChange("featured-listing", "linkUrl", e.target.value)} />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="space-y-6">

                            {/* Community Board */}
                            <div className="border p-3 rounded-lg bg-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <input type="checkbox" checked={activeWidgets["community-board"]} onChange={() => handleWidgetToggle("community-board")} className="h-4 w-4" />
                                    <Megaphone className="h-4 w-4 text-slate-500" />
                                    <span className="text-sm font-medium">Community Board (Ad/Sponsor)</span>
                                </div>
                                {activeWidgets["community-board"] && (
                                    <div className="space-y-2">
                                        <input type="text" placeholder="Advertiser Name" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["community-board"].advertiserName} onChange={(e) => handleSChange("community-board", "advertiserName", e.target.value)} />
                                        <input type="text" placeholder="Banner Image URL" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["community-board"].bannerUrl} onChange={(e) => handleSChange("community-board", "bannerUrl", e.target.value)} />
                                        <input type="text" placeholder="Link URL" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["community-board"].linkUrl} onChange={(e) => handleSChange("community-board", "linkUrl", e.target.value)} />
                                    </div>
                                )}
                            </div>

                            {/* Specials (Day Rotation) */}
                            <div className="border p-3 rounded-lg bg-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <input type="checkbox" checked={activeWidgets.specials} onChange={() => handleWidgetToggle("specials")} className="h-4 w-4" />
                                    <ShoppingBag className="h-4 w-4 text-slate-500" />
                                    <span className="text-sm font-medium">Weekly Specials (Daily)</span>
                                </div>
                                {activeWidgets.specials && (
                                    <div className="space-y-2">
                                        <p className="text-[10px] text-slate-400">Add specials for each day. Widget shows today's special.</p>
                                        {widgetSettings["specials"].items.map((item: any, idx: number) => (
                                            <div key={idx} className="border-b pb-2 mb-2 last:border-0">
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-1 rounded">{item.day}</span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-1 mb-1">
                                                    <input type="text" placeholder="Restaurant Name" className="text-xs border rounded px-1 py-1" value={item.name} onChange={(e) => handleSpecialChange(idx, "name", e.target.value)} />
                                                    <input type="text" placeholder="Special Offer" className="text-xs border rounded px-1 py-1" value={item.special} onChange={(e) => handleSpecialChange(idx, "special", e.target.value)} />
                                                </div>
                                                <input type="text" placeholder="Link URL" className="text-xs border rounded px-1 py-1 w-full" value={item.url} onChange={(e) => handleSpecialChange(idx, "url", e.target.value)} />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Trash */}
                            <div className="border p-3 rounded-lg bg-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <input type="checkbox" checked={activeWidgets.trash} onChange={() => handleWidgetToggle("trash")} className="h-4 w-4" />
                                    <Trash2 className="h-4 w-4 text-slate-500" />
                                    <span className="text-sm font-medium">Trash & Recycling</span>
                                </div>
                                {activeWidgets.trash && (
                                    <div className="space-y-2">
                                        <input type="text" placeholder="Provider (e.g. Waste Management)" className="text-xs border rounded px-2 py-1 w-full" value={widgetSettings["trash"].provider} onChange={(e) => handleSChange("trash", "provider", e.target.value)} />
                                        <div className="grid grid-cols-2 gap-2">
                                            <input type="text" placeholder="Trash Day (Optional)" className="text-xs border rounded px-2 py-1" value={widgetSettings["trash"].trashDay} onChange={(e) => handleSChange("trash", "trashDay", e.target.value)} />
                                            <input type="text" placeholder="Recycle Day (Optional)" className="text-xs border rounded px-2 py-1" value={widgetSettings["trash"].recycleDay} onChange={(e) => handleSChange("trash", "recycleDay", e.target.value)} />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Fuel */}
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={activeWidgets.fuel} onChange={() => handleWidgetToggle("fuel")} className="h-4 w-4" />
                                <Fuel className="h-4 w-4 text-slate-500" />
                                <span className="text-sm font-medium">Fuel Prices (Uses Zip)</span>
                            </div>

                            {/* Contact */}
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={activeWidgets.contact} onChange={() => handleWidgetToggle("contact")} className="h-4 w-4" />
                                <span className="text-sm font-medium">Contact Widget</span>
                            </div>

                            {/* Clock (Hidden by default) */}
                            <div className="flex items-center gap-3 opacity-50">
                                <input type="checkbox" checked={activeWidgets.clock} onChange={() => handleWidgetToggle("clock")} className="h-4 w-4" />
                                <span className="text-sm font-medium">Clock (Legacy)</span>
                            </div>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="flex w-full justify-center rounded-xl bg-blue-600 px-4 py-4 text-lg font-bold text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all"
                >
                    Generate Live Dashboard Link
                </button>
            </form>

            {generatedUrl && (
                <div className="mt-8 rounded-xl bg-green-50 p-6 border border-green-200">
                    <h3 className="text-lg font-bold text-green-800 mb-2">Dashboard Ready!</h3>
                    <p className="text-sm text-green-700 mb-4">
                        This URL contains your complete configuration. You can share it, verify it, or bookmark it. No login required.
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
