"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VideoPlayer } from "@/components/video-player";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  src: string;
  isLocal: boolean;
  thumbnail?: string;
  duration?: string;
  category?: string;
}

interface VideoGalleryProps {
  videos: VideoItem[];
  title?: string;
  description?: string;
}

export function VideoGallery({
  videos,
  title,
  description,
}: VideoGalleryProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {(title || description) && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              {title && <h2 className="text-4xl font-bold mb-4">{title}</h2>}
              {description && (
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  {description}
                </p>
              )}
            </motion.div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">
                          {video.title}
                        </CardTitle>
                        {video.category && (
                          <Badge variant="secondary" className="mb-2">
                            {video.category}
                          </Badge>
                        )}
                      </div>
                      {video.duration && (
                        <Badge variant="outline" className="text-xs">
                          {video.duration}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <VideoPlayer
                        src={video.src}
                        title={video.title}
                        description={video.description}
                        isLocal={video.isLocal}
                      />
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {video.description}
                      </p>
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
