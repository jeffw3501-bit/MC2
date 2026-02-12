"use client";

import { Fuel } from "lucide-react";

interface FuelPrice {
    station: string;
    price: string;
    address: string;
}

interface FuelWidgetProps {
    zipCode?: string;
}

export function FuelWidget({ zipCode }: FuelWidgetProps) {
    // Mock Data reflecting typical GasBuddy scrape results
    const prices: FuelPrice[] = [
        { station: "Wawa", price: "$3.15", address: "Main St" },
        { station: "Sheetz", price: "$3.19", address: "Broad St" },
        { station: "Shell", price: "$3.25", address: "Oak Ave" },
    ];

    return (
        <div className="flex h-full flex-col rounded-xl bg-slate-900/50 p-4 shadow-lg backdrop-blur-md border border-slate-700 text-white">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-700 pb-2">
                <Fuel className="h-5 w-5 text-yellow-500" />
                <h3 className="font-bold text-slate-100 truncate">Fuel Prices ({zipCode || "Local"})</h3>
            </div>
            <div className="flex-1 space-y-2 overflow-hidden">
                {prices.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="min-w-0 pr-2">
                            <p className="font-bold text-sm tracking-wide truncate">{item.station}</p>
                            <p className="text-[10px] text-slate-400 uppercase truncate">{item.address}</p>
                        </div>
                        <div className="text-xl font-bold text-green-400 font-mono tracking-tighter whitespace-nowrap">
                            {item.price}
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-2 text-[10px] text-center text-slate-500 truncate">
                Data provided by GasBuddy
            </div>
        </div>
    );
}
