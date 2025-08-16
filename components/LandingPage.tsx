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
  MapPin,
  Download,
  Github,
  MessageSquare,
  Mic,
  Settings,
  FileText,
  Calendar,
  Monitor
} from 'lucide-react';

const JarvisLandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">JARVIS</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#demo" className="hover:text-blue-400 transition-colors">Demo</a>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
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
          <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900/95 backdrop-blur-sm border-t border-blue-500/20 p-6">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
              <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
              <a href="#demo" className="hover:text-blue-400 transition-colors">Demo</a>
              <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-600/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
          
          {/* Neural Network Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1000 1000">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#06b6d4', stopOpacity: 0}} />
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
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
              <Brain className="relative h-24 w-24 mx-auto text-blue-400 animate-bounce" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">JARVIS</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">AI ASSISTANT</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your personal AI assistant for voice control, automation, and intelligent task management.
            Inspired by Iron Man's Jarvis, built for the real world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg group shadow-lg shadow-blue-500/25"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Jarvis
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-blue-500 text-blue-300 hover:bg-blue-500/10 px-8 py-4 text-lg group"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">99%</div>
              <div className="text-gray-400">Voice Recognition</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">50+</div>
              <div className="text-gray-400">Commands Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-300 mb-2">24/7</div>
              <div className="text-gray-400">Always Listening</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="h-6 w-6 text-blue-400 rotate-90" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Powerful Features</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Experience the next generation of AI assistance with advanced voice control and automation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Mic className="h-12 w-12 text-blue-400" />,
                title: "Voice Recognition",
                description: "Advanced speech recognition powered by OpenAI Whisper for accurate voice commands and natural conversations."
              },
              {
                icon: <Monitor className="h-12 w-12 text-cyan-400" />,
                title: "System Control",
                description: "Full control over your Windows system - open applications, manage files, control settings, and more with voice commands."
              },
              {
                icon: <Brain className="h-12 w-12 text-blue-300" />,
                title: "GPT-4 Integration",
                description: "Powered by OpenAI's GPT-4 for intelligent conversations, problem-solving, and creative assistance."
              },
              {
                icon: <FileText className="h-12 w-12 text-cyan-300" />,
                title: "File Management",
                description: "Organize, search, and manage your files and folders using natural voice commands."
              },
              {
                icon: <Calendar className="h-12 w-12 text-blue-500" />,
                title: "Task Automation",
                description: "Automate repetitive tasks, set reminders, and create custom workflows with simple voice instructions."
              },
              {
                icon: <Settings className="h-12 w-12 text-cyan-500" />,
                title: "Customizable",
                description: "Personalize Jarvis with custom commands, preferences, and voice triggers to match your workflow."
              }
            ].map((feature, index) => (
              <Card key={index} className="bg-gray-800/50 border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 group hover:shadow-lg hover:shadow-blue-500/25">
                <CardHeader>
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-blue-300 transition-colors">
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

      {/* Demo Section */}
      <section id="demo" className="py-20 px-6 bg-gradient-to-r from-blue-900/20 to-cyan-900/20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              See Jarvis in Action
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Watch how Jarvis responds to voice commands and automates tasks
          </p>
          
          <div className="relative bg-gray-900/50 rounded-xl border border-blue-500/30 p-8 mb-8">
            <div className="aspect-video bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg flex items-center justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg group"
              >
                <Play className="mr-2 h-8 w-8 group-hover:scale-110 transition-transform" />
                Play Demo Video
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gray-800/30 border-blue-500/20">
              <CardHeader>
                <CardTitle className="text-lg text-blue-300">Voice Control Demo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  See how Jarvis responds to natural voice commands and controls your system
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-800/30 border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-lg text-cyan-300">AI Conversation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  Experience intelligent conversations powered by GPT-4 integration
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">The Future is Here</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Jarvis brings science fiction to reality with advanced AI capabilities that understand context, 
                learn from your preferences, and adapt to your workflow.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Built with cutting-edge technologies including OpenAI's GPT-4 and Whisper, Jarvis offers 
                a seamless voice-controlled computing experience that feels truly futuristic.
              </p>
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3">
                Learn More
                <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              {/* AI Brain Visualization */}
              <div className="relative w-full h-96 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-radial from-blue-500/30 via-transparent to-transparent rounded-full"></div>
                <div className="relative">
                  <Brain className="h-48 w-48 text-blue-400 animate-pulse" />
                  {/* Orbiting Elements */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-80 h-80 border border-blue-500/30 rounded-full animate-spin" style={{animationDuration: '20s'}}>
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <Mic className="h-8 w-8 text-cyan-400" />
                      </div>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                        <Zap className="h-8 w-8 text-blue-300" />
                      </div>
                      <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <Shield className="h-8 w-8 text-cyan-300" />
                      </div>
                      <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                        <Settings className="h-8 w-8 text-blue-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600/20 to-cyan-600/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Ready to Meet Your AI Assistant?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Download Jarvis today and experience the future of voice-controlled computing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg group"
            >
              <Download className="mr-2 h-5 w-5" />
              Download for Windows
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-blue-500 text-blue-300 hover:bg-blue-500/10 px-8 py-4 text-lg group"
            >
              <Github className="mr-2 h-5 w-5" />
              View on GitHub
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
                <Brain className="h-8 w-8 text-blue-400" />
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">JARVIS</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Your personal AI assistant for voice control, automation, and intelligent task management. Inspired by Iron Man's Jarvis.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Features</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Voice Recognition</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">System Control</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">GPT Integration</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">File Management</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">GitHub Repository</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Installation Guide</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Voice Commands</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact & Support</h3>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span>jarvis@ai-assistant.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Github className="h-5 w-5 text-blue-400" />
                  <span>github.com/your-username/Jarvis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageSquare className="h-5 w-5 text-blue-400" />
                  <span>Discord Community</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Jarvis AI Assistant. Open source project powered by artificial intelligence.</p>
            <p className="mt-2 text-sm">Inspired by Iron Man's Jarvis • Built with ❤️ for the developer community</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JarvisLandingPage;