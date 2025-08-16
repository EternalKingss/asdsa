import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Brain, 
  Zap, 
  Shield, 
  Cpu, 
  ChevronRight, 
  Play,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Target,
  Users,
  Award,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-purple-400" />
            <span className="text-xl font-bold">NeuroAI</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-purple-400 transition-colors">About AI</a>
            <a href="#services" className="hover:text-purple-400 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-purple-400 transition-colors">Gallery</a>
            <a href="#testimonials" className="hover:text-purple-400 transition-colors">Testimonials</a>
            <a href="#blog" className="hover:text-purple-400 transition-colors">Blog</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900/95 backdrop-blur-sm border-t border-purple-500/20 p-6">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-purple-400 transition-colors">About AI</a>
              <a href="#services" className="hover:text-purple-400 transition-colors">Services</a>
              <a href="#gallery" className="hover:text-purple-400 transition-colors">Gallery</a>
              <a href="#testimonials" className="hover:text-purple-400 transition-colors">Testimonials</a>
              <a href="#blog" className="hover:text-purple-400 transition-colors">Blog</a>
              <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Animated Background Circles */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-xl animate-pulse-glow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-xl animate-pulse-glow" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-600/20 rounded-full blur-xl animate-pulse-glow" style={{animationDelay: '2s'}}></div>
          
          {/* Neural Network Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 1000">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#9333ea', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#a855f7', stopOpacity: 0}} />
              </linearGradient>
            </defs>
            <path d="M100,200 Q400,100 700,300 T900,500" stroke="url(#grad1)" strokeWidth="2" fill="none" />
            <path d="M200,800 Q500,600 800,400 T900,100" stroke="url(#grad1)" strokeWidth="2" fill="none" />
            <path d="M50,500 Q300,300 600,600 T950,400" stroke="url(#grad1)" strokeWidth="2" fill="none" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="mb-8">
            {/* Floating Brain Icon */}
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
              <Brain className="relative h-24 w-24 mx-auto text-purple-400 animate-float" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">ARTIFICIAL</span>
            <br />
            <span className="gradient-text">INTELLIGENCE</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your business with cutting-edge AI solutions. 
            Harness the power of machine learning to unlock unprecedented insights and automation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg glow-border group"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-purple-500 text-purple-300 hover:bg-purple-500/10 px-8 py-4 text-lg group"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">98%</div>
              <div className="text-gray-400">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">2.5x</div>
              <div className="text-gray-400">Faster Processing</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pink-400 mb-2">500+</div>
              <div className="text-gray-400">Satisfied Clients</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="h-6 w-6 text-purple-400 rotate-90" />
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Powerful AI Features</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover how our advanced AI technologies can revolutionize your business operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Cpu className="h-12 w-12 text-purple-400" />,
                title: "Neural Processing",
                description: "Advanced neural networks that learn and adapt to your specific business needs with unprecedented accuracy."
              },
              {
                icon: <Zap className="h-12 w-12 text-yellow-400" />,
                title: "Lightning Fast",
                description: "Process massive datasets in real-time with our optimized AI algorithms and cloud infrastructure."
              },
              {
                icon: <Shield className="h-12 w-12 text-green-400" />,
                title: "Secure & Private",
                description: "Enterprise-grade security with end-to-end encryption ensuring your data remains protected."
              },
              {
                icon: <Target className="h-12 w-12 text-red-400" />,
                title: "Precision Analytics",
                description: "Get actionable insights with machine learning models trained on industry-specific data."
              },
              {
                icon: <Users className="h-12 w-12 text-blue-400" />,
                title: "Team Collaboration",
                description: "Seamlessly integrate AI into your team workflow with intuitive collaboration tools."
              },
              {
                icon: <Award className="h-12 w-12 text-pink-400" />,
                title: "Award Winning",
                description: "Industry-recognized AI solutions trusted by Fortune 500 companies worldwide."
              }
            ].map((feature, index) => (
              <Card key={index} className="bg-gray-800/50 border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group hover:glow-border">
                <CardHeader>
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">The Future of Intelligence</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Our AI platform combines cutting-edge machine learning algorithms with intuitive design 
                to deliver solutions that not only meet today's challenges but anticipate tomorrow's opportunities.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                From natural language processing to computer vision, our comprehensive suite of AI tools 
                empowers businesses to automate complex processes, gain deeper insights, and make data-driven decisions.
              </p>
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3">
                Learn More About AI
                <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              {/* AI Brain Visualization */}
              <div className="relative w-full h-96 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-radial from-purple-500/30 via-transparent to-transparent rounded-full"></div>
                <div className="relative">
                  <Brain className="h-48 w-48 text-purple-400 animate-pulse-glow" />
                  {/* Orbiting Elements */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-80 h-80 border border-purple-500/30 rounded-full animate-spin" style={{animationDuration: '20s'}}>
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <Cpu className="h-8 w-8 text-blue-400" />
                      </div>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                        <Zap className="h-8 w-8 text-yellow-400" />
                      </div>
                      <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <Shield className="h-8 w-8 text-green-400" />
                      </div>
                      <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                        <Target className="h-8 w-8 text-red-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">What Our Clients Say</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Trusted by industry leaders worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                title: "CTO, TechCorp",
                quote: "NeuroAI transformed our data processing capabilities. We've seen a 300% increase in efficiency.",
                rating: 5
              },
              {
                name: "Michael Chen",
                title: "CEO, InnovateLab",
                quote: "The accuracy and speed of their AI models is unprecedented. Highly recommended!",
                rating: 5
              },
              {
                name: "Emily Rodriguez",
                title: "Data Scientist, Global Systems",
                quote: "Outstanding support and cutting-edge technology. NeuroAI is our go-to AI partner.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-gray-800/50 border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Sparkles key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <CardDescription className="text-gray-300 text-base leading-relaxed">
                    "{testimonial.quote}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <CardTitle className="text-lg text-white">{testimonial.name}</CardTitle>
                    <p className="text-purple-400">{testimonial.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Ready to Transform Your Business?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of companies already using our AI solutions to drive innovation and growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Input 
              placeholder="Enter your email address" 
              className="max-w-sm bg-gray-800/50 border-purple-500/50 text-white placeholder:text-gray-400"
            />
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 whitespace-nowrap">
              Get Started Today
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-16 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-8 w-8 text-purple-400" />
                <span className="text-xl font-bold">NeuroAI</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Pioneering the future of artificial intelligence with innovative solutions that empower businesses worldwide.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors">Machine Learning</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Data Analytics</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">AI Consulting</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Custom Solutions</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-purple-400" />
                  <span>hello@neuroai.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-purple-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-purple-400" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 NeuroAI. All rights reserved. Powered by cutting-edge artificial intelligence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
