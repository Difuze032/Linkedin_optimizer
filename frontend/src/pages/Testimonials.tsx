import { useEffect } from 'react';
import { Linkedin, Star, Quote } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Testimonials = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director at TechCorp",
      content: "LinkElevate helped me optimize my profile and within 2 weeks, I received 5 job offers from Fortune 500 companies. The AI recommendations were spot on!",
      rating: 5,
      image: "SJ"
    },
    {
      name: "Michael Chen",
      role: "Software Engineer at StartupXYZ",
      content: "The profile analysis was incredibly detailed. I increased my profile views by 400% and connected with industry leaders I never thought I could reach.",
      rating: 5,
      image: "MC"
    },
    {
      name: "Emily Rodriguez",
      role: "HR Manager at GlobalTech",
      content: "As an HR professional, I use LinkElevate to help our employees optimize their profiles. The results have been consistently impressive across all departments.",
      rating: 5,
      image: "ER"
    },
    {
      name: "David Wilson",
      role: "Product Manager at InnovateInc",
      content: "I was skeptical at first, but LinkElevate's recommendations transformed my LinkedIn presence. I'm now getting headhunters reaching out weekly.",
      rating: 5,
      image: "DW"
    },
    {
      name: "Lisa Thompson",
      role: "Sales Director at SalesForce Pro",
      content: "The post analytics feature is game-changing! I can now see which content resonates with my audience and optimize my engagement strategy.",
      rating: 5,
      image: "LT"
    },
    {
      name: "James Anderson",
      role: "CEO at StartupTech",
      content: "LinkElevate helped me build a professional brand that attracts top talent. Our hiring process has become much more efficient since implementing their suggestions.",
      rating: 5,
      image: "JA"
    },
    {
      name: "Maria Garcia",
      role: "Consultant at Strategy Plus",
      content: "The AI-powered insights are incredibly accurate. I've seen a 250% increase in client inquiries since optimizing my profile with LinkElevate.",
      rating: 5,
      image: "MG"
    },
    {
      name: "Robert Brown",
      role: "Data Scientist at AI Solutions",
      content: "As someone who works with AI daily, I'm impressed by the sophistication of LinkElevate's algorithms. They understand LinkedIn's ecosystem perfectly.",
      rating: 5,
      image: "RB"
    },
    {
      name: "Jessica Lee",
      role: "UX Designer at Design Studio",
      content: "The interface is intuitive and the recommendations are actionable. I've recommended LinkElevate to my entire design team.",
      rating: 5,
      image: "JL"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-28 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium rounded-full bg-elevate-50 text-elevate-700">
              Success Stories
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent tracking-tight">
              What Our Users Say
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it. See how LinkElevate has transformed the careers of thousands of professionals worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-elevate-500 mb-2">50,000+</div>
              <div className="text-sm text-muted-foreground">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-elevate-500 mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-elevate-500 mb-2">3x</div>
              <div className="text-sm text-muted-foreground">Avg. Profile Views</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-elevate-500 mb-2">4.9/5</div>
              <div className="text-sm text-muted-foreground">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
              Real Stories, Real Results
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From recent graduates to C-suite executives, see how LinkElevate is helping professionals achieve their career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-elevate-500 to-elevate-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{testimonial.image}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription className="text-sm">{testimonial.role}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-elevate-100 fill-current" />
                    <p className="text-sm text-muted-foreground italic pl-6">
                      "{testimonial.content}"
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
            Ready to Join Them?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start your journey to LinkedIn success today. Join thousands of professionals who have already transformed their careers with LinkElevate.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/login"
              className="px-8 py-3 bg-elevate-500 hover:bg-elevate-600 text-white font-medium rounded-lg transition-all shadow-lg hover:shadow-xl"
            >
              Get Started Free
            </a>
            <a
              href="/pricing"
              className="px-8 py-3 border border-elevate-500 text-elevate-500 hover:bg-elevate-50 font-medium rounded-lg transition-all"
            >
              View Pricing
            </a>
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

export default Testimonials;
