import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Card, CardContent } from './ui/card'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Sarah Nakato",
      role: "Mother of 3, CHAMP Beneficiary",
      location: "Mukono District",
      quote: "Before ReCAO came to our community, my youngest child was severely malnourished. Through the CHAMP program, not only did my child receive proper nutrition support, but I also learned about proper feeding practices. Today, all my children are healthy and thriving in school.",
      image: "/api/placeholder/80/80",
      program: "CHAMP"
    },
    {
      name: "James Musoke",
      role: "Farmer, SAFE Program Participant",
      location: "Luweero District",
      quote: "The agricultural training and quality seeds provided through the SAFE program have transformed my farming. My harvest has increased by 300%, and I can now afford to send all my children to school. ReCAO didn't just give us fish; they taught us how to fish.",
      image: "/api/placeholder/80/80",
      program: "SAFE"
    },
    {
      name: "Grace Namuli",
      role: "Student, GOP Beneficiary",
      location: "Wakiso District",
      quote: "I used to miss school every month because I couldn't afford sanitary pads. The Girl Outreach Project changed everything. Now I attend school regularly, and I'm the top student in my class. I dream of becoming a doctor to help my community.",
      image: "/api/placeholder/80/80",
      program: "GOP"
    },
    {
      name: "Peter Ssemakula",
      role: "Village Chairman",
      location: "Mpigi District",
      quote: "The water point built in our village through the WASH program has reduced waterborne diseases by 80%. Women and children no longer walk 5 kilometers for water. This has given our children more time for education and our women more time for income-generating activities.",
      image: "/api/placeholder/80/80",
      program: "WASH"
    },
    {
      name: "Mary Nabirye",
      role: "Small Business Owner, RISE Participant",
      location: "Mityana District",
      quote: "The microfinance support and business training from RISE helped me start my tailoring business. I now employ 3 other women in my community. We're not just surviving anymore; we're thriving and building a better future for our families.",
      image: "/api/placeholder/80/80",
      program: "RISE"
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const programColors = {
    CHAMP: 'bg-green-100 text-green-800',
    SAFE: 'bg-green-100 text-green-800',
    GOP: 'bg-purple-100 text-purple-800',
    WASH: 'bg-blue-100 text-blue-800',
    RISE: 'bg-orange-100 text-orange-800'
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-recao-charcoal mb-4">
            Stories of Change
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear directly from the communities we serve. These are real stories of transformation, 
            hope, and resilience from the people whose lives have been touched by our programs.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white shadow-xl">
              <CardContent className="p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  {/* Quote Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-recao-orange rounded-full flex items-center justify-center">
                      <Quote className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left">
                    <blockquote className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 italic">
                      "{testimonials[currentTestimonial].quote}"
                    </blockquote>
                    
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-recao-charcoal">
                          {testimonials[currentTestimonial].name}
                        </h4>
                        <p className="text-gray-600 mb-1">
                          {testimonials[currentTestimonial].role}
                        </p>
                        <p className="text-sm text-gray-500">
                          {testimonials[currentTestimonial].location}
                        </p>
                      </div>
                      
                      <div className="mt-4 lg:mt-0">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          programColors[testimonials[currentTestimonial].program]
                        }`}>
                          {testimonials[currentTestimonial].program} Program
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-recao-orange' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Additional Testimonials Grid */}
        <motion.div 
          className="mt-16 grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Card key={index} className="hover-lift">
              <CardContent className="p-6">
                <div className={`inline-block px-2 py-1 rounded text-xs font-medium mb-3 ${
                  programColors[testimonial.program]
                }`}>
                  {testimonial.program}
                </div>
                <blockquote className="text-sm text-gray-600 mb-4 italic">
                  "{testimonial.quote.substring(0, 120)}..."
                </blockquote>
                <div>
                  <h5 className="font-semibold text-recao-charcoal">{testimonial.name}</h5>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials

