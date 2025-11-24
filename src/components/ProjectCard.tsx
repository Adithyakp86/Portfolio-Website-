import React from 'react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  description: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
      className="border rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow dark:border-gray-700"
    >
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="mb-4">{description}</p>
      <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
        Learn More →
      </button>
    </motion.div>
  );
};

export default ProjectCard;