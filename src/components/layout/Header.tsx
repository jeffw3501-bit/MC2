export function Header({ title }: { title?: string }) {
    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-8 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-800">{title || "Dashboard"}</h2>
            <div className="flex items-center gap-4">
                <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                    Share
                </button>
            </div>
        </header>
    );
}
