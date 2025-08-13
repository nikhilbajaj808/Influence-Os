import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Header() {
  const [activeBtn, setActiveBtn] = useState(null);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  const handleClick = (btnName) => {
    setActiveBtn(null);
    requestAnimationFrame(() => setActiveBtn(btnName));

    if (btnName === "Generate") {
      setMessage("Hii user");
    } else if (btnName === "Schedule") {
      const today = new Date();
      setMessage(
        today.toLocaleDateString("en-GB", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );
    } else {
      setMessage("");
    }

    setShowMessage(false);
    requestAnimationFrame(() => setShowMessage(true));
    setTimeout(() => setShowMessage(false), 5000);
    setTimeout(() => setActiveBtn(null), 2000);
  };

  return (
    <header className="border-b border-white/10 relative">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        {/* Logo + Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-400 to-blue-300 flex items-center justify-center text-black font-bold">
            IO
          </div>
          <div>
            <h1 className="text-lg font-semibold">Influence OS</h1>
            <p className="text-sm text-slate-300 relative inline-block">
              <span>AI Powered LinkedIn Content Made Simple</span>
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="absolute bottom-0 left-0 h-[2px] bg-white"
              />
            </p>
          </div>
        </div>

        {/* Centered Prompt Above Nav */}
        <div className="flex flex-col items-center w-full sm:w-auto">
          <AnimatePresence>
            {showMessage && (
              <motion.div
                key="message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mb-2 text-white font-bold text-lg text-center"
              >
                {message}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <nav className="flex flex-wrap sm:flex-nowrap items-center gap-3 justify-center">
            {["Dashboard", "Generate", "Schedule"].map((label) => (
              <motion.button
                key={label}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleClick(label)}
                className={`btn flex-1 sm:flex-none text-center ${
                  activeBtn === label ? "btn-underline" : ""
                }`}
              >
                {label}
              </motion.button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
