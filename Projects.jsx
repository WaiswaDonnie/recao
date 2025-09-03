import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Heart, Droplets, Sprout, TrendingUp, Users } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'

const Projects = () => {
  const projects = [
    {
      id: 'equip',
      title: 'EQUIP',
      fullName: 'Education Quality and Inclusive Program',
      description: 'Improving educational infrastructure, providing resources to underserved schools, and promoting inclusive education through scholarships and mentorship programs.',
      icon: GraduationCap,
      color: 'bg-blue-50 border-blue-200',
      iconBg: 'bg-recao-blue',
      stats: '500+ Students Supported'
    },
    {
      id: 'champ',
      title: 'CHAMP',
      fullName: 'Community Health And Maternal-Child Nutrition Program',
      description: 'Conducting community health outreaches, supporting malnourished children, and working with government health facilities to improve maternal and child health.',
      icon: Heart,
      color: 'bg-green-50 border-green-200',
      iconBg: 'bg-recao-green',
      stats: '200+ Children Treated'
    },
    {
      id: 'wash',
      title: 'WASH',
      fullName: 'Water, Sanitation, and Hygiene',
      description: 'Supporting communities with safe water access and hygiene education, making lives better through clean water and sanitation infrastructure.',
      icon: Droplets,
      color: 'bg-blue-50 border-blue-200',
      iconBg: 'bg-recao-blue',
      stats: '15 Water Points Built'
    },
    {
      id: 'safe',
      title: 'SAFE',
      fullName: 'Sustainable Agriculture and Food Empowerment',
      description: 'Improving community agriculture through best farming practices, providing quality seeds, training, and resources to enhance agricultural productivity.',
      icon: Sprout,
      color: 'bg-green-50 border-green-200',
      iconBg: 'bg-recao-green',
      stats: '300+ Farmers Trained'
    },
    {
      id: 'rise',
      title: 'RISE',
      fullName: 'Rural Initiative for Socio-Economic Empowerment',
      description: 'Working with community members to start income-generating projects, providing financial training and microloans to women and youth.',
      icon: TrendingUp,
      color: 'bg-orange-50 border-orange-200',
      iconBg: 'bg-recao-orange',
      stats: '150+ Businesses Started'
    },
    {
      id: 'gop',
      title: 'GOP',
      fullName: 'Girl Outreach Project',
      description: 'Supporting girls\' education by providing menstrual health supplies, sensitization sessions, and essential educational resources to break barriers.',
      icon: Users,
      color: 'bg-purple-50 border-purple-200',
      iconBg: 'bg-recao-purple',
      stats: '400+ Girls Supported'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-recao-charcoal mb-4">
            Our Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Six integrated programs working together to create sustainable change in rural Ugandan communities, 
            addressing the interconnected challenges of education, health, water, agriculture, and economic empowerment.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Card className={`h-full hover-lift cursor-pointer border-2 ${project.color} transition-all duration-300 hover:shadow-xl`}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-16 h-16 ${project.iconBg} rounded-lg flex items-center justify-center mr-4 flex-shrink-0`}>
                      <project.icon className="w-10 h-10 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-recao-charcoal">{project.title}</h3>
                      <p className="text-sm text-gray-600 font-medium">{project.fullName}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-recao-orange">
                      {project.stats}
                    </span>
                    <Button variant="ghost" size="sm" className="text-recao-blue hover:text-recao-orange">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Button 
            size="lg" 
            className="bg-recao-blue hover:bg-recao-blue/90 text-white px-8 py-3"
          >
            Support All Projects
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

