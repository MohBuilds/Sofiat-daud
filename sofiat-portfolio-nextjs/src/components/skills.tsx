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
    title: "Research & Analysis",
    icon: Microscope,
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/20",
    skills: [
      { name: "Mixed-Methods Research", level: 95 },
      { name: "Data Analysis & Statistics", level: 90 },
      { name: "Qualitative Research", level: 95 },
      { name: "Survey Design", level: 85 },
      { name: "Literature Review", level: 90 },
    ],
  },
  {
    title: "Community Engagement",
    icon: Users,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-900/20",
    skills: [
      { name: "Community Outreach", level: 95 },
      { name: "Focus Group Facilitation", level: 90 },
      { name: "Stakeholder Engagement", level: 85 },
      { name: "Cultural Sensitivity", level: 95 },
      { name: "Youth Engagement", level: 90 },
    ],
  },
  {
    title: "Health Education",
    icon: BookOpen,
    color: "text-purple-600",
    bgColor: "bg-purple-100 dark:bg-purple-900/20",
    skills: [
      { name: "Health Literacy Programs", level: 90 },
      { name: "Workshop Development", level: 85 },
      { name: "Educational Material Design", level: 80 },
      { name: "Training Delivery", level: 90 },
      { name: "Curriculum Development", level: 85 },
    ],
  },
  {
    title: "Public Health",
    icon: Heart,
    color: "text-red-600",
    bgColor: "bg-red-100 dark:bg-red-900/20",
    skills: [
      { name: "Health Policy Analysis", level: 85 },
      { name: "Program Evaluation", level: 90 },
      { name: "Health Equity Advocacy", level: 95 },
      { name: "Maternal & Child Health", level: 90 },
      { name: "Vaccination Programs", level: 95 },
    ],
  },
];

const softSkills = [
  { name: "Leadership", icon: Target, level: 90 },
  { name: "Communication", icon: MessageSquare, level: 95 },
  { name: "Problem Solving", icon: Lightbulb, level: 90 },
  { name: "Cultural Competency", icon: Globe, level: 95 },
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
            <h2 className="text-4xl font-bold mb-4">
              Professional Competencies
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive skills developed through research, community work,
              and hands-on experience in public health and health equity
            </p>
          </motion.div>

          {/* Technical Skills */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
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
                        className="space-y-2"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">
                            {skill.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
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
              <h3 className="text-3xl font-bold mb-4">Core Competencies</h3>
              <p className="text-lg text-muted-foreground">
                Essential skills that drive effective public health practice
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
                      <h4 className="font-semibold text-sm mb-2">
                        {skill.name}
                      </h4>
                      <div className="text-xs text-muted-foreground">
                        {skill.level}% Proficiency
                      </div>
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
                    Additional Expertise
                  </h3>
                  <p className="text-muted-foreground">
                    Specialized knowledge and certifications that enhance my
                    practice
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    "Health Equity Research",
                    "Community-Based Participatory Research",
                    "Qualitative Data Analysis",
                    "Health Policy Development",
                    "Program Planning & Evaluation",
                    "Cross-Cultural Communication",
                    "Youth Health Advocacy",
                    "Maternal Health Programs",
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
