import { brand } from "@/config";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold">
        {brand.name}
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        {brand.tagline}
      </p>

      <button className="mt-8 rounded-lg bg-blue-900 px-6 py-3 text-white">
        Get Started
      </button>
    </main>
  );
}