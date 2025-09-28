import React from 'react';
import { motion } from 'framer-motion';
import { Mic, FileText, Brain, GraduationCap, ArrowRight } from 'lucide-react';
import FeatureCard from './FeatureCard';
import { Button } from './ui/button';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      icon: <Mic className="w-8 h-8" />,
      title: "Speaking Practice",
      description: "Enhance your speaking skills with personalized practice sessions and real-time feedback from certified IELTS examiners.",
      features: [
        "One-on-one speaking sessions",
        "Real exam simulation",
        "Pronunciation improvement",
        "Fluency enhancement",
        "Confidence building"
      ]
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Mock Tests",
      description: "Take full-length practice tests that mirror the actual IELTS exam format and timing for optimal preparation.",
      features: [
        "Full-length practice tests",
        "Real exam timing",
        "Detailed score analysis",
        "Performance tracking",
        "Weakness identification"
      ]
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Band Score",
      description: "Get instant, accurate band score predictions using our advanced AI technology trained on thousands of IELTS responses.",
      features: [
        "Instant score prediction",
        "AI-powered analysis",
        "Detailed feedback",
        "Improvement suggestions",
        "Progress tracking"
      ]
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Expert Coaching",
      description: "Learn from certified IELTS trainers with years of experience and proven track records of student success.",
      features: [
        "Certified IELTS trainers",
        "Personalized study plans",
        "Regular progress reviews",
        "Exam strategies",
        "24/7 support"
      ]
    }
  ];

  return (
    <section id="features" className="py-20 bg-white relative overflow-hidden g-gradient-to-br from-primary-100 via-primary-50 to-white">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-100 mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary-200 mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Why Choose Our
            <span className="block bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              IELTS Program?
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our comprehensive approach combines cutting-edge technology with expert guidance to help you achieve your target IELTS score.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              features={feature.features}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button 
            size="lg"
            className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            Start Your IELTS Journey Today
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;