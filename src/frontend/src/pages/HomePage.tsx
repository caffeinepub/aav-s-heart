import { Camera, Gamepad2, Heart, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import type { Page } from "../App";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const quickLinks = [
  {
    page: "memories" as Page,
    title: "Our Memories",
    description: "Every moment we've shared, captured and cherished forever.",
    emoji: "📸",
    icon: Camera,
  },
  {
    page: "his-hobbies" as Page,
    title: "My Hobbies",
    description: "Things that make me, me — passions, interests & adventures.",
    emoji: "🎮",
    icon: Gamepad2,
  },
  {
    page: "her-hobbies" as Page,
    title: "Her Hobbies",
    description: "Everything that makes her sparkle and shine every day.",
    emoji: "✨",
    icon: Sparkles,
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      <section
        className="relative min-h-[75vh] flex items-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-romantic.dim_1400x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(114,47,55,0.88) 0%, rgba(114,47,55,0.55) 60%, transparent 100%)",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 fill-[#00BCD4] text-[#00BCD4]" />
              <span className="text-[#00BCD4] text-sm font-semibold tracking-widest uppercase">
                Private &amp; Sacred
              </span>
            </div>
            <h1
              className="text-5xl md:text-6xl font-bold text-white leading-tight mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Welcome to
              <br />
              <span style={{ color: "#00BCD4" }}>Aav's Heart</span>
            </h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Our Private Haven of Memories &amp; Love
            </p>
            <button
              type="button"
              data-ocid="home.explore_button"
              onClick={() => onNavigate("memories")}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-sm uppercase tracking-wider transition-all hover:brightness-110 hover:scale-105 active:scale-95"
              style={{ background: "#00BCD4" }}
            >
              Explore Our Story ♥
            </button>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl font-bold mb-3"
              style={{
                color: "#722F37",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Our Little World
            </h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto">
              Navigate through our shared spaces — memories, passions, and
              everything in between.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {quickLinks.map(({ page, title, description, emoji }, i) => (
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              >
                <button
                  type="button"
                  data-ocid={`home.${page}.card`}
                  onClick={() => onNavigate(page)}
                  className="w-full text-left p-6 rounded-2xl border border-gray-100 hover:border-[#722F37]/20 transition-all group bg-white"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform"
                    style={{ background: "rgba(114,47,55,0.08)" }}
                  >
                    {emoji}
                  </div>
                  <h3
                    className="text-lg font-bold mb-2 group-hover:text-[#722F37] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {description}
                  </p>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-16 px-4"
        style={{
          background: "linear-gradient(135deg, #722F37 0%, #4a1e26 100%)",
        }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <Heart className="w-8 h-8 fill-[#00BCD4] text-[#00BCD4] mx-auto mb-6" />
          <blockquote
            className="text-2xl md:text-3xl font-bold italic text-white/90 leading-relaxed"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            “In all the world, there is no heart for me like yours. In all the
            world, there is no love for you like mine.”
          </blockquote>
          <p className="mt-4 text-white/40 text-sm tracking-widest uppercase">
            — Maya Angelou
          </p>
        </div>
      </section>
    </div>
  );
}
