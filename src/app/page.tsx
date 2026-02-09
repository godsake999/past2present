import Image from "next/image";
import { getYouTubeStats } from "@/lib/youtube";

// Social link data
const socialLinks = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@AthuMinKhit",
    className: "youtube",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@kado6870",
    className: "tiktok",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1D4DYBoTio/",
    className: "facebook",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

// Content categories
const categories = [
  {
    title: "Ancient Civilizations",
    description: "Egypt, Rome, Greece & more",
    icon: "🏛️",
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "Scientific Discoveries",
    description: "Breakthroughs that changed the world",
    icon: "🔬",
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Historical Events",
    description: "Moments that shaped humanity",
    icon: "📜",
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "Famous Figures",
    description: "Leaders, inventors & visionaries",
    icon: "👑",
    color: "from-emerald-500 to-teal-600",
  },
];

// Featured videos (YouTube video IDs)
const featuredVideos = [
  {
    id: "uujFMOZlTBY",
    title: "The Mystery of Ancient Science",
  },
  {
    id: "Ue2zHhFqg_k",
    title: "History Uncovered",
  },
  {
    id: "fxh8mlKdDh0",
    title: "Scientific breakthroughs",
  },
  {
    id: "DIZSVdvn_MA",
    title: "Science & History Insights",
  },
];

// Formatting helper
function formatCount(count: number): string {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + "M+";
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(1) + "K+";
  }
  return count.toString() + "+";
}

// Generate random particles
function generateParticles() {
  const particles = [];
  for (let i = 0; i < 50; i++) {
    const style = {
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 2}s`,
    };
    particles.push(
      <div
        key={i}
        className="particle"
        style={style}
      />
    );
  }
  return particles;
}

export default async function Home() {
  // 1. Fetch YouTube stats
  const ytApiKey = process.env.YOUTUBE_API_KEY;
  const ytChannelId = process.env.YOUTUBE_CHANNEL_ID;

  const ytStats = (ytApiKey && ytApiKey !== "your_api_key_here" && ytChannelId && ytChannelId !== "your_channel_id_here")
    ? await getYouTubeStats(ytApiKey, ytChannelId)
    : null;

  // 2. Get Manual TikTok Stats from Env
  const ttFollowers = parseInt(process.env.TIKTOK_FOLLOWERS || "0");
  const ttViews = parseInt(process.env.TIKTOK_VIEWS || "0");
  const ttVideos = parseInt(process.env.TIKTOK_VIDEOS || "0");

  // 3. Get Manual Facebook Stats from Env
  const fbFollowers = parseInt(process.env.FACEBOOK_FOLLOWERS || "0");
  const fbViews = parseInt(process.env.FACEBOOK_VIEWS || "0");
  const fbVideos = parseInt(process.env.FACEBOOK_VIDEOS || "0");

  // 4. Combine/Aggregate All Stats
  const totalSubscribers = (ytStats?.subscribers || 0) + ttFollowers + fbFollowers;
  const totalViews = (ytStats?.views || 0) + ttViews + fbViews;
  const totalVideos = (ytStats?.videos || 0) + ttVideos + fbVideos;

  const stats = [
    { label: "Videos", value: totalVideos > 0 ? formatCount(totalVideos) : "100+", icon: "🎬" },
    { label: "Community", value: totalSubscribers > 0 ? formatCount(totalSubscribers) : "10K+", icon: "👥" },
    { label: "Total Views", value: totalViews > 0 ? formatCount(totalViews) : "500K+", icon: "👁️" },
  ];

  return (
    <>
      {/* Animated background */}
      <div className="animated-bg" />

      {/* Particle stars */}
      <div className="particles">
        {generateParticles()}
      </div>

      {/* Main content */}
      <div className="flex min-h-screen flex-col items-center px-4 py-12">
        <main className="w-full max-w-4xl">

          {/* Hero Section - Glass card container */}
          <div className="glass-card p-8 sm:p-10 mb-8">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="logo-glow">
                <Image
                  src="/logo.png"
                  alt="Past2Present Logo"
                  width={160}
                  height={160}
                  className="rounded-2xl"
                  priority
                />
              </div>
            </div>

            {/* Brand name */}
            <h1
              className="text-4xl sm:text-5xl font-bold text-center mb-3"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              <span className="text-gradient">Past</span>
              <span className="text-white">2</span>
              <span className="text-gradient">Present</span>
            </h1>

            {/* Tagline */}
            <p className="text-center text-gray-400 mb-8 text-base sm:text-lg leading-relaxed">
              Exploring history and science through engaging short-form videos
            </p>

            {/* Social links */}
            <div className="flex flex-col gap-4 max-w-md mx-auto">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-link ${link.className}`}
                  id={`link-${link.className}`}
                >
                  <span className="icon">{link.icon}</span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="glass-card p-6 sm:p-8 mb-8">
            <h2 className="text-2xl font-bold text-center mb-6 text-white">
              Across <span className="text-gradient">Social Platforms</span>
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-gray-400 text-sm sm:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Course Advertisement Section */}
          <div className="glass-card p-8 mb-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="text-6xl">🤖</div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4 relative z-10">
              Master the Art of <span className="text-gradient">AI Video Creation</span>
            </h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed relative z-10">
              Interested in making engaging historical and scientific videos like these?
              We offer comprehensive **AI Training Courses** to help you build your own channel from scratch.
            </p>
            <div className="flex flex-wrap gap-4 relative z-10">
              <a
                href="mailto:kado.genius@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl text-white font-semibold hover:scale-105 transition-all shadow-lg shadow-cyan-900/20"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Inquire Now
              </a>
            </div>
          </div>

          {/* Content Categories Section */}
          <div className="glass-card p-6 sm:p-8 mb-8">
            <h2 className="text-2xl font-bold text-center mb-6 text-white">
              What We <span className="text-gradient">Cover</span>
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {categories.map((category) => (
                <div
                  key={category.title}
                  className="category-card p-4 rounded-xl bg-gradient-to-br opacity-90 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default"
                  style={{
                    background: `linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.6))`,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <h3 className="font-semibold text-white text-sm sm:text-base">{category.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm">{category.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Videos Section */}
          <div className="glass-card p-6 sm:p-8 mb-8">
            <h2 className="text-2xl font-bold text-center mb-6 text-white">
              Featured <span className="text-gradient">Videos</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuredVideos.map((video, index) => (
                <div
                  key={index}
                  className="aspect-video rounded-xl overflow-hidden bg-gray-800 relative group"
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <a
                href="https://www.youtube.com/@AthuMinKhit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 rounded-full text-white font-semibold hover:scale-105 transition-transform"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                View All Videos
              </a>
            </div>
          </div>

          {/* Contact Section */}
          <div className="glass-card p-8 mb-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-6">
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-white/5 hover:border-white/10 transition-colors">
                <div className="text-3xl mb-3">📧</div>
                <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                <a href="mailto:kado.genius@gmail.com" className="text-cyan-400 hover:text-cyan-300 break-all">
                  kado.genius@gmail.com
                </a>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-white/5 hover:border-white/10 transition-colors">
                <div className="text-3xl mb-3">📱</div>
                <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                <a href="tel:+959420767464" className="text-cyan-400 hover:text-cyan-300">
                  +95 9 420 767464
                </a>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Past2Present. All rights reserved.
          </p>
        </main>
      </div>
    </>
  );
}
