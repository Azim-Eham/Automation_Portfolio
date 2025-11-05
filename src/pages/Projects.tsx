import { motion } from 'framer-motion';
import { ProjectGrid } from '../components/ProjectGrid';
import projectsData from '../data/projects.json';

export function Projects() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            All Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Automation systems, AI integrations, and web applications
          </p>
        </motion.div>

        <ProjectGrid projects={projectsData} />
      </div>
    </div>
  );
}
