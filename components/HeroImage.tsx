'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { HeroImage as HeroImageType } from '@/types/calendar';

interface HeroImageProps {
  heroImage: HeroImageType;
  className?: string;
}

export default function HeroImage({ heroImage, className = '' }: HeroImageProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={heroImage.url}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className={`relative overflow-hidden rounded-xl shadow-md ${className}`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent z-10" />
        <Image
          src={heroImage.url}
          alt={heroImage.alt}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="absolute bottom-3 left-3 z-20"
        >
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-md px-2 py-1">
            <p className="text-xs font-medium text-gray-800 dark:text-gray-200">
              {heroImage.alt}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}