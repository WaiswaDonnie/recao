import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Tag } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'

const News = () => {
  const newsArticles = [
    {
      id: 1,
      title: "New Water Point Brings Hope to Mukono Community",
      excerpt: "The latest WASH project installation provides clean water access to over 200 families, reducing waterborne diseases and improving quality of life.",
      date: "2024-07-15",
      category: "WASH",
      image: "/api/placeholder/400/250",
      featured: true
    },
    {
      id: 2,
      title: "50 Girls Graduate from GOP Menstrual Health Program",
      excerpt: "Our Girl Outreach Project celebrates another successful cohort of young women who completed comprehensive menstrual health education.",
      date: "2024-07-10",
      category: "GOP",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Agricultural Training Yields 300% Harvest Increase",
      excerpt: "SAFE program participants in Luweero District report unprecedented crop yields following sustainable farming techniques training.",
      date: "2024-07-05",
      category: "SAFE",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Community Health Outreach Reaches 500 Children",
      excerpt: "CHAMP program's latest health screening and nutrition support initiative successfully serves rural communities across three districts.",
      date: "2024-06-28",
      category: "CHAMP",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Women's Cooperative Launches 15 New Businesses",
      excerpt: "RISE program participants celebrate the launch of diverse income-generating activities, from tailoring to poultry farming.",
      date: "2024-06-20",
      category: "RISE",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "School Infrastructure Project Completed in Wakiso",
      excerpt: "EQUIP program delivers new classrooms and learning materials to underserved primary school, benefiting 300 students.",
      date: "2024-06-15",
      category: "EQUIP",
      image: "/api/placeholder/400/250"
    }
  ]

  const categoryColors = {
    WASH: 'bg-blue-100 text-blue-800',
    GOP: 'bg-purple-100 text-purple-800',
    SAFE: 'bg-green-100 text-green-800',
    CHAMP: 'bg-green-100 text-green-800',
    RISE: 'bg-orange-100 text-orange-800',
    EQUIP: 'bg-blue-100 text-blue-800'
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  return (
    <section id="news" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-recao-charcoal mb-4">
            Latest News & Updates
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay informed about our ongoing projects, community impact stories, and the latest 
            developments in our mission to empower rural Ugandan communities.
          </p>
        </motion.div>

        {/* Featured Article */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="overflow-hidden hover-lift">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <img 
                  src={newsArticles[0].image} 
                  alt={newsArticles[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    categoryColors[newsArticles[0].category]
                  }`}>
                    {newsArticles[0].category}
                  </span>
                </div>
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  {formatDate(newsArticles[0].date)}
                </div>
                <h3 className="text-2xl font-bold text-recao-charcoal mb-4">
                  {newsArticles[0].title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {newsArticles[0].excerpt}
                </p>
                <Button className="bg-recao-blue hover:bg-recao-blue/90 text-white self-start">
                  Read Full Story
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </div>
          </Card>
        </motion.div>

        {/* News Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {newsArticles.slice(1).map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover-lift cursor-pointer">
                <div className="relative">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                      categoryColors[article.category]
                    }`}>
                      {article.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {formatDate(article.date)}
                  </div>
                  <h4 className="text-lg font-bold text-recao-charcoal mb-3 line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Button variant="ghost" size="sm" className="text-recao-blue hover:text-recao-orange p-0">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Signup CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-recao-light-blue rounded-lg p-8">
            <h3 className="text-2xl font-bold text-recao-charcoal mb-4">
              Stay Updated
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter to receive the latest updates about our projects, 
              impact stories, and opportunities to get involved in our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-recao-blue focus:border-transparent"
              />
              <Button className="bg-recao-blue hover:bg-recao-blue/90 text-white px-6">
                Subscribe
              </Button>
            </div>
          </div>
        </motion.div>

        {/* View All News */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Button 
            variant="outline" 
            size="lg"
            className="border-recao-blue text-recao-blue hover:bg-recao-blue hover:text-white"
          >
            View All News
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default News

