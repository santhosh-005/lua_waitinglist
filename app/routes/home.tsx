import type { Route } from "./+types/home";
import { useNavigate, Form, useActionData, useNavigation } from "react-router";
import { useState, useEffect } from "react";
import { X, Mail, User, CheckCircle, ArrowDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import Footer from "../components/footer";
import { createWaitlistUser } from "../lib/waitlist.server";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const email = formData.get("email");
  const name = formData.get("name");

  if (typeof email !== "string" || typeof name !== "string") {
    return {
      error: "Invalid form data",
    };
  }

  if (!email || !name) {
    return {
      error: "Please fill in all fields",
    };
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      error: "Please enter a valid email address",
    };
  }

  return await createWaitlistUser({ name, email });
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Lua" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  const isSubmitting =
    navigation.formAction === "/" && navigation.state === "submitting";
  const isSubmitted =
    actionData && "success" in actionData && actionData.success;

  const slides = [
    { id: 1, title: "Beautiful Landing Pages" },
    { id: 2, title: "AI-Powered Design" },
    { id: 3, title: "Convert Better" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isWaitlistOpen) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isWaitlistOpen, slides.length]);

  // Handle success response
  useEffect(() => {
    if (actionData && "success" in actionData && actionData.success) {
      setTimeout(() => {
        setIsWaitlistOpen(false);
        setEmail("");
        setName("");
      }, 2000);
    }
  }, [actionData]);

  const scrollToWhySection = () => {
    const element = document.getElementById("why-build-this");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Background Image Section */}
      <div className="absolute inset-0 z-0 min-h-full">
        <img
          src="/hero.png"
          alt="Background"
          className="h-screen w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/10 to-black" />
      </div>

      <section className="relative z-10 flex h-[88vh] w-full flex-col items-center justify-center overflow-hidden">
        {/* Static navbar in hero section */}
        <nav className="absolute top-0 right-0 left-0 z-40">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
            <div className="font-serif text-2xl text-white">Lua</div>
            <div>
              <button
                className="cursor-pointer rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black transition-all hover:bg-white/90"
                onClick={() => setIsWaitlistOpen(true)}
              >
                Join Waitlist
              </button>
            </div>
          </div>
        </nav>
        <div className="relative z-10 mb-8 flex flex-col items-center px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center text-3xl leading-tight font-medium text-white sm:text-4xl md:mb-4 md:text-5xl"
          >
            <span className="pt-0.5 font-serif text-6xl tracking-wide md:pt-0">
              Build Something Tasteful
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 max-w-xl text-center text-lg leading-relaxed text-white/80 md:text-lg"
          >
            Create landing pages that convert and delight users. Say goodbye to
            generic AI-generated designs that everyone can spot.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-4 sm:flex-row sm:gap-6"
          >
            <button
              onClick={() => setIsWaitlistOpen(true)}
              className="cursor-pointer rounded-full bg-white px-4 py-2 text-base font-semibold text-black transition-all duration-200 hover:scale-105 hover:bg-white/90 focus:ring-2 focus:ring-white/25 focus:outline-none"
            >
              Join Waitlist
            </button>
            <button
              onClick={scrollToWhySection}
              className="group flex cursor-pointer items-center gap-2 rounded-full border-2 border-white/20 px-4 py-2 text-base font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/10 focus:ring-2 focus:ring-white/25 focus:outline-none"
            >
              Why Build This?
            </button>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Island navbar - appears after hero scroll */}
      <nav
        className={`fixed top-4 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ease-out ${
          isScrolled
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-12 opacity-0"
        }`}
      >
        <div className="flex w-md items-center justify-between gap-4 rounded-full border border-white/5 bg-black/50 px-3 py-2.5 shadow-[0_0_30px_rgba(255,255,255,0.08),0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          <div className="ml-4 font-serif text-2xl text-white">Lua</div>
          <button
            className="cursor-pointer rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black transition-all hover:bg-white/90"
            onClick={() => setIsWaitlistOpen(true)}
          >
            Join Waitlist
          </button>
        </div>
      </nav>

      {/* Waitlist Modal */}
      <AnimatePresence>
        {isWaitlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setIsWaitlistOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-neutral-900/95 shadow-2xl backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsWaitlistOpen(false)}
                className="absolute top-4 right-4 z-10 cursor-pointer rounded-full p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              {!isSubmitted ? (
                <div className="grid min-h-[400px] md:grid-cols-2">
                  {/* Left Side - Form */}
                  <div className="flex flex-col justify-center p-6 md:p-10">
                    <div className="mb-6">
                      <h3 className="mb-3 font-serif text-2xl font-normal tracking-widest text-white">
                        Join the Waitlist
                      </h3>
                      <p className="font- font-normal text-white/70">
                        Be the first to experience tasteful AI-powered landing
                        page creation. No more generic designs.
                      </p>
                    </div>

                    <Form method="post" className="space-y-5">
                      {actionData?.error && (
                        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                          {actionData.error}
                        </div>
                      )}

                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-white/80"
                        >
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-white/40" />
                          <input
                            id="name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pr-4 pl-11 text-white placeholder:text-white/40 focus:border-white/25 focus:ring-0 focus:outline-none"
                            placeholder="Enter your name"
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-white/80"
                        >
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-white/40" />
                          <input
                            id="email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pr-4 pl-11 text-white placeholder:text-white/40 focus:border-white/25 focus:ring-0 focus:outline-none"
                            placeholder="Enter your email"
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full cursor-pointer rounded-lg bg-white py-3 font-semibold text-black transition-all duration-200 hover:bg-white/90 focus:ring-2 focus:ring-white/25 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isSubmitting ? "Joining..." : "Join Waitlist"}
                      </button>
                    </Form>
                  </div>

                  {/* Right Side - Carousel */}
                  <div className="relative flex items-center justify-center bg-neutral-950/50 p-6 md:p-10">
                    <div className="w-full max-w-xs">
                      {/* Mac Window Frame */}
                      <div className="rounded-lg bg-neutral-800 p-1 shadow-xl">
                        {/* Window Controls */}
                        <div className="flex items-center gap-2 px-3 py-2">
                          <div className="h-2.5 w-2.5 rounded-full bg-red-400"></div>
                          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400"></div>
                          <div className="h-2.5 w-2.5 rounded-full bg-green-400"></div>
                        </div>

                        {/* Window Content */}
                        <div className="relative h-36 overflow-hidden rounded-b-md bg-white">
                          {slides.map((slide, index) => (
                            <motion.div
                              key={slide.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{
                                opacity: currentSlide === index ? 1 : 0,
                                x: currentSlide === index ? 0 : 20,
                              }}
                              transition={{ duration: 0.6 }}
                              className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-neutral-100 to-neutral-200"
                            >
                              <div className="p-3 text-center">
                                <div className="mx-auto mb-2 h-5 w-20 animate-pulse rounded bg-neutral-300"></div>
                                <div className="space-y-1.5">
                                  <div className="h-1 w-full rounded bg-neutral-300/60"></div>
                                  <div className="h-1 w-4/5 rounded bg-neutral-300/60"></div>
                                  <div className="h-1 w-3/4 rounded bg-neutral-300/60"></div>
                                </div>
                                <div className="mt-2 text-xs font-medium text-neutral-600">
                                  {slide.title}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Carousel Indicators */}
                      <div className="mt-4 flex justify-center gap-2">
                        {slides.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`h-1.5 w-6 rounded-full transition-all duration-300 ${
                              currentSlide === index
                                ? "bg-white"
                                : "bg-white/30 hover:bg-white/50"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-700">
                      <Mail className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mb-4 text-2xl font-semibold text-white">
                      You're on the waitlist!
                    </h3>
                    <p className="mx-auto mb-6 max-w-md leading-relaxed text-neutral-400">
                      Thanks for registering! We've received your information
                      and will notify you via email as soon as a spot becomes
                      available.
                    </p>
                    <div className="text-sm text-neutral-500">
                      Questions?{" "}
                      <span className="cursor-pointer text-white hover:underline">
                        Contact Support
                      </span>
                    </div>
                  </motion.div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sample Sites Section */}
      <section className="relative z-20 -mt-20 w-full px-4 pt-16 md:-mt-48">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-4 text-left"
          >
            <h2 className="text-lg font-medium text-white/90">
              See What's possible with Lua
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Sample Site Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              {/* Mac Window Frame */}
              <div className="relative mb-4 overflow-hidden rounded-lg bg-neutral-800/50 p-1">
                {/* Window Controls */}
                <div className="flex items-center gap-2 rounded-t-md bg-neutral-900/80 px-3 py-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                  </div>
                </div>
                {/* Screen Content */}
                <div className="flex aspect-video items-center justify-center rounded-b-md bg-linear-to-br from-neutral-700/50 to-neutral-800/50 p-8">
                  <div className="text-center"></div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  Portfolio Site
                </h3>
                <p className="text-sm text-white/60">
                  Professional portfolio with modern design
                </p>
              </div>
            </motion.div>

            {/* Sample Site Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              {/* Mac Window Frame */}
              <div className="relative mb-4 overflow-hidden rounded-lg bg-neutral-800/50 p-1">
                {/* Window Controls */}
                <div className="flex items-center gap-2 rounded-t-md bg-neutral-900/80 px-3 py-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                  </div>
                </div>
                {/* Screen Content */}
                <div className="flex aspect-video items-center justify-center rounded-b-md bg-linear-to-br from-neutral-700/50 to-neutral-800/50 p-8">
                  <div className="text-center"></div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  E-commerce Store
                </h3>
                <p className="text-sm text-white/60" id="why-build-this">
                  Modern online store with cart functionality
                </p>
              </div>
            </motion.div>

            {/* Sample Site Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              {/* Mac Window Frame */}
              <div className="relative mb-4 overflow-hidden rounded-lg bg-neutral-800/50 p-1">
                {/* Window Controls */}
                <div className="flex items-center gap-2 rounded-t-md bg-neutral-900/80 px-3 py-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
                  </div>
                </div>
                {/* Screen Content */}
                <div className="flex aspect-video items-center justify-center rounded-b-md bg-linear-to-br from-neutral-700/50 to-neutral-800/50 p-8">
                  <div className="text-center"></div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  Mobile App Landing
                </h3>
                <p className="text-sm text-white/60">
                  App showcase with download links
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Build This Section */}
      <section className="mt-28 mb-36 w-full p-4">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <h2 className="mb-8 text-center text-3xl font-semibold text-white">
              Why We Built Lua
            </h2>
          </motion.div>

          <div className="mx-auto w-fit overflow-hidden rounded-4xl bg-linear-to-br from-purple-300/20 to-neutral-900 p-1.5 shadow-lg">
            <div className="w-fit overflow-hidden rounded-[28px] border border-neutral-700/40">
              <div className="grid max-w-5xl grid-cols-1 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col gap-3 bg-neutral-900 px-5 py-5 text-left shadow-sm transition-all duration-150 ease-in-out"
                >
                  <div className="flex flex-col gap-0">
                    <h3 className="text-lg font-semibold text-white">
                      The Problem
                    </h3>
                    <p className="mt-2 text-base text-neutral-400">
                      Current AI tools are predictable and generic
                    </p>
                  </div>

                  <div className="mt-2 flex-1 lg:mb-6">
                    <ul className="flex flex-col gap-3 text-base text-neutral-300">
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <X className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          AI tools generate predictable, template-like designs
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <X className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          Everyone's landing page looks the same
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <X className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          No room for creativity or brand personality
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <X className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          Users can instantly spot "AI-generated" designs
                        </span>
                      </li>
                    </ul>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col gap-3 bg-linear-to-bl from-purple-700/20 to-neutral-900 px-5 py-5 text-left shadow-lg transition-all duration-150 ease-in-out"
                >
                  <div className="absolute top-4 right-4 z-10 flex items-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-transparent bg-black/40 px-2 py-1 text-[11px] font-medium text-white transition-all duration-150 ease-in-out">
                      Our Solution
                    </span>
                  </div>

                  <div className="flex flex-col gap-0">
                    <h3 className="text-lg font-semibold text-white">
                      Lua Approach
                    </h3>
                    <p className="mt-2 text-base text-neutral-400">
                      AI that understands taste and creativity
                    </p>
                  </div>

                  <div className="mt-2 flex-1 lg:mb-6">
                    <ul className="flex flex-col gap-3 text-base text-neutral-300">
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <Check className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          AI that understands design principles and taste
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <Check className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          Share inspiration to guide your unique vision
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <Check className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          Create landing pages that feel authentically yours
                        </span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border text-white transition-all duration-150 ease-in-out",
                            "border-neutral-700/40",
                            "bg-neutral-800",
                          )}
                        >
                          <Check className="mt-px h-2.5 w-2.5" />
                        </span>
                        <span className="leading-tight text-neutral-200">
                          Convert better with thoughtful, intentional design
                        </span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
