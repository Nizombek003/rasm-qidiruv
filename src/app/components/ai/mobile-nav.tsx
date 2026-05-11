import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { X, Menu, Home, Search, User, Settings, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { icon: <Home className="w-5 h-5" />, label: "Bosh sahifa", path: "/" },
    { icon: <Search className="w-5 h-5" />, label: "Qidiruv", path: "/dashboard" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "Admin", path: "/admin" },
    { icon: <User className="w-5 h-5" />, label: "Profil", path: "/auth" },
    { icon: <Settings className="w-5 h-5" />, label: "Sozlamalar", path: "#" },
  ];

  const handleNavigate = (path: string) => {
    if (path !== "#") {
      navigate(path);
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 right-4 z-50 p-3 rounded-xl bg-[rgba(17,24,39,0.8)] backdrop-blur-xl border border-[rgba(139,92,246,0.3)] hover:border-[rgba(139,92,246,0.6)] transition-all"
      >
        <Menu className="w-6 h-6 text-white" />
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-[#111827] border-l border-[rgba(139,92,246,0.3)] z-50 lg:hidden overflow-y-auto"
            >
              {/* Header */}
              <div className="p-6 border-b border-[rgba(139,92,246,0.2)]">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                    VisionFind AI
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg hover:bg-[rgba(139,92,246,0.1)] transition-all"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                </div>

                {/* User Info */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center">
                    <span className="text-sm font-bold">JD</span>
                  </div>
                  <div>
                    <div className="font-medium text-white">Javohir Dev</div>
                    <div className="text-xs text-white/60">Pro Plan</div>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <nav className="p-6 space-y-2">
                {menuItems.map((item, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => handleNavigate(item.path)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:bg-[rgba(139,92,246,0.1)] hover:text-white transition-all"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
