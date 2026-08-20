import { signIn } from "@/auth";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="bg-gray-900 p-10 rounded-2xl text-center flex flex-col gap-6 w-80">
        <h1 className="text-2xl font-bold text-white">CodeReview AI</h1>
        <p className="text-gray-400 text-sm">
          AI-powered code reviews in seconds
        </p>
        <form
          action={async () => {
            "use server";
            await signIn("github", { redirectTo: "/dashboard" });
          }}
        >
          <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-lg text-sm font-medium transition">
            Sign in with GitHub
          </button>
        </form>
      </div>
    </div>
  );
}
