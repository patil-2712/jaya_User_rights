"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiCheckCircle } from "react-icons/hi";

export default function LandingPage() {
  const features = [
    "Procure to Pay – Streamline your procurement and payment processes.",
    "Inventory – Real-time inventory tracking and alerts.",
    "Order to Cash – Manage your sales cycle from order to cash.",
    "Production – Optimize your production processes for better efficiency.",
    "CRM – Enhance customer relationships and support.",
    "Reports – Insightful reports for better decision making.",
  ];

  // Framer motion variants for text animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      }
    },
  };

  const descriptionVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        type: "spring",
        damping: 15,
      }
    },
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay: 1.5,
      }
    },
  };

  return (
    <main className="relative min-h-screen flex flex-col justify-between items-center text-gray-800 px-4 sm:px-6 py-6 overflow-hidden">
      
      {/* Realistic Sunrise Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?q=80&w=2070&auto=format')",
          backgroundSize: "cover",
          backgroundPosition: "center 70%",
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      {/* Alternative: If you want to use a local image, replace the URL above with "/sunrise-bg.jpg" */}
      
      {/* Warm Golden Overlay to enhance the sunrise feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-amber-500/20 via-orange-400/10 to-transparent pointer-events-none"></div>
      
      {/* Soft vignette for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.2)_100%)] pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-10 flex flex-col items-center w-full">
        <div className="relative w-full flex justify-center items-center mb-6">
          <img src="/aits_pig.png" alt="ERP Dashboard" className="h-20 sm:h-28 md:h-36 w-auto drop-shadow-2xl" />
          <img src="/aits_logo.png" alt="AITS ERP Logo" className="absolute right-2 top-0 h-20 sm:h-28 md:h-36 w-auto drop-shadow-2xl" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl md:text-5xl font-bold text-center mb-3 text-white drop-shadow-lg"
        >
          Welcome to <span className="text-amber-300 drop-shadow-md">Jaya Group Of Companies</span>
        </motion.h1>
        
        {/* Description */}
        <motion.p
          variants={descriptionVariants}
          initial="hidden"
          animate="show"
          className="text-center text-sm sm:text-base md:text-lg max-w-2xl text-white/90 drop-shadow-md"
        >
          Manage your sales, purchases, inventory, and business operations from
          one centralized, modern ERP platform.
        </motion.p>
      </header>

      {/* Actions & Features */}
      <div className="relative z-10 flex flex-col items-center gap-6 mt-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/signin"
            className="px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition text-center shadow-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="px-6 py-3 border-2 border-amber-400 text-amber-400 rounded-xl hover:bg-amber-500/20 transition text-center shadow-xl hover:shadow-lg"
          >
            Company Registration
          </Link>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white drop-shadow-md">
          Key Features
        </h2>
        
        {/* Features */}
        <motion.ul
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {features.map((text, idx) => (
            <motion.li
              key={idx}
              className="flex items-start gap-2 text-sm sm:text-base text-white/90 drop-shadow-md"
              variants={itemVariants}
            >
              <HiCheckCircle className="text-amber-400 mt-0.5 shrink-0" />
              <span>{text}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* Footer */}
      <motion.footer
        variants={footerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center text-xs sm:text-sm text-white/80 mt-6 drop-shadow-md"
      >
        &copy; 2025 AITS ERP. All rights reserved.
      </motion.footer>
    </main>
  );
}
