export type WidgetSize = "small" | "medium" | "large" | "full";

export interface WidgetConfig {
    id: string;
    type: string;
    size: WidgetSize;
    title?: string; // Optional override title
    settings?: Record<string, any>;
}

export interface DashboardConfig {
    id: string;
    communityName: string; // "Leonardtown" -> "Leonardtown Now"
    zipCode: string;
    backgroundImageUrl?: string; // User provided background
    contactEmail?: string;
    headerSponsor?: {
        name: string;
        logoUrl: string;
        linkUrl: string;
        tagline?: string;
    };
    theme: "default" | "glass";
    widgets: WidgetConfig[];
}
