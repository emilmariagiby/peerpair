"use client";
import Link from "next/link";

export default function Home() {
  const imageUrl = "/space2.jpeg";

  return (
    <main className="fixed inset-0 overflow-hidden"> {/* Fixed positioning to prevent scroll */}
      {/* Full background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('${imageUrl}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Hero Section */}
      <section className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1
          className="text-7xl md:text-8xl font-extrabold text-white drop-shadow-lg mb-4"
          style={{ fontFamily: "'Bitter', serif" }}
        >
          🌷StudyBloom
        </h1>
        <p className="text-2xl md:text-3xl text-white font-semibold drop-shadow-md mb-8 font-sans">
          Find your perfect study buddy. Share skills, boost motivation, and grow together.
        </p>

        <Link
          href="/dashboard"
          className="rounded-full bg-white/20 px-10 py-4 text-white font-bold border border-white/40 shadow-lg hover:bg-purple-600 hover:text-white transition"
        > 
          🌏 Find a Peer
        </Link>
      </section>
    </main>
  );
}