import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Users, GraduationCap, Droplets, Heart, TrendingUp, Building } from 'lucide-react'

const Impact = () => {
  const [isVisible, setIsVisible] = useState(false)

  const stats = [
    {
      icon: Users,
      number: 1000,
      suffix: '+',
      label: 'Lives Impacted',
      description: 'Individuals directly benefiting from our programs',
      color: 'text-recao-blue'
    },
    {
      icon: GraduationCap,
      number: 500,
      suffix: '+',
      label: 'Students Supported',
      description: 'Children receiving educational support through EQUIP',
      color: 'text-recao-green'
    },
    {
      icon: Droplets,
      number: 15,
      suffix: '',
      label: 'Water Points Built',
      description: 'Clean water access points constructed in communities',
      color: 'text-recao-blue'
    },
    {
      icon: Heart,
      number: 200,
      suffix: '+',
      label: 'Children Treated',
      description: 'Malnourished children supported through CHAMP',
      color: 'text-recao-green'
    },
    {
      icon: TrendingUp,
      number: 150,
      suffix: '+',
      label: 'Businesses Started',
      description: 'Income-generating projects launched through RISE',
      color: 'text-recao-orange'
    },
    {
      icon: Building,
      number: 50,
      suffix: '+',
      label: 'Communities Reached',
      description: 'Rural communities actively engaged in our programs',
      color: 'text-recao-purple'
    }
  ]

  const CounterAnimation = ({ number, suffix, isVisible }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (isVisible) {
        const duration = 2000 // 2 seconds
        const steps = 60
        const increment = number / steps
        let current = 0

        const timer = setInterval(() => {
          current += increment
          if (current >= number) {
            setCount(number)
            clearInterval(timer)
          } else {
            setCount(Math.floor(current))
          }
        }, duration / steps)

        return () => clearInterval(timer)
      }
    }, [isVisible, number])

    return (
      <span className="text-4xl lg:text-5xl font-bold">
        {count.toLocaleString()}{suffix}
      </span>
    )
  }

  return (
    <section id="impact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-recao-charcoal mb-4">
            Our Impact
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Since 2021, we've been making measurable differences in the lives of rural Ugandan communities. 
            Here's how your support translates into real change.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          onViewportEnter={() => setIsVisible(true)}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg p-8 text-center hover-lift"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              
              <div className={`${stat.color} mb-2`}>
                <CounterAnimation 
                  number={stat.number} 
                  suffix={stat.suffix} 
                  isVisible={isVisible} 
                />
              </div>
              
              <h3 className="text-xl font-semibold text-recao-charcoal mb-2">
                {stat.label}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Progress Bars */}
        <motion.div 
          className="mt-16 bg-white rounded-lg p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-recao-charcoal mb-8 text-center">
            2024 Goals Progress
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Education Support</span>
                <span className="text-sm text-gray-500">75%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  className="bg-recao-blue h-2 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "75%" }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Water Access</span>
                <span className="text-sm text-gray-500">60%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  className="bg-recao-blue h-2 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "60%" }}
                  transition={{ duration: 1.5, delay: 0.7 }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Healthcare Outreach</span>
                <span className="text-sm text-gray-500">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  className="bg-recao-green h-2 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "85%" }}
                  transition={{ duration: 1.5, delay: 0.9 }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Economic Empowerment</span>
                <span className="text-sm text-gray-500">70%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  className="bg-recao-orange h-2 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "70%" }}
                  transition={{ duration: 1.5, delay: 1.1 }}
                  viewport={{ once: true }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Impact

