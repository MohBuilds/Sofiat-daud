"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/video-player";
import { ExternalLink, Users, TrendingUp, Heart, Globe } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Empowering Young Women's Health",
    organization: "WAND UK",
    description:
      "Led comprehensive health education workshops focusing on mental health, sexual health, and wellbeing for young women.",
    metrics: ["15% Safer Environment", "25+ Young Women per Workshop"],
    icon: Users,
    color: "bg-primary",
    featured: false,
  },
  {
    id: 2,
    title: "HPV Vaccine Awareness Research",
    organization: "Healthwatch Greenwich",
    description:
      "Conducted community-driven research to increase HPV vaccine awareness through educational materials and focus groups.",
    metrics: ["25% Increase in Inquiries", "500+ Educational Pamphlets"],
    icon: TrendingUp,
    color: "bg-orange-500",
    featured: true,
    articleLink:
      "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers",
  },
  {
    id: 5,
    title: "Closing the Gap: HPV Vaccination Research",
    organization: "Healthwatch Greenwich",
    description:
      "Led comprehensive research project gathering young people's perspectives and recommendations for improving HPV vaccination rates through community engagement.",
    metrics: ["Young People's Insights", "Community Recommendations"],
    icon: TrendingUp,
    color: "bg-blue-500",
    featured: true,
    articleLink:
      "https://healthwatchgreenwich.co.uk/news/2025-08-13/closing-gap-hpv-vaccination-young-peoples-ideas-change",
  },
  {
    id: 3,
    title: "Supporting Maternal and Child Health",
    organization: "Young Mums Support Network",
    description:
      "Developed health literacy programs and support workshops for young mothers in the community.",
    metrics: [
      "Health Literacy for 2,000+ Individuals",
      "40+ Young Mothers Empowered",
    ],
    icon: Heart,
    color: "bg-pink-500",
    featured: false,
  },
  {
    id: 4,
    title: "Rural Health Campaigns in Nigeria",
    organization: "Primary Health Care Initiative",
    description:
      "Strengthened primary health care systems through vaccination campaigns and health data collection.",
    metrics: ["5% Increase in Vaccination Rates", "Data for 10,000+ Children"],
    icon: Globe,
    color: "bg-green-500",
    featured: false,
  },
];

export default function Work() {
  return (
    <section id="work" className="py-20">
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
              My Work
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Impact Through Action</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transforming communities through research, education, and advocacy
              in public health
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 group border-l-4 border-l-transparent hover:border-l-primary cursor-pointer relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className={`h-1 ${project.color} rounded-t-lg`} />
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <motion.div
                          className={`${project.color} text-white p-3 rounded-lg`}
                          whileHover={{ rotate: 5, scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <project.icon className="h-6 w-6" />
                        </motion.div>
                        <div className="flex-1">
                          <CardTitle className="text-xl">
                            {project.title}
                          </CardTitle>
                          <Badge variant="secondary" className="mt-2">
                            {project.organization}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="space-y-3 mb-6">
                        {project.metrics.map((metric, metricIndex) => (
                          <div
                            key={metricIndex}
                            className="flex items-center gap-3"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full" />
                            <span className="text-sm font-medium">
                              {metric}
                            </span>
                          </div>
                        ))}
                      </div>

                      {project.featured && (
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
                              href={project.articleLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2"
                            >
                              Read Featured Article
                              <motion.div
                                whileHover={{ x: 2 }}
                                transition={{ duration: 0.2 }}
                              >
                                <ExternalLink className="h-3 w-3" />
                              </motion.div>
                            </a>
                          </Button>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Video Spotlight */}
          <div className="space-y-8">
            {/* Local Video */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl mb-4">
                    Personal Insights & Feedback
                  </CardTitle>
                  <p className="text-muted-foreground max-w-3xl mx-auto">
                    Watch my personal insights and feedback on public health
                    initiatives, showcasing my passion for community health and
                    research.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="relative max-w-4xl mx-auto">
                    <VideoPlayer
                      src="/sofiat_feeback.mp4"
                      title="Sofiat Daud - Personal Insights"
                      description="Personal feedback and insights on public health work"
                      isLocal={true}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* YouTube Video */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl mb-4">
                    Research Insights: Young Londoners&apos; Health Experiences
                  </CardTitle>
                  <p className="text-muted-foreground max-w-3xl mx-auto">
                    Hear directly from me about the findings of our research
                    into young Londoners&apos; experiences with health services,
                    highlighting key challenges and recommendations.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="relative max-w-4xl mx-auto">
                    <VideoPlayer
                      src="https://www.youtube.com/embed/jZTaOhQQ_fk"
                      title="Young Londoners' Health Experiences Research"
                      description="Research findings on young Londoners' health experiences"
                      isLocal={false}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
