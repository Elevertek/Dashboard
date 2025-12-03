import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { GraduationCap, Sparkles, Award, TrendingUp, Users, BookOpen, Zap, ArrowRight, CheckCircle } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-background overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-8 max-w-5xl mx-auto">
            {/* Logo & Title with Animation */}
            <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in">
              <div className="relative">
                <GraduationCap className="w-20 h-20 text-primary animate-bounce" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-0 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse" />
              </div>
              <h1 className="text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Eleveratek
              </h1>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-foreground leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              AI-Powered Learning
              <br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Management System
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Transform education with intelligent course creation, personalized learning paths, and gamified experiences that engage and inspire.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center pt-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <Link to="/login">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg px-10 py-6 group shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="text-lg px-10 py-6 border-2 hover:bg-accent transition-all duration-300 hover:scale-105 shadow-lg">
                  Create Account
                </Button>
              </Link>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              {[
                { icon: Users, label: 'Active Users', value: '10K+' },
                { icon: BookOpen, label: 'Courses', value: '500+' },
                { icon: Award, label: 'Certificates', value: '25K+' },
                { icon: Zap, label: 'Success Rate', value: '95%' },
              ].map((stat, idx) => (
                <Card key={idx} className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Powerful Features</h3>
            <p className="text-xl text-muted-foreground">Everything you need to create amazing learning experiences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Sparkles,
                title: 'AI Course Builder',
                description: 'Automatically generate courses, quizzes, and content from your materials using advanced AI',
                color: 'from-primary to-primary/50',
              },
              {
                icon: Award,
                title: 'Gamification',
                description: 'Engage learners with badges, XP points, leaderboards, and achievement tracking',
                color: 'from-secondary to-secondary/50',
              },
              {
                icon: TrendingUp,
                title: 'Advanced Analytics',
                description: 'Track performance, engagement, and learning outcomes in real-time with detailed insights',
                color: 'from-primary to-secondary',
              },
            ].map((feature, idx) => (
              <Card
                key={idx}
                className="p-8 bg-card/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 hover:scale-105 group border-2 hover:border-primary/50 animate-fade-in-up"
                style={{ animationDelay: `${1 + idx * 0.2}s` }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-center">{feature.title}</h3>
                <p className="text-muted-foreground text-center leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
              <h3 className="text-3xl font-bold mb-8 text-center">Why Choose Eleveratek?</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  'AI-powered course generation',
                  'Personalized learning paths',
                  'Real-time analytics dashboard',
                  'Gamification & rewards',
                  'Mobile-friendly interface',
                  'Certificate management',
                  'Interactive quizzes',
                  'Progress tracking',
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: `${1.5 + idx * 0.1}s` }}>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto px-4 py-20">
          <Card className="max-w-4xl mx-auto p-12 text-center bg-gradient-to-r from-primary to-secondary text-white shadow-2xl">
            <h3 className="text-4xl font-bold mb-4">Ready to Transform Learning?</h3>
            <p className="text-xl mb-8 text-white/90">Join thousands of educators and learners already using Eleveratek</p>
            <Link to="/register">
              <Button size="lg" variant="secondary" className="text-lg px-10 py-6 hover:scale-105 transition-transform shadow-lg">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Index;
