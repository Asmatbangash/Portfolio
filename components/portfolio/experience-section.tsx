"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, GraduationCap } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    type: "work",
    title: "Frontend Developer",
    company: "MK Smart Technologies",
    period: "Apr-2025 — Oct-2025",
    description: "Leading development of enterprise-scale web applications, mentoring junior developers, and implementing best practices for code quality.",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "Bootstrap", "Tailwind CSS"],
  },
  {
    type: "work",
    title: "Full Stack Developer",
    company: "Solutionve llc",
    period: "Oct-2025 — Dec-2025",
    description: "Built and maintained multiple client projects using the Tan-stack. Implemented CI/CD pipelines and improved deployment processes.",
    skills: ["Reactjs","Node.js", "Tan-stack", "PostgreSql"],
  },
  {
    type: "education",
    title: "B.S. Computer Science",
    company: "The Agriculture Uinversity Of Peshawar",
    period: "2021 — 2025",
    description: "Graduated with honors. Focused on software engineering and web technologies.",
    skills: ["Programming", "Data Structures", "OOP", "Databases"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
}

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-16 text-center">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              My Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Experience & Education
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.title}-${exp.company}`}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-primary rounded-full -translate-x-1 md:-translate-x-1.5 mt-2 ring-4 ring-background" />

                {/* Content */}
                <div className={`flex-1 ml-8 md:ml-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <motion.div
                    className="bg-card p-6 rounded-xl border border-border hover:border-primary/30 transition-colors"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.type === "work" ? (
                        <Briefcase className="h-4 w-4 text-primary" />
                      ) : (
                        <GraduationCap className="h-4 w-4 text-primary" />
                      )}
                      <span className="text-sm text-muted-foreground">{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{exp.title}</h3>
                    <p className="text-primary font-medium mb-3">{exp.company}</p>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
