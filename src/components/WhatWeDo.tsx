'use client';

import { motion } from 'framer-motion';
import { 
  Eye, 
  Target, 
  Building2, 
  Lightbulb, 
  Users, 
  Globe, 
  Zap,
  CheckCircle,
  Star
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function WhatWeDo() {
  const [isVisible, setIsVisible] = useState(false);

  const visionGoals = [
    {
      title: "Our Vision",
      icon: <Eye className="h-8 w-8" />,
      description: "To be the leading digital transformation partner that empowers businesses to thrive in the digital age through innovative technology solutions and strategic marketing excellence.",
      color: "from-blue-500 to-purple-600",
      features: [
        "Global Digital Leadership",
        "Innovation Excellence",
        "Client Success Focus",
        "Technology Advancement"
      ]
    },
    {
      title: "Our Goals",
      icon: <Target className="h-8 w-8" />,
      description: "To deliver exceptional digital solutions that drive measurable business growth, enhance brand visibility, and create lasting value for our clients worldwide.",
      color: "from-green-500 to-blue-600",
      features: [
        "Client Satisfaction 100%",
        "Project Success Rate 99%",
        "Global Market Expansion",
        "Innovation Leadership"
      ]
    }
  ];

  const services = [
    {
      icon: <Building2 className="h-6 w-6" />,
      title: "Web Development",
      description: "Custom websites and applications built with cutting-edge technologies"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Digital Marketing",
      description: "Strategic campaigns that drive traffic, engagement, and conversions"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Technology Solutions",
      description: "Complete IT solutions for modern business challenges"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Business Growth",
      description: "Comprehensive solutions that scale your business"
    }
  ];

  // Building Animation Component
  const BuildingAnimation = () => {
    const buildingBlocks = [
      { height: 32, delay: 0.1, color: "bg-blue-500" },
      { height: 48, delay: 0.2, color: "bg-purple-500" },
      { height: 64, delay: 0.3, color: "bg-green-500" },
      { height: 80, delay: 0.4, color: "bg-orange-500" },
      { height: 96, delay: 0.5, color: "bg-red-500" },
      { height: 112, delay: 0.6, color: "bg-indigo-500" },
      { height: 128, delay: 0.7, color: "bg-pink-500" },
      { height: 144, delay: 0.8, color: "bg-yellow-500" },
    ];

    return (
      <div className="flex items-end justify-center space-x-2 h-40">
        {buildingBlocks.map((block, index) => (
          <motion.div
            key={index}
            initial={{ height: 0, opacity: 0 }}
            animate={isVisible ? { height: block.height, opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: block.delay,
              ease: "easeOut"
            }}
            className={`w-8 ${block.color} rounded-t-lg shadow-lg relative overflow-hidden`}
            style={{ height: isVisible ? block.height : 0 }}
          >
            {/* Building Windows */}
            <div className="absolute inset-0 p-1">
              <div className="grid grid-cols-2 gap-1 h-full">
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: block.delay + 0.5 + i * 0.1 }}
                    className="bg-white/20 rounded-sm"
                  />
                ))}
              </div>
            </div>
            
            {/* Building Top Light */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ delay: block.delay + 1 }}
              className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full shadow-lg"
            />
          </motion.div>
        ))}
      </div>
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Reset animation when component mounts
  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 mb-6"
          >
            <Lightbulb className="h-8 w-8 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              What We Do
            </span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Building Your{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Digital Future</span>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute bottom-2 left-0 h-3 bg-gradient-to-r from-primary to-purple-500 opacity-30"
              />
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We transform your business vision into reality through innovative digital solutions, 
            strategic marketing, and cutting-edge technology implementation.
          </p>
        </motion.div>

        {/* Vision & Goals */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {visionGoals.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:border-primary/20 group">
                {/* Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-white shadow-lg`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <Star className="h-4 w-4 text-yellow-500" />
                      <Star className="h-4 w-4 text-yellow-500" />
                      <Star className="h-4 w-4 text-yellow-500" />
                      <Star className="h-4 w-4 text-yellow-500" />
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {item.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-2 p-3 bg-background/50 rounded-lg"
                    >
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Building Animation Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
          onViewportEnter={() => {
            setTimeout(() => setIsVisible(true), 300);
          }}
        >
          <div className="bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-3xl p-8 border border-primary/20">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Building Your Digital Empire
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Watch as we construct your digital presence, layer by layer, 
                creating a strong foundation for your business growth.
              </p>
            </div>
            
            <div className="flex justify-center mb-6">
              <BuildingAnimation />
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    {service.icon}
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{service.title}</h4>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
