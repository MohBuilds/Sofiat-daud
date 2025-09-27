"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Globe, BookOpen } from "lucide-react";
import { Pulse } from "@/components/loading-animations";

const stats = [
  { label: "Years Experience", value: "5+", icon: Heart },
  { label: "Communities Served", value: "50+", icon: Users },
  { label: "Countries Worked", value: "2", icon: Globe },
  { label: "Research Papers", value: "3+", icon: BookOpen },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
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
              About Me
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              Passionate About Health Equity
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Transforming communities through research, education, and advocacy
              in public health
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="space-y-6 text-lg leading-relaxed">
                <p>
                  My journey in public health began with a simple belief: every
                  individual, regardless of background, deserves access to
                  quality healthcare and health education. Growing up in Nigeria
                  and working in London, I've witnessed health disparities
                  across different communities firsthand.
                </p>

                <p>
                  I specialize in working with vulnerable populations,
                  particularly youth and women, using evidence-based research
                  and community engagement to address health inequalities. My
                  approach combines rigorous data analysis with grassroots
                  advocacy, ensuring research translates into real-world impact.
                </p>

                <p>
                  Through my work with WAND UK, Healthwatch Greenwich, and the
                  Young Mums Support Network, I've learned that sustainable
                  health improvements come from empowering communities with
                  knowledge, resources, and a voice in their own health
                  outcomes.
                </p>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <CardContent className="p-6 relative z-10">
                  <Pulse>
                    <h3 className="text-xl font-semibold mb-6">
                      Impact at a Glance
                    </h3>
                  </Pulse>
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="text-center p-4 rounded-lg bg-accent/50 cursor-pointer transition-all duration-200 hover:bg-accent/70 hover:shadow-md"
                      >
                        <motion.div
                          whileHover={{ rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                        </motion.div>
                        <motion.div
                          className="text-2xl font-bold text-primary"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{
                            delay: index * 0.1 + 0.2,
                            duration: 0.3,
                          }}
                          viewport={{ once: true }}
                        >
                          {stat.value}
                        </motion.div>
                        <div className="text-sm text-muted-foreground">
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <CardContent className="p-6 relative z-10">
                  <Pulse>
                    <h4 className="text-lg font-semibold mb-4">
                      Areas of Expertise
                    </h4>
                  </Pulse>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Youth Health Programs",
                      "Community Outreach",
                      "Health Education",
                      "Research Methodology",
                      "Data Analysis",
                      "Health Policy",
                      "Maternal Health",
                      "Health Equity",
                    ].map((area, index) => (
                      <motion.div
                        key={area}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Badge
                          variant="secondary"
                          className="text-xs cursor-pointer transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                        >
                          {area}
                        </Badge>
                      </motion.div>
                    ))}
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
