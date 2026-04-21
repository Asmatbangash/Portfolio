"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Abandoned Cart Recovery System",
    description: "An intelligent cart recovery solution that helps e-commerce businesses recover lost sales by automatically engaging customers who abandon their shopping carts with personalized reminders and incentives.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    tech: ["React", "Node.js", "AI/ML", "Email Automation"],
    liveUrl: "https://cartio.ai/",
    githubUrl: "https://cartio.ai/",
  },
  {
    title: "Threadify",
    description: "A modern e-commerce platform for custom t-shirt design and ordering. Users can browse collections, customize designs, and purchase high-quality apparel with a seamless shopping experience.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop",
    tech: ["Next.js", "React", "Tailwind CSS", "E-commerce"],
    liveUrl: "https://t-shirt-one-pearl.vercel.app/",
    githubUrl: "https://t-shirt-one-pearl.vercel.app/",
  },
  {
    title: "Tracking Portfolio",
    description: "A web-based tracking platform built for MK Smart Technologies to monitor, manage, and optimize workflows efficiently. Developed with modern web technologies, ensuring scalability, real-time updates…",
    image:  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop",
    tech: ["React.js", "Tailwind CSS"],
    liveUrl: "https://trackingsitemk.netlify.app/",
    githubUrl: "https://github.com/Asmatbangash/Tracking",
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

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={cardVariants} className="mb-12 sm:mb-14 md:mb-16 text-center">
            <span className="text-primary text-xs sm:text-sm font-medium uppercase tracking-wider">
              My Work
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3 sm:mb-4 px-4">
              Featured Projects
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div key={project.title} variants={cardVariants}>
                <Card className="group overflow-hidden h-full hover:shadow-lg transition-all duration-300 border-border hover:border-primary/30">
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                      <Button size="sm" className="text-xs sm:text-sm h-8 sm:h-9" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          <span className="hidden xs:inline">Live Demo</span>
                          <span className="xs:hidden">Demo</span>
                        </a>
                      </Button>
                      <Button size="sm" variant="outline" className="bg-background/80 backdrop-blur-sm text-xs sm:text-sm h-8 sm:h-9" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                  <CardHeader className="p-4 sm:p-6">
                    <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-0">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
