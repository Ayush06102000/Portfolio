import React from 'react'
import { ABOUT_TEXT } from '../constants'
import { motion } from 'motion/react'
import { FiCode, FiTrendingUp, FiUsers } from 'react-icons/fi'

const About = () => {
  const stats = [
    { icon: FiCode, label: 'Projects Built', value: '10+' },
    { icon: FiTrendingUp, label: 'Skills Mastered', value: '15+' },
    { icon: FiUsers, label: 'Technologies', value: '20+' },
  ]

  return (
    <div className='border-b border-neutral-900 pb-24'>
        <h1 className='my-20 text-center text-4xl font-bold text-gray-900 dark:text-white'>About <span className='dark:bg-gradient-to-r dark:from-purple-400 dark:to-pink-400 dark:bg-clip-text dark:text-transparent text-purple-600'>Me</span></h1>
        
        <div className='flex justify-center'>    
          <div className='w-full max-w-4xl px-8'>
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className='py-8'
            >
              <p className='text-gray-800 dark:text-neutral-300 leading-relaxed text-lg mb-8'>{ABOUT_TEXT}</p>
            </motion.div>
            
            {/* Stats Section */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 my-12'>
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    className='text-center p-6 rounded-lg bg-gradient-to-br dark:from-neutral-800/50 dark:to-neutral-900/50 from-purple-100/50 to-pink-100/50 border dark:border-neutral-700 border-purple-300 hover:dark:border-purple-500 hover:border-purple-500 transition-colors'
                  >
                    <Icon size={32} className='text-purple-600 dark:text-purple-400 mx-auto mb-3' />
                    <h3 className='text-3xl font-bold text-gray-900 dark:text-white mb-2'>{stat.value}</h3>
                    <p className='text-gray-700 dark:text-neutral-400'>{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>
            
            {/* Skills Highlight */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className='p-6 rounded-lg dark:bg-purple-900/20 dark:border-purple-500/30 bg-purple-200/30 border border-purple-400/50 mt-8'
            >
              <p className='dark:text-purple-300 text-purple-700 text-center font-semibold'>🎓 M.Tech Student at NIT Patna | Full Stack Developer | DevOps Enthusiast | Deep Learning Explorer</p>
            </motion.div>
          </div>        
        </div>  
    </div>
  )
}

export default About
