import { useEffect } from 'react';
import { Linkedin, Users, TrendingUp, Award, Target, Shield, Heart } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-28 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium rounded-full bg-elevate-50 text-elevate-700">
              About LinkElevate
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent tracking-tight">
              Empowering Professional Success
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              At LinkElevate, we believe every professional deserves to shine. Our AI-powered platform transforms LinkedIn profiles into powerful career catalysts, helping you connect, engage, and succeed in the digital professional world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-none shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-elevate-50">
                  <Target className="h-8 w-8 text-elevate-500" />
                </div>
                <CardTitle className="text-2xl font-bold">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  To democratize professional success by providing cutting-edge tools that help every professional optimize their LinkedIn presence and achieve their career goals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-elevate-50">
                  <Shield className="h-8 w-8 text-elevate-500" />
                </div>
                <CardTitle className="text-2xl font-bold">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  To create a world where professional opportunities are accessible to everyone, where your skills and potential are recognized and valued.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Founded by a team of LinkedIn experts, data scientists, and career coaches
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-muted-foreground">
                LinkElevate was born from a simple observation: while LinkedIn is one of the most powerful professional networking platforms, most professionals struggle to optimize their profiles effectively. Traditional career advice often falls short in the digital age.
              </p>
              <p className="text-muted-foreground">
                Our founders, having helped thousands of professionals improve their LinkedIn presence, recognized the need for a scalable, AI-powered solution. We combined years of LinkedIn expertise with cutting-edge technology to create a platform that provides personalized, actionable insights.
              </p>
              <p className="text-muted-foreground">
                Today, LinkElevate serves over 50,000 professionals worldwide, from recent graduates to C-suite executives, helping them unlock new opportunities and accelerate their career growth.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-elevate-500 mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Users Helped</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-elevate-500 mb-2">3x</div>
                <div className="text-sm text-muted-foreground">Avg. Profile Views Increase</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-elevate-500 mb-2">95%</div>
                <div className="text-sm text-muted-foreground">User Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-elevate-500 mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-elevate-50">
                  <Users className="h-6 w-6 text-elevate-500" />
                </div>
                <CardTitle className="text-xl">People First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  We put our users at the center of everything we do. Their success is our success, and we're committed to providing exceptional value and support.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-elevate-50">
                  <TrendingUp className="h-6 w-6 text-elevate-500" />
                </div>
                <CardTitle className="text-xl">Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  We continuously push the boundaries of what's possible with AI and data science to deliver cutting-edge solutions that evolve with the professional landscape.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-elevate-50">
                  <Heart className="h-6 w-6 text-elevate-500" />
                </div>
                <CardTitle className="text-xl">Authenticity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  We believe in genuine professional relationships and authentic personal branding. Our tools help you present your true professional self in the best possible light.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-elevate-500 to-elevate-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">JS</span>
                </div>
                <CardTitle className="text-xl">John Smith</CardTitle>
                <CardDescription>CEO & Co-Founder</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Former LinkedIn executive with 10+ years of experience in professional networking and career development.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-elevate-500 to-elevate-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">AD</span>
                </div>
                <CardTitle className="text-xl">Alice Davis</CardTitle>
                <CardDescription>CTO & Co-Founder</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  AI researcher and data scientist specializing in natural language processing and machine learning applications.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-elevate-500 to-elevate-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">MJ</span>
                </div>
                <CardTitle className="text-xl">Michael Johnson</CardTitle>
                <CardDescription>Head of Product</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Product strategist with deep expertise in user experience design and professional development platforms.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-muted/50 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <Linkedin className="w-5 h-5 text-elevate-500" />
            <span className="ml-2 text-lg font-medium">LinkElevate</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 LinkElevate. All rights reserved. Made with ❤️ for professionals worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;
