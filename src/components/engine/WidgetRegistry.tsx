import { WeatherWidget } from "@/components/widgets/WeatherWidget";
import { BaseStatusWidget } from "@/components/widgets/BaseStatusWidget";
import { ClockWidget } from "@/components/widgets/ClockWidget";
import { NewsTickerWidget } from "@/components/widgets/NewsTickerWidget";
import { TrafficCamWidget } from "@/components/widgets/TrafficCamWidget";
import { LocalEventsWidget } from "@/components/widgets/LocalEventsWidget";
import { WeeklySpecialsWidget } from "@/components/widgets/WeeklySpecialsWidget";
import { TrashRecyclingWidget } from "@/components/widgets/TrashRecyclingWidget";
import { CommunityBoardWidget } from "@/components/widgets/CommunityBoardWidget";
import { ContactWidget } from "@/components/widgets/ContactWidget";
import { FuelWidget } from "@/components/widgets/FuelWidget";
import { FeaturedListingWidget } from "@/components/widgets/FeaturedListingWidget";

// Registry mapping widget types to components
export const WIDGET_REGISTRY: Record<string, React.ComponentType<any>> = {
    "weather": WeatherWidget,
    "base-status": BaseStatusWidget,
    "clock": ClockWidget,
    "news": NewsTickerWidget,
    "traffic-cam": TrafficCamWidget,
    "events": LocalEventsWidget,
    "specials": WeeklySpecialsWidget,
    "trash": TrashRecyclingWidget,
    "community-board": CommunityBoardWidget,
    "contact": ContactWidget,
    "fuel": FuelWidget,
    "featured-listing": FeaturedListingWidget,
};

export const WIDGET_SIZES: Record<string, string> = {
    "small": "col-span-1 row-span-1",
    "medium": "col-span-1 md:col-span-2 row-span-1",
    "large": "col-span-1 md:col-span-2 row-span-2",
    "full": "col-span-1 md:col-span-4 row-span-2",
};
