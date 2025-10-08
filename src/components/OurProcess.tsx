'use client';

import { motion } from 'framer-motion';
import { 
  Search, 
  Target, 
  Palette, 
  Code, 
  BarChart3, 
  Rocket,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Settings
} from 'lucide-react';

export default function OurProcess() {
  const processSteps = [
    {
      phase: "Discovery & Strategy",
      icon: <Search className="h-6 w-6" />,
      color: "from-blue-500 to-blue-600",
      steps: [
        "Market Research & Analysis",
        "Competitor Analysis",
        "Target Audience Identification",
        "Goal Setting & KPIs"
      ]
    },
    {
      phase: "Planning & Design",
      icon: <Palette className="h-6 w-6" />,
      color: "from-purple-500 to-purple-600",
      steps: [
        "User Experience Design",
        "Wireframing & Prototyping",
        "Brand Identity Development",
        "Content Strategy Planning"
      ]
    },
    {
      phase: "Development & Implementation",
      icon: <Code className="h-6 w-6" />,
      color: "from-green-500 to-green-600",
      steps: [
        "Frontend Development",
        "Backend Development",
        "Database Design",
        "API Integration"
      ]
    },
    {
      phase: "Testing & Optimization",
      icon: <Settings className="h-6 w-6" />,
      color: "from-orange-500 to-orange-600",
      steps: [
        "Quality Assurance Testing",
        "Performance Optimization",
        "Cross-Platform Testing",
        "Security Implementation"
      ]
    },
    {
      phase: "Launch & Marketing",
      icon: <Rocket className="h-6 w-6" />,
      color: "from-red-500 to-red-600",
      steps: [
        "Website Launch",
        "SEO Implementation",
        "Social Media Setup",
        "Analytics Configuration"
      ]
    },
    {
      phase: "Growth & Analytics",
      icon: <BarChart3 className="h-6 w-6" />,
      color: "from-indigo-500 to-indigo-600",
      steps: [
        "Performance Monitoring",
        "Data Analysis",
        "Conversion Optimization",
        "Continuous Improvement"
      ]
    }
  ];

  const digitalMarketingProcess = [
    {
      title: "Digital Marketing Strategy",
      description: "Comprehensive digital marketing campaigns that drive traffic and conversions",
      features: [
        "SEO & Content Marketing",
        "Social Media Management",
        "PPC & Paid Advertising",
        "Email Marketing Campaigns"
      ]
    },
    {
      title: "Web Development Solutions",
      description: "Custom websites and applications built with modern technologies",
      features: [
        "Responsive Web Design",
        "E-commerce Solutions",
        "Mobile App Development",
        "CMS & Admin Panels"
      ]
    }
  ];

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
              Our Process
            </span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How We Transform Your{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Digital Vision</span>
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
            Our proven 6-phase process ensures your digital marketing and web development 
            projects deliver exceptional results, from initial strategy to ongoing optimization.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Connection Line */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-8 h-0.5 bg-gradient-to-r from-primary/30 to-transparent z-0" />
              )}
              
              <div className="relative z-10 bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:border-primary/20 group">
                {/* Phase Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white shadow-lg`}>
                    {step.icon}
                  </div>
                  <div className="text-2xl font-bold text-primary/20">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {step.phase}
                </h3>

                <ul className="space-y-3">
                  {step.steps.map((stepItem, stepIndex) => (
                    <motion.li
                      key={stepItem}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 + stepIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{stepItem}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Service Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {digitalMarketingProcess.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-card to-primary/5 border border-border rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  {index === 0 ? <Target className="h-6 w-6 text-primary" /> : <Code className="h-6 w-6 text-primary" />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {service.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.3 + featureIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-2 p-3 bg-background/50 rounded-lg"
                  >
                    <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Start Your Digital Journey?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Let&apos;s discuss your project and see how our proven process can help 
              you achieve your digital marketing and web development goals.
            </p>
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Get Started Today
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
