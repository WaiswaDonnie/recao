import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Users, GraduationCap, Droplets, Utensils, ArrowRight, Check } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'

const Donation = () => {
  const [selectedAmount, setSelectedAmount] = useState(50)
  const [customAmount, setCustomAmount] = useState('')

  const donationOptions = [
    { amount: 25, impact: 'Provides school supplies for 2 children' },
    { amount: 50, impact: 'Supports clean water access for 1 family' },
    { amount: 100, impact: 'Funds healthcare for 5 children for a month' },
    { amount: 250, impact: 'Sponsors a girl\'s education for a full term' }
  ]

  const impactAreas = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: '$25 provides school supplies and books for one child for a full term',
      color: 'text-recao-blue'
    },
    {
      icon: Droplets,
      title: 'Clean Water',
      description: '$50 helps build and maintain water access points in rural communities',
      color: 'text-recao-blue'
    },
    {
      icon: Heart,
      title: 'Healthcare',
      description: '$75 covers medical treatment and nutrition support for one child',
      color: 'text-recao-green'
    },
    {
      icon: Utensils,
      title: 'Agriculture',
      description: '$100 provides seeds, tools, and training for one farming family',
      color: 'text-recao-green'
    }
  ]

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount)
    setCustomAmount('')
  }

  const handleCustomAmount = (value) => {
    setCustomAmount(value)
    setSelectedAmount(null)
  }

  return (
    <section id="donation" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-recao-charcoal mb-4">
            Make a Difference Today
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Your donation directly impacts lives in rural Uganda. Every contribution, no matter the size, 
            helps us build stronger, more resilient communities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Donation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-recao-charcoal mb-6">Choose Your Impact</h3>
                
                {/* Donation Amount Options */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {donationOptions.map((option) => (
                    <button
                      key={option.amount}
                      onClick={() => handleAmountSelect(option.amount)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedAmount === option.amount
                          ? 'border-recao-orange bg-orange-50'
                          : 'border-gray-200 hover:border-recao-orange/50'
                      }`}
                    >
                      <div className="text-2xl font-bold text-recao-charcoal mb-1">
                        ${option.amount}
                      </div>
                      <div className="text-sm text-gray-600">
                        {option.impact}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Or enter custom amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => handleCustomAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-recao-orange focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Donation Type */}
                <div className="mb-6">
                  <div className="flex space-x-4">
                    <button className="flex-1 py-3 px-4 bg-recao-orange text-white rounded-lg font-medium">
                      One-time
                    </button>
                    <button className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50">
                      Monthly
                    </button>
                  </div>
                </div>

                {/* Impact Message */}
                {(selectedAmount || customAmount) && (
                  <motion.div 
                    className="bg-recao-light-blue p-4 rounded-lg mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center text-recao-blue">
                      <Heart className="w-5 h-5 mr-2" />
                      <span className="font-medium">
                        Your ${selectedAmount || customAmount} donation will help transform lives!
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* Donate Button */}
                <Button 
                  size="lg" 
                  className="w-full bg-recao-orange hover:bg-recao-orange/90 text-white py-4 text-lg font-semibold"
                >
                  Donate ${selectedAmount || customAmount || '0'} Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                {/* Security Note */}
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-500">
                    <Check className="w-4 h-4 inline mr-1" />
                    Secure payment processing • 100% goes to programs
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Impact Areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-recao-charcoal mb-6">Where Your Money Goes</h3>
            
            <div className="space-y-6">
              {impactAreas.map((area, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center`}>
                    <area.icon className={`w-6 h-6 ${area.color}`} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-recao-charcoal mb-1">
                      {area.title}
                    </h4>
                    <p className="text-gray-600">
                      {area.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Transparency Note */}
            <motion.div 
              className="mt-8 p-6 bg-green-50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-recao-green mb-2">
                100% Transparency Promise
              </h4>
              <p className="text-gray-600 text-sm">
                We believe in complete transparency. Every donation is tracked and reported, 
                and 100% of your contribution goes directly to our programs. Administrative 
                costs are covered by separate operational funding.
              </p>
            </motion.div>

            {/* Other Ways to Help */}
            <motion.div 
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-recao-charcoal mb-4">
                Other Ways to Help
              </h4>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Volunteer with Us
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Heart className="w-4 h-4 mr-2" />
                  Sponsor a Child
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Corporate Partnership
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Donation

