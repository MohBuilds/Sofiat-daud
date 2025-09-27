"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Microscope,
  Users,
  BarChart3,
  BookOpen,
  Globe,
  Heart,
  MessageSquare,
  Target,
  Lightbulb,
  Shield,
} from "lucide-react";

const skillCategories = [
  {
    title: "Research & Data",
    icon: Microscope,
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/20",
    skills: [
      { name: "Mixed-Methods Research", level: 95 },
      { name: "Data Analysis", level: 90 },
      { name: "Survey Design", level: 85 },
      { name: "Literature Review", level: 90 },
    ],
  },
  {
    title: "Community Impact",
    icon: Users,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-900/20",
    skills: [
      { name: "Community Outreach", level: 95 },
      { name: "Focus Groups", level: 90 },
      { name: "Cultural Competency", level: 95 },
      { name: "Youth Engagement", level: 90 },
    ],
  },
  {
    title: "Health Programs",
    icon: Heart,
    color: "text-red-600",
    bgColor: "bg-red-100 dark:bg-red-900/20",
    skills: [
      { name: "Health Education", level: 90 },
      { name: "Program Evaluation", level: 90 },
      { name: "Health Equity", level: 95 },
      { name: "Maternal Health", level: 90 },
    ],
  },
];

const softSkills = [
  { name: "Leadership", icon: Target, level: 90 },
  { name: "Communication", icon: MessageSquare, level: 95 },
  { name: "Problem Solving", icon: Lightbulb, level: 90 },
  { name: "Project Management", icon: BarChart3, level: 85 },
  { name: "Ethical Practice", icon: Shield, level: 95 },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-muted/30 to-background"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">
              Skills & Expertise
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Core Competencies</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Skills developed through research, community work, and public
              health practice
            </p>
          </motion.div>

          {/* Technical Skills */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group border-l-4 border-l-transparent hover:border-l-primary cursor-pointer relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />

                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-4">
                      <motion.div
                        className={`${category.bgColor} ${category.color} p-3 rounded-lg`}
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <category.icon className="h-6 w-6" />
                      </motion.div>
                      <CardTitle className="text-xl">
                        {category.title}
                      </CardTitle>
                    </div>
                  </CardHeader>

                  <CardContent className="relative z-10 space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Key Strengths</h3>
              <p className="text-lg text-muted-foreground">
                Essential skills for effective practice
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                    <CardContent className="p-6">
                      <motion.div
                        className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 5 }}
                      >
                        <skill.icon className="h-6 w-6" />
                      </motion.div>
                      <h4 className="font-semibold text-sm">{skill.name}</h4>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Expertise */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-4">
                    Specialized Knowledge
                  </h3>
                  <p className="text-muted-foreground">
                    Areas of focused expertise
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    "Health Equity Research",
                    "Community-Based Research",
                    "Health Policy Development",
                    "Youth Health Advocacy",
                    "Maternal Health Programs",
                    "Cross-Cultural Communication",
                  ].map((expertise, index) => (
                    <motion.div
                      key={expertise}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Badge
                        variant="secondary"
                        className="w-full justify-center py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      >
                        {expertise}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
