import React from 'react'
import { motion } from 'framer-motion'
import { Target, Eye, Heart, Users } from 'lucide-react'
import { Card, CardContent } from './ui/card'

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-recao-charcoal mb-4">
            About ReCAO
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Founded in 2021, Resilient Communities Aid Organisation was established in response to the 
            critical needs of rural communities in Uganda, focusing on sustainable development and community empowerment.
          </p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp}>
            <h3 className="text-2xl font-bold text-recao-charcoal mb-6">Our Story</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Recognizing that education and healthcare are fundamental pillars of community development, 
              we embarked on a mission to empower individuals through targeted initiatives. Our flagship 
              project, the Education Quality and Inclusive Program (EQUIP), includes the Girl Outreach 
              Project (GOP) dedicated to supporting girls' education.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              As we deepened our engagement with communities, we realized that challenges were complex 
              and interconnected, requiring a comprehensive approach. In 2022, we expanded to include 
              the Community Health And Maternal-Child Nutrition Program (CHAMP).
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we operate six integrated programs addressing education, health, water, agriculture, 
              and economic empowerment, working hand-in-hand with communities to create lasting change.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 gap-4"
            variants={fadeInUp}
          >
            <div className="space-y-4">
              <div className="bg-recao-light-blue p-6 rounded-lg">
                <Users className="w-8 h-8 text-recao-blue mb-3" />
                <h4 className="font-semibold text-recao-charcoal mb-2">Community-Led</h4>
                <p className="text-sm text-gray-600">We work with communities to identify needs and co-create solutions</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <Heart className="w-8 h-8 text-recao-green mb-3" />
                <h4 className="font-semibold text-recao-charcoal mb-2">Holistic Approach</h4>
                <p className="text-sm text-gray-600">Addressing interconnected challenges through integrated programs</p>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-orange-50 p-6 rounded-lg">
                <Target className="w-8 h-8 text-recao-orange mb-3" />
                <h4 className="font-semibold text-recao-charcoal mb-2">Sustainable Impact</h4>
                <p className="text-sm text-gray-600">Building long-term resilience and self-reliance in communities</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg">
                <Eye className="w-8 h-8 text-recao-purple mb-3" />
                <h4 className="font-semibold text-recao-charcoal mb-2">Transparency</h4>
                <p className="text-sm text-gray-600">Clear reporting and accountability in all our initiatives</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-2 gap-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp}>
            <Card className="h-full hover-lift">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-recao-blue rounded-full flex items-center justify-center mr-4">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-recao-charcoal">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To improve the lives of vulnerable communities in Uganda by providing essential support 
                  in education, healthcare, water and sanitation, agriculture, and economic empowerment. 
                  We strive to uplift individuals and families by promoting sustainable development and 
                  community-led initiatives that address poverty, inequality, and health disparities.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover-lift">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-recao-green rounded-full flex items-center justify-center mr-4">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-recao-charcoal">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To empower communities in Uganda to thrive through access to quality education, healthcare, 
                  clean water, sustainable agriculture, and economic opportunities, fostering a future of 
                  resilience, dignity, and self-reliance where every community member has the opportunity 
                  to reach their full potential.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

