"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    skills: [] as string[],
    needs: [] as string[],
    year: "",
    major: "",
    university: "",
    location: "",
    bio: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Predefined options for dropdowns
  const skillOptions = [
    "Programming", "Mathematics", "Physics", "Chemistry", "Biology", 
    "History", "Literature", "Art", "Music", "Languages", 
    "Economics", "Coding", "Psychology", "Statistics", "Engineering",
    "Business", "Computer Science", "Data Science", "Artificial Intelligence"
  ];
  
  const yearOptions = ["Freshman", "Sophomore", "Junior", "Senior", "Graduate", "Other"];

  // Use useEffect for navigation
  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/login");
    }
  }, [session, status, router]);

  // Load profile data when session is available
  useEffect(() => {
    if (session?.user?.profile) {
      setFormData({
        skills: session.user.profile.skills || [],
        needs: session.user.profile.needs || [],
        year: session.user.profile.year || "",
        major: session.user.profile.major || "",
        university: session.user.profile.university || "",
        location: session.user.profile.location || "",
        bio: session.user.profile.bio || ""
      });
    }
  }, [session]);

  const handleArrayChange = (field: "skills" | "needs", value: string) => {
    if (formData[field].includes(value)) {
      setFormData(prev => ({
        ...prev,
        [field]: prev[field].filter(item => item !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], value]
      }));
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // In your handleSubmit function, update this part:
    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (formData.skills.length === 0) {
        setMessage("❌ Please select at least one skill you can teach");
        return;
    }
    
    if (formData.needs.length === 0) {
        setMessage("❌ Please select at least one area you need help with");
        return;
    }

    setLoading(true);
    setMessage("");

    try {
        const res = await fetch("/api/profile", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        });

        // Your API returns { message: "Profile updated successfully" }
        if (res.ok) {
        setMessage("✅ Profile updated successfully!");
        
        // Refresh the session to get updated data
        if (update) {
            await update();
        }
        
        // Redirect to profile page after a short delay
        setTimeout(() => {
            router.push("/profile");
        }, 1500);
        } else {
        const data = await res.json();
        setMessage("❌ " + (data.message || "Failed to update profile"));
        }
    } catch (error) {
        setMessage("❌ Something went wrong. Please try again.");
        console.error("Profile update error:", error);
    } finally {
        setLoading(false);
    }
    };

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

      {/* Back Button */}
      <Link 
        href="/profile"
        className="absolute top-6 left-6 z-20 text-white hover:text-purple-300 transition font-sans font-semibold flex items-center gap-2"
      >
        ← Back to Profile
      </Link>

      {/* Content */}
      <div className="relative min-h-screen pt-16">
        {/* Header */}
        <section className="pt-24 pb-6 px-6 text-center">
          <h1 
            className="text-6xl md:text-7xl font-extrabold text-white drop-shadow-lg mb-2 text-center" 
            style={{ fontFamily: "'Bitter', serif" }}
          >
            Edit Your Profile 🌷
          </h1>
          <p className="text-xl md:text-2xl text-white font-semibold drop-shadow-md text-center">
            Update your skills and study preferences
          </p>
        </section>

        {/* Profile Form */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-4xl mx-auto mb-12 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Skills Section */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">What skills can you teach? 💡</h3>
              <p className="text-white/80 mb-4">Select subjects you're confident in and can help others with</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {skillOptions.map(skill => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleArrayChange("skills", skill)}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                      formData.skills.includes(skill)
                        ? "bg-purple-600 border-purple-400 text-white shadow-lg"
                        : "bg-white/10 border-white/20 text-white/80 hover:bg-white/20 hover:border-white/30"
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              {formData.skills.length > 0 && (
                <p className="text-white/60 text-sm mt-3">
                  <span className="font-semibold">Selected skills:</span> {formData.skills.join(", ")}
                </p>
              )}
            </div>

            {/* Needs Section */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">What do you need help with? 🎯</h3>
              <p className="text-white/80 mb-4">Select subjects you want to improve in</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {skillOptions.map(need => (
                  <button
                    key={need}
                    type="button"
                    onClick={() => handleArrayChange("needs", need)}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                      formData.needs.includes(need)
                        ? "bg-blue-600 border-blue-400 text-white shadow-lg"
                        : "bg-white/10 border-white/20 text-white/80 hover:bg-white/20 hover:border-white/30"
                    }`}
                  >
                    {need}
                  </button>
                ))}
              </div>
              {formData.needs.length > 0 && (
                <p className="text-white/60 text-sm mt-3">
                  <span className="font-semibold">Selected needs:</span> {formData.needs.join(", ")}
                </p>
              )}
            </div>

            {/* Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-3">Academic Year</label>
                <select
                  value={formData.year}
                  onChange={(e) => handleInputChange("year", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                >
                  <option value="">Select your year</option>
                  {yearOptions.map(year => (
                    <option key={year} value={year} className="text-black bg-white">
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-3">Major/Field of Study</label>
                <input
                  type="text"
                  value={formData.major}
                  onChange={(e) => handleInputChange("major", e.target.value)}
                  placeholder="e.g., Computer Science, Biology, Business..."
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-3">University/Institution</label>
                <input
                  type="text"
                  value={formData.university}
                  onChange={(e) => handleInputChange("university", e.target.value)}
                  placeholder="e.g., Stanford University, MIT, etc."
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-3">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  placeholder="e.g., California, USA or Remote"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-white font-semibold mb-3">Bio & Study Goals</label>
              <textarea
                value={formData.bio}
                onChange={(e) => handleInputChange("bio", e.target.value)}
                placeholder="Tell others about yourself, your study habits, goals, and what you're looking for in a study partner..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all resize-none"
              />
              <p className="text-white/50 text-sm mt-2">
                This helps potential study partners get to know you better
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-purple-600 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  "Save Profile Changes"
                )}
              </button>
              
              <button
                type="button"
                onClick={() => router.push("/profile")}
                disabled={loading}
                className="flex-1 bg-white/20 text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-white/30 transition disabled:opacity-50"
              >
                Cancel
              </button>
            </div>

            {/* Message Display */}
            {message && (
              <div className={`text-center p-4 rounded-xl border transition-all ${
                message.includes("✅") 
                  ? "bg-green-500/20 text-green-300 border-green-500/30" 
                  : "bg-red-500/20 text-red-300 border-red-500/30"
              }`}>
                <p className="font-medium">{message}</p>
                {message.includes("✅") && (
                  <p className="text-sm opacity-80 mt-1">Redirecting to your profile...</p>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}