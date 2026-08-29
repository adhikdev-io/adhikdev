"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Award,
  ArrowUpRight,
  Download,
  FileText,
  Medal,
  Lock,
  Unlock,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import TextScrambleLoop from "./ui/text-scramble-effect";

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  type: "work" | "achievement";
  link?: string;
  experienceCertificate?: string;
  image?: string;
  codeExample?: string;
  contentType?: "code" | "text";
}

interface certification {
  title: string;
  badge?: string;
  issuer: string;
}

export default function ExperienceSection() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [hoveredAchievement, setHoveredAchievement] = useState<number | null>(
    null,
  );

  // Debug state
  console.log("🔍 Current hovered achievement:", hoveredAchievement);

  const workExperiences: Experience[] = [
    {
      title: "Started Learning Web Development",
      company: "Self-Taught Journey",
      period: "2024",
      description:
        "Began my journey as a self-taught developer. Learned HTML5, CSS, and JavaScript fundamentals. Built first practice projects to strengthen my foundation in web development.",
      type: "work",
      link: "https://github.com/adhikdev-io",
    },
    {
      title: "First Client Project - Business Website",
      company: "Freelance",
      period: "2024",
      description:
        "Built my first client project - a business information website. Used HTML5, CSS, and JavaScript to create a responsive site. This marked the beginning of my freelance career with real-world experience.",
      type: "work",
      link: "https://github.com/adhikdev-io",
    },
    {
      title: "Advanced to React & Modern Stack",
      company: "Freelance Development",
      period: "2024-2025",
      description:
        "Leveled up my skills by learning React.js and Tailwind CSS. Started building more complex projects including e-commerce platforms and slot booking systems for clients.",
      type: "work",
      link: "https://github.com/adhikdev-io",
    },
    {
      title: "Expanded Services",
      company: "Full-Stack Freelance",
      period: "2025",
      description:
        "Expanded beyond web development to offer graphic design services, email marketing templates, and video editing. Started using AI tools to streamline workflows and increase productivity.",
      type: "work",
      link: "https://github.com/adhikdev-io",
    },
    {
      title: "Current - Scaling Freelance Work",
      company: "Independent Freelancer",
      period: "2025 - Present",
      description:
        "Managing multiple client projects while balancing studies. Offering comprehensive freelance solutions combining web development, design, and AI-powered tools. Using Python for backend work when needed.",
      type: "work",
      link: "https://github.com/adhikdev-io",
    },
  ];

  const services: Experience[] = [
    {
      title: "Web Development",
      company: "Custom Solutions",
      period: "Specialized",
      description:
        "Building responsive, modern websites for small businesses. From e-commerce platforms to business information sites, I create websites that look great and perform well across all devices.",
      type: "achievement",
      image: "/services/webdev.jpg",
      codeExample: `<div class="container">
  <nav class="navbar">
    <a href="#home">Home</a>
  </nav>
  <section class="hero">
    <h1>Welcome</h1>
  </section>
</div>`,
      contentType: "code",
    },
    {
      title: "Graphic Design",
      company: "Creative Services",
      period: "Available",
      description:
        "Professional graphic design including logos, banners, social media graphics, and brand identity design. I help businesses establish a strong visual presence.",
      type: "achievement",
      image: "/services/design.jpg",
      codeExample: `.design-gradient {
  background: linear-gradient(135deg,
    #667eea 0%,
    #764ba2 100%);
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
}`,
      contentType: "code",
    },
    {
      title: "Email Marketing",
      company: "Digital Marketing",
      period: "Specialized",
      description:
        "Designing and setting up email marketing campaigns with professional templates, automation workflows, and strategies to increase engagement and conversions.",
      type: "achievement",
      image: "/services/email.jpg",
      codeExample: `<table width="100%" cellpadding="0">
  <tr>
    <td class="header">
      <h1>Campaign Title</h1>
    </td>
  </tr>
  <tr>
    <td class="content">
      <p>Email content here</p>
    </td>
  </tr>
</table>`,
      contentType: "code",
    },
    {
      title: "Video Editing",
      company: "Content Creation",
      period: "Professional",
      description:
        "Professional video editing for product promotions, testimonials, social media content, and marketing videos. Fast turnaround with delivery in multiple formats.",
      type: "achievement",
      image: "/services/video.jpg",
      codeExample: `• 4K & 1080p editing
• Color grading & correction
• Motion graphics & effects
• Fast turnaround delivery
• Multiple format exports
• Audio synchronization`,
      contentType: "text",
    },
    {
      title: "Freelance Consulting",
      company: "Tech Support",
      period: "On-Demand",
      description:
        "Tech consultation and help with various freelance tasks. Whether you need advice on web development, digital marketing, or general tech guidance, I'm here to help.",
      type: "achievement",
      image: "/services/consulting.jpg",
      codeExample: `Expert guidance on:
• Web development strategies
• Tech stack selection
• Project planning & execution
• Digital marketing solutions
• Business automation
• General tech consulting`,
      contentType: "text",
    },
  ];

  const certifications: certification[] = [
    {
      title: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      // badge: "/postman-badge.png", // optional
    },
    {
      title: "Build Your Generative AI Productivity Skills",
      issuer: "LinkedIn Learning & Microsoft",
      // badge: "/ai-badge.png", // optional
    },
    {
      title: "Git and GitHub Bootcamp",
      issuer: "Let's Upgrade",
      // badge: "/git-badge.png", // optional
    },
  ];



  return (
    <section className="relative py-0 pb-4 bg-gray-900">
      {/* Work Experience Section */}
      <div
        id="experience"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-gradient"
        >
          <TextScrambleLoop
            text="Work Experience"
            className="text-3xl font-bold"
          />
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-700"></div>

            {workExperiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`mb-8 md:mb-12 flex ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start relative`}
              >
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-900 z-10"></div>

                <div
                  className={`w-full md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-colors card-hover">
                    <CardContent className="p-4 md:p-5">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 rounded-full bg-blue-500/20 text-blue-400">
                          <Briefcase className="h-4 w-4 md:h-5 md:w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-base md:text-lg">
                            <TextScrambleLoop
                              text={experience.title}
                              className=""
                            />
                          </h3>
                          <p className="text-xs md:text-sm text-gray-400">
                            {experience.company}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm md:text-base text-gray-300 mb-4">
                        {experience.description}
                      </p>

                      <div className="flex justify-between items-center flex-wrap gap-2">
                        <Badge
                          variant="outline"
                          className="border-blue-500/30 text-blue-400 text-xs md:text-sm"
                        >
                          {experience.period}
                        </Badge>

                        {experience.experienceCertificate && (
                          <Dialog
                            onOpenChange={(open) => {
                              if (open) setIsLoading(true);
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex items-center gap-1 text-xs md:text-sm border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                              >
                                <FileText className="h-3.5 w-3.5" />
                                Experience Certificate
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl w-[90vw] max-h-[90vh] flex flex-col bg-gray-900 border-gray-700 mt-4">
                              <DialogHeader>
                                <DialogTitle className="text-xl">
                                  {experience.title} - Internship Certificate
                                </DialogTitle>
                              </DialogHeader>

                              <div className="flex-1 overflow-hidden rounded-md border border-gray-700 mt-4 relative">
                                {isLoading && (
                                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 z-10">
                                    <div className="flex flex-col items-center">
                                      <div className="h-8 w-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin mb-2"></div>
                                      <p className="text-sm text-gray-400">
                                        Loading certificate...
                                      </p>
                                    </div>
                                  </div>
                                )}
                                <iframe
                                  src={`${experience.experienceCertificate}#toolbar=0`}
                                  className="w-full h-[60vh]"
                                  title="Experience Certificate"
                                  onLoad={() => setIsLoading(false)}
                                />
                              </div>

                              <DialogFooter className="mt-0 flex justify-between items-center">
                                <div className="flex gap-2">
                                  <a
                                    href={experience.experienceCertificate}
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                      <Download className="h-4 w-4 mr-1" />
                                      Download
                                    </Button>
                                  </a>
                                </div>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        )}

                        <a
                          href={experience.link || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-900 rounded-md"
                        >
                          <Badge
                            variant="outline"
                            className="bg-gradient-to-r from-blue-600 to-blue-400 text-white border-0 text-xs md:text-sm px-3 py-1 shadow-md shadow-blue-500/20 flex items-center gap-1 font-medium hover:from-blue-600 hover:to-blue-400"
                          >
                            <span>Work</span>
                            <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4 stroke-[2.5]" />
                          </Badge>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div
        id="services"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-title text-gradient"
        >
          <TextScrambleLoop
            text="Services & Offerings"
            className="text-3xl font-bold"
          />
        </motion.h2>

        <div className="max-w-4xl mx-auto overflow-visible">
          <div className="relative overflow-visible">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-700"></div>

            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`mb-8 md:mb-12 flex ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start relative group`}
                onMouseEnter={() => setHoveredAchievement(index)}
                onMouseLeave={() => setHoveredAchievement(null)}
              >
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-yellow-500 border-4 border-gray-900 z-10"></div>

                <div
                  className={`relative w-full md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <Card className="bg-gray-800/50 border-gray-700 hover:border-yellow-500/50 transition-all duration-300 cursor-none hover:shadow-[0_0_15px_rgba(234,179,8,0.1)]">
                    <CardContent className="p-4 md:p-5 flex flex-col">
                      <div className="flex items-start gap-3 mb-3">
                        <div className={`p-2 rounded-full transition-all duration-300 ${
                          hoveredAchievement === index
                            ? "bg-yellow-500/20 text-yellow-400 scale-110 rotate-12"
                            : "bg-gray-700/50 text-gray-400"
                        }`}>
                          {hoveredAchievement === index ? (
                            <Unlock className="h-4 w-4 md:h-5 md:w-5 animate-bounce" />
                          ) : (
                            <Lock className="h-4 w-4 md:h-5 md:w-5" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-base md:text-lg">
                            <TextScrambleLoop
                              text={service.title}
                              className=""
                            />
                          </h3>
                          <p className="text-xs md:text-sm text-gray-400">
                            {service.company}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm md:text-base text-gray-300 mb-4">
                        {service.description}
                      </p>

                      <div className="flex justify-between items-center flex-wrap gap-2 mt-auto">
                        <Badge
                          variant="outline"
                          className="border-yellow-500/30 text-yellow-400 text-xs md:text-sm"
                        >
                          {service.period}
                        </Badge>
                        <span className={`hidden md:inline-flex text-xs transition-colors font-semibold ${
                          hoveredAchievement === index ? "text-yellow-400 " : "text-gray-500"
                        }`}>
                          {hoveredAchievement === index 
                            ? "Aha! You discovered the win! 🎉" 
                            : "🤫 Please don't hover your mouse onto this"}
                        </span>
                        
                      </div>
                    </CardContent>
                  </Card>

                  {/* ✅ Hover Code/Text Preview on the other side of the card */}
                  <AnimatePresence mode="wait">
                    {hoveredAchievement === index && service.codeExample && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{
                          duration: 0.2,
                          ease: [0.4, 0, 0.2, 1],
                        }}
                        className={`z-[100] pointer-events-none w-full relative mt-4 md:mt-0 md:absolute md:w-[400px] md:top-[1%] md:transform md:-translate-y-1/2 ${
                          index % 2 === 0
                            ? "md:left-full md:ml-12"
                            : "md:right-full md:mr-12"
                        }`}
                      >
                        <div className="w-full border-2 border-yellow-400 rounded-lg overflow-hidden shadow-2xl bg-gray-950/95 p-4 shadow-yellow-900/30 relative">
                          <motion.div
                            initial={{ filter: "blur(12px)", opacity: 0.3 }}
                            animate={{ filter: "blur(0px)", opacity: 1 }}
                            transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
                            className="relative w-full"
                          >
                            {service.contentType === "code" ? (
                              <pre className="text-xs md:text-sm text-green-400 font-mono overflow-auto max-h-[200px]">
                                <code>{service.codeExample}</code>
                              </pre>
                            ) : (
                              <div className="text-xs md:text-sm text-gray-200 whitespace-pre-line">
                                {service.codeExample}
                              </div>
                            )}
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 0 }}
                            transition={{ delay: 0.15, duration: 0.4, ease: "easeOut" }}
                            className="absolute inset-0 bg-gray-950/70 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none p-4 text-center"
                          >
                            <Lock className="h-6 w-6 text-yellow-500/70 mb-2 animate-pulse" />
                            <p className="text-xs text-yellow-200/80 font-semibold">
                              🤫 Hover to reveal
                            </p>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, scale: 0.75 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.35, duration: 0.3, type: "spring", stiffness: 100 }}
                            className="absolute top-2 right-2 bg-yellow-500/90 text-gray-950 font-bold px-2 py-0.5 rounded text-[10px] tracking-wide uppercase"
                          >
                            {service.contentType === "code" ? "Code" : "Details"}
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div
        id="certifications"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="section-title text-3xl md:text-4xl font-bold text-center mb-12 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
        >
          <TextScrambleLoop text="Certifications" />
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto px-4"
        >
          <Card className="bg-gray-900/70 backdrop-blur-sm border border-gray-700/50 hover:border-blue-400/30 transition-all duration-300 shadow-xl shadow-blue-900/10 hover:shadow-blue-900/20">
            <CardContent className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 * index,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{
                      y: -5,
                      boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.2)",
                    }}
                    className="p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/80 rounded-xl border border-gray-700/50 hover:border-blue-400/50 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-500/10 p-3 rounded-lg group-hover:bg-blue-500/20 transition-all">
                        <Medal className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-white group-hover:text-blue-300 transition-colors">
                          {cert.title}
                        </h3>
                        <p className="text-sm text-gray-400 mt-1">
                          {cert.issuer}
                        </p>
                        {cert?.badge && (
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="mt-3"
                          >
                            <Image
                              src={cert?.badge}
                              alt={`${cert.title} badge`}
                              width={80}
                              height={80}
                              className="rounded-lg"
                            />
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
