import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface TestimonialProps {
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar?: string;
  index: number;
}

const Testimonial: React.FC<TestimonialProps> = ({ name, role, content, rating, avatar, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden relative">
        {/* Quote Icon */}
        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Quote className="w-8 h-8 text-primary-600" />
        </div>

        <CardContent className="p-8">
          {/* Rating Stars */}
          <div className="flex mb-6">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: (index * 0.1) + (i * 0.1) }}
                viewport={{ once: true }}
              >
                <Star
                  className={`w-5 h-5 ${
                    i < rating ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                  fill={i < rating ? 'currentColor' : 'none'}
                />
              </motion.div>
            ))}
          </div>

          {/* Testimonial Content */}
          <blockquote className="text-gray-700 mb-6 leading-relaxed text-lg relative z-10">
            "{content}"
          </blockquote>

          {/* Author Info */}
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12 ring-2 ring-primary-100 group-hover:ring-primary-200 transition-colors">
              <AvatarImage src={avatar} alt={name} />
              <AvatarFallback className="bg-gradient-to-br from-primary-100 to-primary-200 text-primary-700 font-semibold">
                {name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                {name}
              </div>
              <div className="text-sm text-gray-600">
                {role}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Testimonial;