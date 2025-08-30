import { GlobeAltIcon } from "@heroicons/react/24/outline";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center pt-32 pb-20 px-6 bg-gradient-to-b from-black via-gray-900 to-black">
      <GlobeAltIcon className="w-32 h-32 text-primary mb-6" />
      <h2 className="text-4xl md:text-6xl font-bold leading-tight">
        Take <span className="text-primary">absolute control</span> from anywhere
      </h2>
      <p className="mt-4 text-gray-400 max-w-2xl">
        Experience the world’s #1 advanced data security system.
      </p>
      <div className="mt-8 flex space-x-4">
        <button className="px-6 py-3 bg-primary rounded-lg">Get Started</button>
        <button className="px-6 py-3 border border-white rounded-lg">Learn More</button>
      </div>
    </section>
  );
}
