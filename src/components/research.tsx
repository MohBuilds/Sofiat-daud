"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  CheckCircle,
  ExternalLink,
  Calendar,
  FileText,
} from "lucide-react";

const keyTakeaways = [
  "Education significantly influences attitudes toward HPV vaccination among Nigerian youth",
  "Targeted educational interventions can increase vaccine acceptance rates",
  "Cultural and social factors play crucial roles in health decision-making",
  "Community-based education programs show higher effectiveness than traditional approaches",
];

const publishedArticles = [
  {
    id: 1,
    title: "Closing the Gap: HPV Vaccination - Young People's Ideas for Change",
    organization: "Healthwatch Greenwich",
    date: "August 2025",
    description:
      "Young people's perspectives and recommendations for improving HPV vaccination rates through community research.",
    link: "https://healthwatchgreenwich.co.uk/news/2025-08-13/closing-gap-hpv-vaccination-young-peoples-ideas-change",
    type: "Research Report",
    icon: FileText,
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "A Bright Future in the Fight Against HPV-Related Cancers",
    organization: "Healthwatch Greenwich",
    date: "February 2025",
    description:
      "Analysis of HPV vaccination awareness campaigns and their impact on community health outcomes.",
    link: "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers",
    type: "Blog Article",
    icon: BookOpen,
    color: "bg-green-500",
  },
];

export default function Research() {
  return (
    <section id="research" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">
              Research
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Academic Excellence</h2>
            <p className="text-xl text-muted-foreground">
              Contributing to public health knowledge through rigorous research
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                  <Badge variant="secondary">Master&apos;s Dissertation</Badge>
                </div>
                <CardTitle className="text-2xl leading-tight">
                  &ldquo;The role of education in shaping attitude towards HPV
                  Vaccination among Nigerian youths&rdquo;
                </CardTitle>
              </CardHeader>

              <CardContent className="p-8">
                <div className="max-w-4xl mx-auto">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                    This research investigates how educational interventions
                    influence young people&apos;s attitudes toward HPV vaccination in
                    Nigeria. Using mixed-methods research, the study examines
                    health literacy, cultural factors, and vaccination
                    acceptance among Nigerian youth aged 18-25.
                  </p>

                  <div className="space-y-6">
                    <h4 className="text-xl font-semibold">
                      Key Research Findings:
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {keyTakeaways.map((takeaway, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
                        >
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm leading-relaxed">
                            {takeaway}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Published Articles Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Featured Articles</h3>
              <p className="text-lg text-muted-foreground">
                Key research findings and insights
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {publishedArticles.map((article, index) => (
                <motion.div
                  key={article.id}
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
                      <div className="flex items-start gap-4">
                        <motion.div
                          className={`${article.color} text-white p-3 rounded-lg`}
                          whileHover={{ rotate: 5, scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <article.icon className="h-6 w-6" />
                        </motion.div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {article.type}
                            </Badge>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              {article.date}
                            </div>
                          </div>
                          <CardTitle className="text-lg leading-tight">
                            {article.title}
                          </CardTitle>
                          <p className="text-sm text-primary font-medium mt-1">
                            {article.organization}
                          </p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="relative z-10">
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {article.description}
                      </p>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="group"
                        >
                          <a
                            href={article.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2"
                          >
                            Read Article
                            <motion.div
                              whileHover={{ x: 2 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ExternalLink className="h-3 w-3" />
                            </motion.div>
                          </a>
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
