"use client";

import { Trash2, Recycle } from "lucide-react";

interface TrashRecyclingWidgetProps {
    scheduleUrl?: string;
    provider?: string;
    trashDay?: string;
    recycleDay?: string;
}

export function TrashRecyclingWidget({
    scheduleUrl,
    provider = "Waste Management",
    trashDay,
    recycleDay
}: TrashRecyclingWidgetProps) {
    return (
        <div className="flex h-full flex-col rounded-xl bg-green-50/90 p-4 shadow-lg backdrop-blur-sm border border-green-100">
            <h3 className="font-bold text-green-900 mb-1 flex items-center gap-2">
                <Recycle className="h-5 w-5" />
                Trash & Recycling
            </h3>
            <p className="text-[10px] text-green-700 font-bold uppercase tracking-wide mb-2 opacity-80">{provider}</p>

            <div className="flex-1 flex flex-col justify-center gap-2">
                {trashDay && (
                    <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-green-100 shadow-sm">
                        <div className="bg-slate-800 p-1.5 rounded-full">
                            <Trash2 className="h-4 w-4 text-white" />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Next Trash</p>
                            <p className="text-sm font-bold text-slate-800 leading-tight">{trashDay}</p>
                        </div>
                    </div>
                )}

                {recycleDay && (
                    <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-green-100 shadow-sm">
                        <div className="bg-green-600 p-1.5 rounded-full">
                            <Recycle className="h-4 w-4 text-white" />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 font-bold uppercase">Next Recycle</p>
                            <p className="text-sm font-bold text-slate-800 leading-tight">{recycleDay}</p>
                        </div>
                    </div>
                )}
            </div>

            {scheduleUrl && (
                <a href={scheduleUrl} target="_blank" rel="noopener noreferrer" className="mt-3 text-xs text-center text-green-700 hover:underline font-medium">
                    View Full Schedule →
                </a>
            )}
        </div>
    );
}
