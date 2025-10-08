'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Code, Target, Users } from 'lucide-react';

export default function AboutUs() {
  const growthWords = ["Fastest", "way", "to", "Growth", "business"];
  
  const services = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Digital Marketing",
      description: "Strategic campaigns that drive traffic, engagement, and conversions across all digital channels."
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: "Web Development",
      description: "Complete IT solutions from custom websites to mobile applications, built with cutting-edge technologies for optimal performance across all platforms."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Business Growth",
      description: "Comprehensive solutions that scale your business and maximize your digital presence."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Animated Growth Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex items-center space-x-2"
              >
                <TrendingUp className="h-8 w-8 text-primary" />
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                  About Us
                </span>
              </motion.div>

              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  The{' '}
                  <span className="relative inline-block">
                    {growthWords.map((word, index) => (
                      <motion.span
                        key={word}
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        whileInView={{ 
                          opacity: 1, 
                          y: 0, 
                          scale: 1,
                          transition: {
                            duration: 0.5,
                            delay: index * 0.1,
                            ease: "easeOut"
                          }
                        }}
                        viewport={{ once: true }}
                        className="inline-block mr-2"
                        style={{
                          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text'
                        }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                </h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="text-lg text-muted-foreground leading-relaxed"
                >
                  We accelerate your business growth through innovative digital solutions, 
                  cutting-edge technology, and strategic marketing expertise.
                </motion.p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold group"
              >
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Side - Services Description */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-foreground">
                Our Digital Solutions
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We combine technical expertise with strategic thinking to deliver 
                comprehensive digital solutions that drive real business results.
              </p>
            </motion.div>

            <div className="space-y-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-6 rounded-lg bg-card border border-border hover:shadow-md transition-all duration-300 hover:border-primary/20"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    {service.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-foreground">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
