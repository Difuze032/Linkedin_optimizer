
import { useEffect } from 'react';
import { Linkedin, TrendingUp, LineChart, Award, Users, Star, Check, Mail, Phone, MapPin, Twitter, Facebook, Instagram, BarChart3, Target, Zap, Brain, Eye, MessageSquare, Share2, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-28 pb-20 px-6 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 bg-gradient-to-br from-elevate-50/50 via-background to-elevate-100/30 animate-pulse"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-elevate-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-elevate-300/10 rounded-full blur-3xl animate-float-delayed"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-2 mb-6 text-sm font-medium rounded-full bg-gradient-to-r from-elevate-100 to-elevate-50 text-elevate-700 shadow-lg">
              🚀 AI-Powered LinkedIn Optimization
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-elevate-700 via-elevate-500 to-elevate-600 bg-clip-text text-transparent tracking-tight leading-tight">
              Elevate Your
              <br />
              <span className="bg-gradient-to-r from-elevate-600 to-elevate-800 bg-clip-text text-transparent">LinkedIn Presence</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              Transform your LinkedIn profile with AI-powered insights, personalized recommendations, and real-time analytics to maximize your professional impact.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              <Link to="/login">
                <Button className="px-8 py-4 bg-gradient-to-r from-elevate-500 to-elevate-600 hover:from-elevate-600 hover:to-elevate-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center text-lg">
                  <Linkedin className="mr-3 h-6 w-6" />
                  Start Free Analysis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button
                  variant="outline"
                  className="px-8 py-4 border-2 border-elevate-500 text-elevate-600 hover:bg-elevate-50 font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
              What LinkElevate Provides
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive LinkedIn optimization tools powered by AI to transform your professional presence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Profile Analysis */}
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-elevate-50/30 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-elevate-500 to-elevate-600 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-elevate-700">AI Profile Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center leading-relaxed">
                  Advanced AI algorithms analyze your LinkedIn profile against industry best practices and provide detailed insights.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Comprehensive profile scoring</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Section-by-section breakdown</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Industry-specific benchmarks</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Smart Recommendations */}
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-elevate-50/30 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-elevate-500 to-elevate-600 group-hover:scale-110 transition-transform duration-300">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-elevate-700">Smart Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center leading-relaxed">
                  Get personalized, actionable recommendations to optimize every aspect of your LinkedIn profile.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Tailored improvement suggestions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Priority-based optimization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Real-time updates</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Content Analytics */}
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-elevate-50/30 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-elevate-500 to-elevate-600 group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-elevate-700">Content Analytics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center leading-relaxed">
                  Track your post performance and get insights to maximize engagement and reach.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Post performance tracking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Engagement optimization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Content strategy insights</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Profile Visibility */}
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-elevate-50/30 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-elevate-500 to-elevate-600 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-elevate-700">Profile Visibility</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center leading-relaxed">
                  Increase your profile visibility and reach the right audience with optimization techniques.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">SEO optimization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Keyword recommendations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Visibility tracking</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Network Growth */}
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-elevate-50/30 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-elevate-500 to-elevate-600 group-hover:scale-110 transition-transform duration-300">
                  <Share2 className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-elevate-700">Network Growth</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center leading-relaxed">
                  Strategies and tools to expand your professional network and build meaningful connections.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Connection strategies</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Engagement tips</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Network analysis</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-elevate-50/30 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-gradient-to-br from-elevate-500 to-elevate-600 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-elevate-700">Performance Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center leading-relaxed">
                  Detailed analytics and reporting to track your LinkedIn performance and growth over time.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Performance dashboards</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Growth tracking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-elevate-500" />
                    <span className="text-sm">Detailed reports</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-elevate-50 to-elevate-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
            Ready to Transform Your LinkedIn?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Join thousands of professionals who have already elevated their LinkedIn presence and achieved remarkable results.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/login">
              <Button className="px-10 py-4 bg-gradient-to-r from-elevate-500 to-elevate-600 hover:from-elevate-600 hover:to-elevate-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center text-lg">
                <Zap className="mr-3 h-6 w-6" />
                Start Your Free Analysis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button
                variant="outline"
                className="px-10 py-4 border-2 border-elevate-500 text-elevate-600 hover:bg-elevate-50 font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
              >
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-16 px-6 bg-muted/50 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Linkedin className="w-6 h-6 text-elevate-500" />
                <span className="text-xl font-bold">LinkElevate</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Optimize your LinkedIn profile and elevate your professional presence with AI-powered insights and recommendations.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-elevate-500 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-elevate-500 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-elevate-500 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-elevate-500 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Features</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#analyzer" className="hover:text-elevate-500 transition-colors">Profile Analysis</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Content Optimization</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Post Analytics</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Recommendations</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Performance Tracking</a></li>
              </ul>
            </div>
            
            {/* Support */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Contact Support</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-elevate-500 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contact</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>support@linkelevate.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 LinkElevate. All rights reserved. Made with ❤️ for professionals worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
