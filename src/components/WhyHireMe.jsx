import React from 'react'
import { motion } from 'motion/react'
import { FiZap, FiTarget, FiGitBranch, FiLayers } from 'react-icons/fi'

const WhyHireMe = () => {
  const reasons = [
    {
      icon: FiZap,
      title: "Full Stack Expertise",
      description: "From React frontends to Node.js backends, I build complete, production-ready applications with modern tech stack."
    },
    {
      icon: FiTarget,
      title: "Problem Solver",
      description: "I don't just write code—I understand requirements deeply and deliver solutions that matter. My AI projects show this."
    },
    {
      icon: FiGitBranch,
      title: "DevOps & Scalability",
      description: "Experience with Docker and cloud architecture ensures applications are scalable, maintainable, and deployment-ready."
    },
    {
      icon: FiLayers,
      title: "AI/ML Integration",
      description: "Unique blend of web development with deep learning expertise. Can integrate AI models and build intelligent features."
    },
    {
      icon: FiTarget,
      title: "Quick Learner",
      description: "As an M.Tech student, I'm constantly learning new technologies and paradigms. Adaptable to any tech stack."
    },
    {
      icon: FiZap,
      title: "Building During Studies",
      description: "Shipped 10+ production projects while pursuing M.Tech. Shows time management, dedication, and real-world impact."
    }
  ]

  return (
    <div className="border-b border-neutral-900 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16"
      >
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Why <span className='dark:bg-gradient-to-r dark:from-purple-400 dark:to-pink-400 dark:bg-clip-text dark:text-transparent text-purple-600'>Hire Me?</span>
        </h1>
        <p className="text-lg text-gray-700 dark:text-neutral-300 max-w-3xl mx-auto">
          I bring a unique combination of skills, proven ability to deliver, and a growth mindset that makes me a valuable addition to any team.
        </p>
      </motion.div>

      <div className="flex justify-center">
        <div className="w-full max-w-6xl px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-lg dark:bg-gradient-to-br dark:from-neutral-800/50 dark:to-neutral-900/50 from-purple-50 to-pink-50 dark:border border-purple-300 dark:border-purple-500/30 hover:dark:border-purple-400 hover:border-purple-400 transition-all duration-300"
                >
                  <Icon className='text-3xl text-purple-600 dark:text-purple-400 mb-4' />
                  <h3 className='text-xl font-bold text-gray-900 dark:text-white mb-2'>{reason.title}</h3>
                  <p className='text-gray-700 dark:text-neutral-400 text-sm leading-relaxed'>{reason.description}</p>
                </motion.div>
              )
            })}
          </div>

          {/* GitHub CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-16 p-8 rounded-xl dark:bg-purple-900/20 dark:border-purple-500/30 bg-purple-200/30 border border-purple-400/50 text-center"
          >
            <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-3'>See My Work</h3>
            <p className='text-gray-700 dark:text-neutral-300 mb-6 max-w-2xl mx-auto'>
              Check out my GitHub profile to see clean code, multiple projects, and my contributions to the development community.
            </p>
            <a
              href="https://github.com/Ayush06102000"
              target="_blank"
              rel="noopener noreferrer"
              className='inline-block px-8 py-3 bg-purple-600 hover:bg-purple-700 dark:bg-purple-600 dark:hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-200'
            >
              Visit My GitHub
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default WhyHireMe
