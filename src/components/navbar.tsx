/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Home,
  ShoppingCart,
  LogIn,
  Globe,
  LogOut,
  UserCircle,
  ChevronDown,
  User as UserPen,
  GalleryThumbnails,
  DollarSign,
  MessageSquareShare,
  Fish,
  Heart,
  Sparkles,
  Gamepad2
} from "lucide-react";
import { signOutAction } from "@/DB-Access/authActions";
import { loveYaFont } from "@/lib/fonts";
import { User } from "@supabase/supabase-js";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import Link from "next/link";
import { link } from "fs";

interface NavbarProps {
  user: User | null;
}

const Navbar: React.FC<NavbarProps> = ({ user = null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [currentPath, setCurrentPath] = useState(
    "/" + pathname.split("/")[1] || "/"
  );
  const { setShowCart, items } = useCart();
  const cartItems = items;

  const totalItems = cartItems.reduce((total, cartItem) => {
    const item = cartItems.find((i: { id: any }) => i.id === cartItem.id);
    return total + (item?.quantity || 0);
  }, 0);

  useEffect(() => {
    console.log(`Current path: ${currentPath}`);
  }, [currentPath]);

  const menuItems = [
    { name: "Home", link: "/", icon: Home },
    { name: "Adopt", link: "/adopt", icon: GalleryThumbnails },
    { name: "Donate", link: "/donate", icon: DollarSign },
    { name: "Games", link: "/games", icon: Gamepad2 },
    // { name: "Contact", link: "/contact", icon: MessageSquareShare },
    { name: "About", link: "/about-us", icon: Globe },
    { name: "Cart", link: "#", icon: ShoppingCart },
    user
      ? { name: "Account", link: "#", icon: UserCircle }
      : { name: "Sign In", link: "/sign-in", icon: LogIn },
  ];

  const profileItems = [
    { name: "Dashboard", link: "/dashboard", icon: UserPen },
    { name: "Log Out", link: "#", icon: LogOut },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // const handleMouseMove = (e: MouseEvent) => {
    //   setMousePosition({ x: e.clientX, y: e.clientY });
    // };

    window.addEventListener("scroll", handleScroll);
    // window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      // window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleMenuClick = (name: string, link: string) => {
    if (name === "Cart") {
      setShowCart(true);
      setIsOpen(false)
      return;
    } else if (link !== "#") {
      setCurrentPath(link);
      handleNavigation(link);
    }
    setIsOpen(false);
  };

  const handleNavigation = (link: string) => {
    setIsLoading(true);
    
    // Simulate loading time and navigate
    setTimeout(() => {
      router.push(link);
      setTimeout(() => {
        setIsLoading(false);
      }, 500); // Keep loading bar for a bit after navigation
    }, 100);
  };

  const handleSignOut = () => {
    console.log("Signing out...");
    setShowAccountDropdown(false);
    signOutAction();
  };

  const MotionLink = motion.create(Link);

  return (
    <>
      {/* Loading Progress Bar */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-[60] h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 shadow-lg"
            style={{ transformOrigin: "left" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cursor follower effect */}
      {/* <motion.div
        className="fixed top-0 left-0 w-6 h-6 border border-cyan-400 rounded-full blur-sm pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 27,
        }}
      /> */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
          duration: 0.8,
        }}
        className={`fixed z-50 left-1/2 -translate-x-1/2 mt-4 w-[95%] max-w-7xl transition-all duration-700
          ${
            isScrolled
              ? "rounded-xl shadow-xl backdrop-blur-xl"
              : "bg-transparent border-none shadow-none"
          }
          ${loveYaFont.className}`}
      >
        {/* Animated background gradient */}
        {/* <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-cyan-500/5 to-purple-600/5"
          animate={{
            opacity: isHovering ? 1 : 0,
            background: [
              // "linear-gradient(90deg, rgba(59,130,246,0.05) 0%, rgba(6,182,212,0.05) 50%, rgba(147,51,234,0.05) 100%)",
              // "linear-gradient(90deg, rgba(147,51,234,0.05) 0%, rgba(59,130,246,0.05) 50%, rgba(6,182,212,0.05) 100%)",
              // "linear-gradient(90deg, rgba(6,182,212,0.05) 0%, rgba(147,51,234,0.05) 50%, rgba(59,130,246,0.05) 100%)",
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        /> */}

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/40 rounded-full"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
          />
        ))}

        <nav
          className={`py-4 flex items-center justify-between px-6 w-full lg:max-w-7xl mx-auto relative rounded-2xl transition-all duration-700
          ${
            isScrolled
              ? "border border-blue-500/30 bg-slate-900/80 shadow-[0_0_15px_rgba(59,130,246,0.25)] backdrop-blur-xl"
              : "bg-transparent border-none shadow-none"
          }
          `}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 relative"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 2,
              }}
              whileHover={{
                scale: 1.3,
                rotate: [0, 15, -15, 0],
                transition: { duration: 0.6 },
              }}
              className="relative p-4 rounded-3xl bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-purple-500/20 border border-blue-400/40 backdrop-blur-sm"
            >
              <Fish className="w-10 h-10 text-blue-400" />

              {/* Animated rings around logo */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-cyan-400/30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-3xl border border-blue-400/20"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              />

              {/* Sparkle effects */}
              <motion.div
                animate={{
                  scale: [0, 1, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
                className="absolute -top-2 -right-2 w-4 h-4"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </motion.div>

              <motion.div
                animate={{
                  scale: [0, 1, 0],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  delay: 1,
                }}
                className="absolute -bottom-1 -left-1 w-3 h-3"
              >
                <Heart className="w-3 h-3 text-pink-400" />
              </motion.div>
            </motion.div>

            <motion.div whileHover={{ x: 8 }} className="flex flex-col">
              <motion.span
                className="text-3xl font-bold tracking-wide text-white relative"
                whileHover={{
                  textShadow: "0 0 20px rgba(59,130,246,0.8)",
                }}
              >
                Adopt-a-Fin
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-lg blur-sm"
                  animate={{
                    opacity: [0, 0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.span>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
                className="h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 rounded-full relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 3,
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            {menuItems.map((item, index) => {
              const isActive = currentPath === item.link;
              const Icon = item.icon;

              if (item.name === "Cart") {
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="relative"
                  >
                    <motion.button
                      onClick={() => handleMenuClick(item.name, item.link)}
                      whileHover={{
                        scale: 1.1,
                        y: -3,
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="relative px-5 py-3 mx-1 rounded-2xl text-white/80 hover:text-white transition-all duration-300 group"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                        whileHover={{
                          background: [
                            "linear-gradient(90deg, rgba(59,130,246,0) 0%, rgba(6,182,212,0.4) 50%, rgba(147,51,234,0) 100%)",
                            // "linear-gradient(90deg, rgba(147,51,234,0) 0%, rgba(59,130,246,0.2) 50%, rgba(6,182,212,0) 100%)",
                          ],
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />

                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="flex items-center gap-3 relative z-10"
                      >
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <Icon className="w-5 h-5" />
                        </motion.div>
                        <span className="font-medium">{item.name}</span>
                      </motion.div>

                      {/* Enhanced cart badge */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.2 }}
                        className="absolute -top-0 -right-0 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg"
                      >
                        <motion.span
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          {totalItems}
                        </motion.span>
                        <motion.div
                          className="absolute inset-0 rounded-full bg-red-400"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>
                    </motion.button>
                  </motion.div>
                );
              }

              if (item.name === "Account") {
                return (
                  <motion.div
                    key="Account"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    onMouseEnter={() => setShowAccountDropdown(true)}
                    onMouseLeave={() => setShowAccountDropdown(false)}
                    className="relative"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1, y: -3 }}
                      className="relative px-5 py-3 mx-1 rounded-2xl text-white/80 hover:text-white transition-all duration-300 group overflow-hidden"
                    >
                      <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div className="flex items-center gap-3 relative z-10">
                        <UserCircle className="w-5 h-5" />
                        <span className="font-medium">Account</span>
                        <motion.div
                          animate={{ rotate: showAccountDropdown ? 180 : 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </motion.button>

                    <AnimatePresence>
                      {showAccountDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 15, scale: 0.9 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full right-0 w-64 z-50 pt-2"
                        >
                          <motion.div
                            className="bg-slate-800/95 backdrop-blur-2xl border border-slate-700/50 rounded-3xl shadow-2xl p-3 relative overflow-hidden"
                            whileHover={{
                              boxShadow:
                                "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(59, 130, 246, 0.1)",
                            }}
                            transition={{ duration: 0.4 }}
                          >
                            {/* Animated background */}
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-purple-500/5"
                              animate={{
                                background: [
                                  "linear-gradient(135deg, rgba(59,130,246,0.05) 0%, rgba(6,182,212,0.05) 50%, rgba(147,51,234,0.05) 100%)",
                                  "linear-gradient(135deg, rgba(147,51,234,0.05) 0%, rgba(59,130,246,0.05) 50%, rgba(6,182,212,0.05) 100%)",
                                ],
                              }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            />

                            {profileItems.map((profileItem, idx) => (
                              <motion.div
                                key={profileItem.name}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                              >
                                {profileItem.name === "Log Out" ? (
                                  <motion.button
                                    onClick={handleSignOut}
                                    whileHover={{
                                      x: 8,
                                      backgroundColor: "rgba(239, 68, 68, 0.1)",
                                      scale: 1.02,
                                    }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full flex items-center gap-4 px-4 py-4 text-left text-white/80 hover:text-red-400 rounded-2xl transition-all duration-200 relative overflow-hidden group"
                                  >
                                    <motion.div
                                      whileHover={{ rotate: 15 }}
                                      className="relative z-10"
                                    >
                                      <profileItem.icon className="w-5 h-5" />
                                    </motion.div>
                                    <span className="font-medium relative z-10">
                                      {profileItem.name}
                                    </span>
                                    <motion.div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/5 to-red-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                  </motion.button>
                                ) : (
                                  <MotionLink
                                    href={profileItem.link}
                                    onClick={() => {
                                      setCurrentPath(profileItem.link);
                                      setShowAccountDropdown(false);
                                      handleNavigation(profileItem.link);
                                    }}
                                    whileHover={{
                                      x: 8,
                                      backgroundColor:
                                        "rgba(59, 130, 246, 0.1)",
                                      scale: 1.02,
                                    }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center gap-4 px-4 py-4 text-white/80 hover:text-cyan-400 rounded-2xl transition-all duration-200 relative overflow-hidden group"
                                  >
                                    <motion.div
                                      whileHover={{ rotate: 15 }}
                                      className="relative z-10"
                                    >
                                      <profileItem.icon className="w-5 h-5" />
                                    </motion.div>
                                    <span className="font-medium relative z-10">
                                      {profileItem.name}
                                    </span>
                                    <motion.div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                  </MotionLink>
                                )}
                              </motion.div>
                            ))}
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="relative hover:drop-shadow-[0_0_10px_#07cced] transition-all duration-300"
                >
                  <MotionLink
                    href={item.link}
                    onClick={() => handleMenuClick(item.name, item.link)}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative block px-5 py-3 mx-1 rounded-2xl transition-all duration-300 group overflow-hidden ${
                      isActive
                        ? "text-blue-400 bg-blue-500/10 shadow-lg shadow-blue-500/20"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-4 relative z-10">
                      <motion.div whileHover={{ rotate: 10 }}>
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <span className="font-medium">{item.name}</span>
                    </div>

                    {/* Fix: put the bg animation here inside the block container */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-500/20 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />

                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-purple-500/20 border border-blue-400/40"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}
                  </MotionLink>
                </motion.div>
              );
            })}
          </div>

          {/* Enhanced Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative p-3 rounded-2xl bg-slate-800/50 text-white border border-slate-700/50 backdrop-blur-sm overflow-hidden group"
          >
            <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative z-10"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.div>
          </motion.button>
        </nav>
      </motion.header>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 bg-slate-900/98 backdrop-blur-2xl z-40 overflow-hidden"
          >
            {/* Animated background elements */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-cyan-900/20 to-purple-900/20"
              animate={{
                background: [
                  "linear-gradient(135deg, rgba(30,58,138,0.2) 0%, rgba(22,78,99,0.2) 50%, rgba(88,28,135,0.2) 100%)",
                  "linear-gradient(135deg, rgba(88,28,135,0.2) 0%, rgba(30,58,138,0.2) 50%, rgba(22,78,99,0.2) 100%)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating elements */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-blue-400/30 rounded-full"
                animate={{
                  x: [0, 200, 0],
                  y: [0, -100, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 6 + i,
                  repeat: Infinity,
                  delay: i * 0.8,
                  ease: "easeInOut",
                }}
                style={{
                  left: `${5 + i * 12}%`,
                  top: `${10 + (i % 4) * 20}%`,
                }}
              />
            ))}

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col justify-center items-center h-full gap-6 px-6 relative z-10"
            >
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = currentPath === item.link;

                if (item.name === "Account" && user) {
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="text-center"
                    >
                      <motion.button
                        onClick={() =>
                          setShowAccountDropdown(!showAccountDropdown)
                        }
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-4 text-2xl font-medium text-white/90 hover:text-blue-400 transition-colors relative group"
                      >
                        <motion.div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <motion.div
                          whileHover={{ rotate: 15 }}
                          className="relative z-10"
                        >
                          <Icon className="w-8 h-8" />
                        </motion.div>
                        <span className="relative z-10">{item.name}</span>
                        <motion.div
                          animate={{ rotate: showAccountDropdown ? 180 : 0 }}
                          className="relative z-10"
                        >
                          <ChevronDown className="w-6 h-6" />
                        </motion.div>
                      </motion.button>

                      <AnimatePresence>
                        {showAccountDropdown && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-6 space-y-1"
                          >
                            {profileItems.map((profileItem, idx) => (
                              <motion.div
                                key={profileItem.name}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                              >
                                {profileItem.name === "Log Out" ? (
                                  <motion.button
                                    onClick={handleSignOut}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center gap-3 text-lg text-white/70 hover:text-red-400 transition-colors relative group"
                                  >
                                    <motion.div className="absolute -inset-3 bg-red-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <motion.div
                                      whileHover={{ rotate: 15 }}
                                      className="relative z-10"
                                    >
                                      <profileItem.icon className="w-6 h-6" />
                                    </motion.div>
                                    <span className="relative z-10">
                                      {profileItem.name}
                                    </span>
                                  </motion.button>
                                ) : (
                                  <MotionLink
                                    href={profileItem.link}
                                    onClick={() => {
                                      handleMenuClick(
                                        profileItem.name,
                                        profileItem.link
                                      );
                                      setShowAccountDropdown(false);
                                      handleNavigation(profileItem.link);
                                    }}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center gap-3 text-lg text-white/70 hover:text-blue-400 transition-colors relative group"
                                  >
                                    <motion.div className="absolute -inset-3 bg-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <motion.div
                                      whileHover={{ rotate: 15 }}
                                      className="relative z-10"
                                    >
                                      <profileItem.icon className="w-6 h-6" />
                                    </motion.div>
                                    <span className="relative z-10">
                                      {profileItem.name}
                                    </span>
                                  </MotionLink>
                                )}
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <MotionLink
                      href={item.link}
                      onClick={() => handleMenuClick(item.name, item.link)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-4 text-2xl font-medium transition-colors relative group ${
                        isActive
                          ? "text-blue-400"
                          : "text-white/90 hover:text-blue-400"
                      }`}
                    >
                      <motion.div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <motion.div
                        whileHover={{ rotate: 15 }}
                        className="relative z-10"
                      >
                        <Icon className="w-8 h-8" />
                      </motion.div>
                      <span className="relative z-10">{item.name}</span>
                      {item.name === "Cart" && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          whileHover={{ scale: 1.2 }}
                          className="w-7 h-7 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-sm font-bold text-white relative z-10"
                        >
                          <motion.span
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            {totalItems}
                          </motion.span>
                        </motion.div>
                      )}
                    </MotionLink>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
