"use client";

import { Mail } from "lucide-react";

interface ContactWidgetProps {
    email?: string;
}

export function ContactWidget({ email = "info@example.com" }: ContactWidgetProps) {
    return (
        <div className="flex h-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 p-4 text-white shadow-lg backdrop-blur-md text-center">
            <div className="bg-white/20 p-3 rounded-full mb-3 backdrop-blur-sm">
                <Mail className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-bold text-lg">Contact Us</h3>
            <p className="text-indigo-100 text-xs mb-4 opacity-90 max-w-[200px]">
                Have news, events, or feedback for the community dashboard?
            </p>
            <a
                href={`mailto:${email}`}
                className="bg-white text-indigo-700 text-sm font-bold py-2 px-6 rounded-full hover:bg-indigo-50 transition-colors shadow-sm"
            >
                Send Email
            </a>
        </div>
    );
}
