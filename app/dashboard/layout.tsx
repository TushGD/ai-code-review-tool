import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/");

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col p-6 gap-6">
        <h1 className="text-xl font-bold text-indigo-400">CodeReview AI</h1>
        <nav className="flex flex-col gap-2">
          <a
            href="/dashboard"
            className="px-3 py-2 rounded-lg hover:bg-gray-800 text-sm"
          >
            🏠 Dashboard
          </a>
          <a
            href="/dashboard/review"
            className="px-3 py-2 rounded-lg hover:bg-gray-800 text-sm"
          >
            🔍 New Review
          </a>
          <a
            href="/dashboard/history"
            className="px-3 py-2 rounded-lg hover:bg-gray-800 text-sm"
          >
            📋 History
          </a>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-8">
          <span className="text-gray-400 text-sm">
            Welcome, {session.user?.name}
          </span>
          <img
            src={session.user?.image ?? ""}
            className="w-8 h-8 rounded-full"
          />
        </header>
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}
