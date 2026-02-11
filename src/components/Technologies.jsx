import React from 'react'
import { motion } from 'motion/react'
import { RiReactjsLine } from 'react-icons/ri'
import { TbBrandNextjs } from 'react-icons/tb'
import { SiMongodb } from 'react-icons/si'
import { SiPrisma } from 'react-icons/si'
import { FaNodeJs } from 'react-icons/fa'
import { DiPostgresql } from 'react-icons/di'
import { DiDocker } from 'react-icons/di'
import { SiTypescript, SiPython } from 'react-icons/si'

const Technologies = () => {
  const techStack = [
    { icon: RiReactjsLine, name: 'React', color: 'text-cyan-400', delay: 0.1 },
    { icon: TbBrandNextjs, name: 'Next.js', color: 'text-neutral-300', delay: 0.2 },
    { icon: FaNodeJs, name: 'Node.js', color: 'text-green-500', delay: 0.3 },
    { icon: SiMongodb, name: 'MongoDB', color: 'text-green-600', delay: 0.4 },
    { icon: DiPostgresql, name: 'PostgreSQL', color: 'text-blue-400', delay: 0.5 },
    { icon: SiTypescript, name: 'TypeScript', color: 'text-blue-500', delay: 0.6 },
    { icon: SiPython, name: 'Python', color: 'text-yellow-500', delay: 0.7 },
    { icon: SiPrisma, name: 'Prisma', color: 'text-neutral-300', delay: 0.8 },
    { icon: DiDocker, name: 'Docker', color: 'text-blue-600', delay: 0.9 },
  ]

  return (
    <div className='border-b border-neutral-800 pb-24'>
      <h1 className="my-20 text-center text-4xl font-bold text-gray-900 dark:text-white">Technologies & Tools</h1>
      <p className='text-center text-gray-700 dark:text-neutral-400 mb-12'>Tools and technologies I work with</p>

      <div className='flex flex-wrap items-center justify-center gap-8 px-8'>
        {techStack.map((tech, index) => {
          const Icon = tech.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.1 }}
              transition={{
                delay: tech.delay,
                duration: 0.5,
              }}
              className='flex flex-col items-center group'
            >
              <div className='relative group mb-3'>
                <div className='absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300'></div>
                <div className='relative bg-neutral-900 border-2 border-neutral-700 group-hover:border-purple-500 rounded-xl p-4 transition-all duration-300 group-hover:bg-neutral-800'>
                  <Icon className={`${tech.color} text-5xl transition-transform`} />
                </div>
              </div>
              <span className='text-sm font-medium text-gray-800 dark:text-neutral-300 dark:group-hover:text-purple-400 group-hover:text-purple-600 transition-colors'>{tech.name}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default Technologies
