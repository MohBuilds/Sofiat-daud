"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, TrendingUp, Users, BookOpen, Globe, Heart } from "lucide-react";

const achievements = [
  {
    icon: TrendingUp,
    title: "25% Increase in HPV Vaccine Inquiries",
    description:
      "Through targeted educational interventions at Healthwatch Greenwich",
    category: "Impact",
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-900/20",
    progress: 85,
  },
  {
    icon: Users,
    title: "2,000+ Individuals Reached",
    description: "Health literacy programs across multiple communities",
    category: "Reach",
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/20",
    progress: 90,
  },
  {
    icon: BookOpen,
    title: "Master's Research Published",
    description: "HPV vaccination attitudes among Nigerian youth",
    category: "Research",
    color: "text-purple-600",
    bgColor: "bg-purple-100 dark:bg-purple-900/20",
    progress: 100,
  },
  {
    icon: Globe,
    title: "International Experience",
    description: "Health programs across Nigeria and UK",
    category: "Global Impact",
    color: "text-orange-600",
    bgColor: "bg-orange-100 dark:bg-orange-900/20",
    progress: 75,
  },
  {
    icon: Heart,
    title: "40+ Young Mothers Empowered",
    description: "Through maternal health support programs",
    category: "Community",
    color: "text-pink-600",
    bgColor: "bg-pink-100 dark:bg-pink-900/20",
    progress: 80,
  },
  {
    icon: Award,
    title: "Featured Research Article",
    description: "Published on Healthwatch Greenwich platform",
    category: "Recognition",
    color: "text-indigo-600",
    bgColor: "bg-indigo-100 dark:bg-indigo-900/20",
    progress: 95,
  },
];

export default function Achievements() {
  return (
    <section className="py-20">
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
              <Award className="mr-2 h-4 w-4" />
              Achievements
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Measurable Impact</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Quantifiable results that demonstrate commitment to improving
              community health outcomes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`${achievement.bgColor} ${achievement.color} w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <achievement.icon className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {achievement.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-tight">
                      {achievement.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
