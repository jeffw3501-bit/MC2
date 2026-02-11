import { DashboardConfig } from "@/types/dashboard";
import { WIDGET_REGISTRY, WIDGET_SIZES } from "./WidgetRegistry";
import { cn } from "@/lib/utils";

interface DashboardGridProps {
    config: DashboardConfig;
}

export function DashboardGrid({ config }: DashboardGridProps) {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 auto-rows-[200px]">
            {config.widgets.map((widget, index) => {
                const WidgetComponent = WIDGET_REGISTRY[widget.type];
                const sizeClass = WIDGET_SIZES[widget.size] || WIDGET_SIZES["medium"];

                if (!WidgetComponent) {
                    return (
                        <div key={index} className={cn("rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center bg-slate-50", sizeClass)}>
                            <span className="text-slate-400">Unknown Widget: {widget.type}</span>
                        </div>
                    );
                }

                return (
                    <div key={widget.id} className={cn("", sizeClass)}>
                        <WidgetComponent {...widget.settings} zipCode={config.zipCode} />
                    </div>
                );
            })}
        </div>
    );
}
