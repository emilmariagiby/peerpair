"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";

// Your peers data
export const peers = [
  { id: 1, name: "Alice", skills: "Math, Physics", img: "/peer1.jpg" },
  { id: 2, name: "Bob", skills: "Biology, Chemistry", img: "/peer2.jpg" },
  { id: 3, name: "Charlie", skills: "Programming, AI", img: "/peer3.jpg" },
  { id: 4, name: "Diana", skills: "Art, Design", img: "/peer4.jpg" },
  { id: 5, name: "Ethan", skills: "History, Literature", img: "/peer5.jpg" },
  { id: 6, name: "Fiona", skills: "Economics, Finance", img: "/peer6.jpg" },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Use useEffect for navigation
  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/login");
    }
  }, [session, status, router]);

  // Show loading state while checking authentication
  if (status === "loading" || !session) {
    return (
      <main className="relative min-h-screen overflow-hidden">
        <div
          className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
          style={{ backgroundImage: "url('/space2.jpeg')" }}
        />
        <div className="fixed inset-0 bg-black/10 -z-10"></div>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Fixed Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: "url('/space2.jpeg')" }}
      />
      <div className="fixed inset-0 bg-black/10 -z-10"></div>

      {/* Content */}
      <div className="relative min-h-screen">
        {/* Header */}
        <section className="pt-24 pb-12 px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-extrabold text-white drop-shadow-lg mb-4 text-center" style={{ fontFamily: "'Bitter', serif" }}>
            Welcome, {session.user?.name?.toUpperCase()} 🌟
          </h1>
          <p className="text-xl md:text-2xl text-white font-semibold drop-shadow-md text-center mb-8">
            Explore peers, share knowledge, and grow together
          </p>
        </section>

        {/* Available Study Peers Section */}
        <section className="px-6 pb-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-white text-center mb-8">
              Available Study Peers 👥
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {peers.map(peer => (
                <div 
                  key={peer.id}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  {/* Peer Image and Name */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {peer.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{peer.name}</h3>
                      <p className="text-white/80 text-sm">Study Partner</p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-4">
                    <h4 className="text-white font-semibold mb-2">Skills:</h4>
                    <p className="text-white/80">{peer.skills}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition text-sm font-semibold">
                      Connect
                    </button>
                    <button className="flex-1 bg-white/20 text-white py-2 px-4 rounded-lg hover:bg-white/30 transition text-sm font-semibold">
                      Message
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Profile Completion Reminder */}
        <section className="px-6 pb-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-4">
                Complete Your Profile for Better Matches! ✨
              </h2>
              <p className="text-white/80 mb-6">
                Add your skills and study needs to connect with the most relevant peers.
              </p>
              <div className="flex gap-4 justify-center">
                <Link
                  href="/profile"
                  className="bg-purple-600 text-white font-bold py-3 px-6 rounded-full hover:bg-purple-700 transition"
                >
                  View My Profile
                </Link>
                <Link
                  href="/profile/edit"
                  className="bg-white/20 text-white font-bold py-3 px-6 rounded-full hover:bg-white/30 transition"
                >
                  Edit Profile
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}