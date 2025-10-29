import Image from "next/image";
import { Card } from "./components/card";
export default function Home() {
  return (
    <div className="min-h-screen w-full bg-zinc-50 dark:bg-black font-sans">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center px-6 py-32">
          <h1 className="text-6xl font-semibold tracking-tight drop-shadow-lg">
            Loompath
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl">
            A cinematic STEM learning platform for curious minds. Explore, build, and master your path.
          </p>
        </div>
      </section>

      {/* Spacer between hero and card */}
      <div className="h-16" />

      {/* Card Section */}
<div className="w-full px-6 py-20 bg-zinc-50 dark:bg-black font-sans">
  {/* Card Row */}
  <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 max-w-5xl mx-auto">
    <Card>
      <h1 className="text-3xl text-white">Learning, Made fun!</h1>
      <br />
      <blockquote className="text-gray-300">
        With fun and engaging minigames, you can ensure that children will be able to learn without any sort of boredom!
      </blockquote>
    </Card>

    <Card>
      <h1 className="text-3xl text-white">Simplified Learning</h1>
      <br />
      <blockquote className="text-gray-300">
        Learning for anyone, in any language!
      </blockquote>
    </Card>
  </div>

  {/* Contact Button */}
  <div className="mt-16 text-center">
    <a
      href="mailto:loompath.id@gmail.com"
      className="inline-block bg-blue-600 text-white text-lg font-medium px-8 py-4 rounded-full hover:bg-blue-700 transition"
    >
      Contact Us
    </a>
  </div>
</div>
    </div>
  );
}
