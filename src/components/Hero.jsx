import React from 'react'
import {HERO_CONTENT} from "../constants"
import { motion } from 'motion/react'
import { FiDownload, FiChevronDown } from 'react-icons/fi'

const Hero = () => {
  return (
    <div className='border-b mx-6 border-neutral-900 pb-4 lg:mb-35'>
      <div className='flex flex-wrap'>
        <div className='w-full'>
        <div className='flex flex-col items-center min-h-[60vh] justify-center py-12'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className='text-center'
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className='inline-block mb-6'
              >
                <span className='text-purple-600 dark:text-purple-400 font-semibold'>Welcome to my portfolio</span>
              </motion.div>
              
              <h1 className='pb-6 text-6xl font-bold tracking-tight lg:mt-0 lg:text-8xl dark:bg-gradient-to-r dark:from-white dark:via-purple-200 dark:to-purple-400 dark:bg-clip-text dark:text-transparent text-gray-900'>
                Ayush Kumar
              </h1>
              
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className='dark:bg-gradient-to-r dark:from-pink-300 dark:via-slate-500 dark:to-purple-500 dark:bg-clip-text dark:text-transparent text-4xl font-semibold tracking-tight text-purple-600 block mb-6'
              >
                Full Stack Developer
              </motion.span>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className='my-6 max-w-2xl py-6 font-light tracking-tight text-gray-700 dark:text-neutral-300 mx-auto text-lg'
              >
                {HERO_CONTENT}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className='flex gap-4 justify-center flex-wrap mt-8'
              >
                <a
                  href="#projects"
                  className='px-8 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-all hover:shadow-lg hover:shadow-purple-500/50'
                >
                  View My Work
                </a>
                <a
                  href="https://www.linkedin.com/in/ayush-kumar-089134156/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className='px-8 py-3 rounded-lg border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-500 hover:bg-blue-100 dark:hover:bg-blue-500/10 font-semibold transition-all flex items-center gap-2'
                >
                  💼 LinkedIn
                </a>
              </motion.div>
            </motion.div>
            
            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className='absolute bottom-8 left-1/2 transform -translate-x-1/2'
            >
              <FiChevronDown size={24} className='text-purple-600 dark:text-purple-400' />
            </motion.div>
        </div>
        </div>
      </div>
    </div>

  )
}

export default Hero
