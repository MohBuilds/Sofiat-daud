"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Users, Mic, Award, Heart } from "lucide-react";
import Image from "next/image";

const teamPhotos = [
  {
    src: "/healthwatch_team_sofiat.jpg",
    title: "Healthwatch Greenwich Team",
    description: "Collaborating on HPV vaccine awareness research",
    context: "Team Research Meeting",
  },
  {
    src: "/sofiat_group_work.jpg",
    title: "Community Health Workshop",
    description: "Leading health education sessions with young women",
    context: "WAND UK Workshop",
  },
  {
    src: "/sofiat_group_work_two.jpg",
    title: "Youth Health Program",
    description: "Facilitating group discussions on health equity",
    context: "Community Outreach",
  },
];

const speakingEngagements = [
  {
    title: "Young Londoners' Health Experiences",
    event: "Healthwatch Greenwich Research Presentation",
    audience: "Healthcare Professionals & Policy Makers",
    impact: "Influenced local health policy decisions",
    image: "/sofiat_speaking.jpg",
  },
];

export default function TeamCollaboration() {
  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Team Collaboration Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">
              <Users className="mr-2 h-4 w-4" />
              Team Collaboration
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              Working Together for Impact
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Building bridges between communities, organizations, and health
              professionals to create meaningful change
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <Carousel className="w-full max-w-5xl mx-auto">
              <CarouselContent>
                {teamPhotos.map((photo, index) => (
                  <CarouselItem
                    key={index}
                    className="md:basis-1/2 lg:basis-1/3"
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={photo.src}
                          alt={photo.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <Badge variant="secondary" className="mb-2">
                            {photo.context}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold mb-2">
                          {photo.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {photo.description}
                        </p>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </motion.div>

          {/* Speaking Engagements Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">
              <Mic className="mr-2 h-4 w-4" />
              Thought Leadership
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Speaking & Advocacy</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Sharing insights and driving conversations about health equity and
              community empowerment
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {speakingEngagements.map((engagement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={index % 2 === 0 ? "lg:order-1" : "lg:order-2"}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-primary/10 text-primary p-3 rounded-lg">
                        <Mic className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary">Keynote Presentation</Badge>
                    </div>
                    <CardTitle className="text-2xl leading-tight">
                      {engagement.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Users className="h-5 w-5 text-primary" />
                        <span className="font-medium">{engagement.event}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="h-5 w-5 text-primary" />
                        <span className="text-muted-foreground">
                          {engagement.audience}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Heart className="h-5 w-5 text-primary" />
                        <span className="text-muted-foreground">
                          {engagement.impact}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative lg:order-1"
            >
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/sofiat_speaking.jpg"
                  alt="Sofiat Daud speaking at health conference"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
