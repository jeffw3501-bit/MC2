import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import { cn } from "@/lib/utils";

interface BaseStatusWidgetProps {
    baseName?: string;
    status?: "Open" | "Delayed" | "Closed";
    message?: string;
    link?: string;
}

export function BaseStatusWidget({
    baseName = "NAS Pax River",
    status = "Open",
    message = "Normal Operations",
    link = "https://www.facebook.com/NASPaxRiver/"
}: BaseStatusWidgetProps) {

    const statusConfig = {
        "Open": { color: "bg-green-500", icon: ShieldCheck },
        "Delayed": { color: "bg-yellow-500", icon: ShieldAlert },
        "Closed": { color: "bg-red-600", icon: ShieldX }
    };

    // Safe fallback if status is invalid
    const config = statusConfig[status] || statusConfig["Open"];
    const Icon = config.icon;

    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "flex h-full flex-col justify-between rounded-xl p-4 text-white shadow-md transition-all hover:brightness-110",
                config.color
            )}
        >
            <div className="flex items-start justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider opacity-90">{baseName}</h3>
                <Icon className="h-6 w-6" />
            </div>
            <div>
                <div className="text-2xl font-bold">{status}</div>
                <p className="text-sm opacity-90">{message}</p>
            </div>
        </a>
    );
}
