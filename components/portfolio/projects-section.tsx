"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
 {
  title: "Online Course Selling Platform",
  description: "A full-featured course selling platform where users can browse courses, purchase them securely, watch video lessons, and track their learning progress. Includes admin dashboard for course and user management.",
  image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
  tech: ["React", "Node.js", "MongoDB", "Stripe"],
  liveUrl: "https://github.com/Asmatbangash/courses-selling-app",
  githubUrl: "https://github.com/Asmatbangash/courses-selling-app",
 },
  {
    title: "Task Management App",
    description: "A collaborative task management application with real-time create, read, update and delete.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    tech: ["React.js", "Node.js", "Express.js", "MongoDb"],
    liveUrl: "https://quick-note-orpin.vercel.app/",
    githubUrl: "https://github.com/Asmatbangash/QuickNote",
  },
  {
  title: "Logistics & Delivery Management System",
  description: "A comprehensive logistics platform designed to manage shipments, track deliveries in real-time, optimize routes, and handle fleet operations efficiently through an admin dashboard.",
  image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
  tech: ["Tan-stack", "Node.js", "PostgreSql"],
  liveUrl: "https://github.com/Asmatbangash/Avix",
  githubUrl: "https://github.com/Asmatbangash/Avix",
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
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={cardVariants} className="mb-16 text-center">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              My Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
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
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                      <Button size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Live Demo
                        </a>
                      </Button>
                      <Button size="sm" variant="outline" className="bg-background/80 backdrop-blur-sm" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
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
