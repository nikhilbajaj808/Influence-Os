import { useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [selectedDate, setSelectedDate] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };

  const letterVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { type: "spring", damping: 12, stiffness: 200 },
    },
  };

  const headingText = "AI-powered LinkedIn Content — Made Simple";
  const devLine =
    "Influence OS analyzes your profile, researches trends, writes high-quality posts, schedules them and measures impact — all from a single dashboard.";
  const words = devLine.split(" ");

  const handleGenerate = async () => {
    if (!selectedDate) {
      alert("Please select a date first!");
      return;
    }

    setLoading(true);
    setAiPrompt("");

    const samplePrompts = [
      `🌟 On ${selectedDate}, share a personal success story highlighting your resilience.`,
      `💡 For ${selectedDate}, inspire your audience with a short career lesson.`,
      `🚀 On ${selectedDate}, talk about a challenge you overcame in your profession.`,
      `📈 ${selectedDate} is perfect for posting your top 3 career tips.`,
      `🤝 Use ${selectedDate} to thank a mentor who shaped your journey.`,
      `🔥 Make ${selectedDate} the day you share your boldest career insight.`,
      `✨ On ${selectedDate}, tell a story that shaped your work ethic.`,
      `📊 Share key industry insights for ${selectedDate} to position yourself as a thought leader.`,
    ];

    const randomPrompt =
      samplePrompts[Math.floor(Math.random() * samplePrompts.length)];
    setAiPrompt(randomPrompt);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Generate a professional and engaging LinkedIn post idea for ${selectedDate}. Make it inspiring, concise, and relevant to career growth.`,
          type: "single",
        }),
      });

      const data = await res.json();

      if (data.error) {
        setAiPrompt(`⚠️ ${data.error}`);
      } else if (data.content) {
        setAiPrompt(data.content);
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <section className="text-center my-12 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <motion.h2
        className="font-extrabold mb-4 leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl break-words text-balance px-2 relative inline-block"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ wordBreak: "break-word", maxWidth: "100%" }}
      >
        {headingText.split("").map((char, index) => (
          <motion.span key={index} variants={letterVariants}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}

        <motion.span
          className="absolute bottom-[-6px] left-0 h-[3px] bg-white rounded-full"
          style={{ width: "100%" }}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.5 }}
        />
      </motion.h2>

      {/* Subtext */}
      <motion.p
        className="relative max-w-2xl mx-auto text-slate-300 mb-6 overflow-hidden text-sm sm:text-base"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.04, delayChildren: 0.4 } },
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block mr-[0.35ch]"
            variants={{
              hidden: { opacity: 0, y: 8, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.5, ease: "easeOut" },
              },
            }}
          >
            {word}
          </motion.span>
        ))}
        <motion.span
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 1 }}
          style={{ pointerEvents: "none" }}
        />
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="inline-flex gap-3 flex-wrap justify-center"
      >
        <button
          onClick={handleGenerate}
          className="btn bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Content"}
        </button>
        <button
          onClick={() => setShowCalendar(true)}
          className="btn bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
        >
          Open Calendar
        </button>
      </motion.div>

      {/* Calendar Picker with always black bold text */}
      {showCalendar && (
        <div className="mt-4 relative inline-block">
          {!selectedDate && (
            <span className="absolute left-3 top-2.5 text-black font-bold pointer-events-none">
              dd-mm-yyyy
            </span>
          )}
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setShowCalendar(false);
            }}
            className="border border-gray-300 p-2 rounded-lg text-black font-bold bg-white"
          />
        </div>
      )}

      {/* Selected Date */}
      {selectedDate && !showCalendar && (
        <div className="mt-4 text-white font-semibold">
          ✅ Date selected: {selectedDate}
        </div>
      )}

      {/* AI Prompt Output */}
      {aiPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glow-card mt-6 p-4 max-w-xl mx-auto text-left text-sm sm:text-base"
        >
          {aiPrompt}
        </motion.div>
      )}
    </section>
  );
}
