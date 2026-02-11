import { BuilderForm } from "@/components/builder/BuilderForm";

export default function CreatePage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4">
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Community Dashboard Platform</h1>
                <p className="mt-2 text-lg text-slate-600">Build a live dashboard for your town in seconds.</p>
            </div>
            <BuilderForm />
        </main>
    );
}
