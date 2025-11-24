import React from 'react';
import { motion } from 'framer-motion';

interface SkillTagProps {
  skill: string;
}

const SkillTag: React.FC<SkillTagProps> = ({ skill }) => {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="px-4 py-2 bg-blue-600 text-white rounded-full"
    >
      {skill}
    </motion.span>
  );
};

export default SkillTag;