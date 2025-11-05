import { motion } from 'framer-motion';
import { Code2, Workflow, Database, Globe } from 'lucide-react';

export function About() {
  const skills = [
    {
      category: 'Automation',
      icon: Workflow,
      items: ['n8n', 'Make.com', 'Zapier', 'API Integrations'],
    },
    {
      category: 'AI & Data',
      icon: Database,
      items: ['OpenAI GPT', 'Python', 'pandas', 'Data Processing'],
    },
    {
      category: 'Frontend',
      icon: Globe,
      items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      category: 'Backend',
      icon: Code2,
      items: ['Django', 'Node.js', 'PostgreSQL', 'REST APIs'],
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h1>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              I'm an AI Automation Engineer specializing in building intelligent workflow systems that save time and scale operations. With expertise in n8n, Make.com, and Python, I create solutions that connect APIs, process data, and automate complex business logic.
            </p>

            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Beyond automation, I build full-stack web applications using React and Django, bringing technical automation capabilities to user-friendly interfaces. My work bridges the gap between powerful AI tools and practical business needs.
            </p>

            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Whether it's automating client outreach, processing invoices with AI, or building responsive web applications, I focus on delivering measurable results and maintainable solutions.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Skills & Technologies
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <skill.icon className="text-blue-600 dark:text-blue-400" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {skill.category}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="text-gray-600 dark:text-gray-400 flex items-center"
                    >
                      <span className="inline-block w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
