"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Sofiat's research on HPV vaccination awareness has been instrumental in shaping our community outreach strategies. Her data-driven approach and cultural sensitivity make her an invaluable asset.",
    author: "Dr. Sarah Mitchell",
    organization: "Healthwatch Greenwich",
  },
  {
    quote:
      "Working with Sofiat on youth health programs has been transformative. Her ability to connect with young women and create safe spaces for health discussions is remarkable.",
    author: "Jennifer Thompson",
    organization: "WAND UK",
  },
  {
    quote:
      "Sofiat's dedication to health equity and her innovative approach to community engagement have made a significant impact on our maternal health initiatives.",
    author: "Maria Rodriguez",
    organization: "Young Mums Support Network",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Trusted by Colleagues</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              What healthcare professionals say about working with Sofiat
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl hover:scale-105 transition-all duration-300 group border-l-4 border-l-primary hover:border-l-primary/80">
                  <CardContent className="p-8">
                    <Quote className="h-8 w-8 text-primary mb-4" />

                    <blockquote className="text-lg leading-relaxed mb-6 text-muted-foreground">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>

                    <div className="border-t pt-4">
                      <div className="font-semibold text-primary">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.organization}
                      </div>
                    </div>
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
