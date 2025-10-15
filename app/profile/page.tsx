"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";

export default function ViewProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Use useEffect for navigation
  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/login");
    }
  }, [session, status, router]);

  // Show loading state or nothing while redirecting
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

  const user = session.user;
  const profile = user.profile;

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Fixed Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: "url('/space2.jpeg')" }}
      />
      <div className="fixed inset-0 bg-black/10 -z-10"></div>

      {/* Back Button */}
      <Link 
        href="/dashboard"
        className="absolute top-6 left-6 z-20 text-white hover:text-purple-300 transition font-sans font-semibold flex items-center gap-2"
      >
        ← Back to Dashboard
      </Link>

      {/* Content */}
      <div className="relative min-h-screen">
        {/* Header */}
        <section className="pt-24 pb-6 px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-extrabold text-white drop-shadow-lg mb-2 text-center" style={{ fontFamily: "'Bitter', serif" }}>
            Your Profile 🌷
          </h1>
          <p className="text-xl md:text-2xl text-white font-semibold drop-shadow-md text-center">
            Here's how others see you
          </p>
        </section>

        {/* Profile Display */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-4xl mx-auto mb-12 border border-white/20">
          <div className="space-y-8">
            {/* Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Name</label>
                <p className="text-white/80">{user.name || "Not set"}</p>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Email</label>
                <p className="text-white/80">{user.email}</p>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Year</label>
                <p className="text-white/80">{profile?.year || "Not set"}</p>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Major</label>
                <p className="text-white/80">{profile?.major || "Not set"}</p>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">University</label>
                <p className="text-white/80">{profile?.university || "Not set"}</p>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Location</label>
                <p className="text-white/80">{profile?.location || "Not set"}</p>
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-white font-semibold mb-2">Bio</label>
              <p className="text-white/80">{profile?.bio || "No bio yet"}</p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Skills I Can Teach 💡</h3>
              <div className="flex flex-wrap gap-2">
                {profile?.skills?.map((skill: string) => (
                  <span key={skill} className="bg-purple-600 text-white px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
                {!profile?.skills?.length && <p className="text-white/60">No skills added yet</p>}
              </div>
            </div>

            {/* Needs */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Areas I Need Help With 🎯</h3>
              <div className="flex flex-wrap gap-2">
                {profile?.needs?.map((need: string) => (
                  <span key={need} className="bg-blue-600 text-white px-3 py-1 rounded-full">
                    {need}
                  </span>
                ))}
                {!profile?.needs?.length && <p className="text-white/60">No needs added yet</p>}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Link
                href="/profile/edit"
                className="bg-purple-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-purple-700 transition"
              >
                Edit Profile
              </Link>
              
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="bg-white/20 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-white/30 transition"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}