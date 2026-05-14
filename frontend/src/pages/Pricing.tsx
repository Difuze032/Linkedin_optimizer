import { useEffect } from 'react';
import { Linkedin, Check, X, Zap, Users, Crown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const Pricing = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      feature: "Basic profile analysis",
      free: true,
      pro: true,
      enterprise: true
    },
    {
      feature: "Optimization suggestions",
      free: "3 suggestions",
      pro: "Unlimited",
      enterprise: "Unlimited"
    },
    {
      feature: "Profile score tracking",
      free: true,
      pro: true,
      enterprise: true
    },
    {
      feature: "Monthly reports",
      free: true,
      pro: false,
      enterprise: false
    },
    {
      feature: "Weekly detailed reports",
      free: false,
      pro: true,
      enterprise: true
    },
    {
      feature: "Daily insights",
      free: false,
      pro: false,
      enterprise: true
    },
    {
      feature: "Post analytics",
      free: false,
      pro: true,
      enterprise: true
    },
    {
      feature: "Content optimization",
      free: false,
      pro: true,
      enterprise: true
    },
    {
      feature: "Industry benchmarking",
      free: false,
      pro: false,
      enterprise: true
    },
    {
      feature: "Team collaboration",
      free: false,
      pro: false,
      enterprise: true
    },
    {
      feature: "Custom branding",
      free: false,
      pro: false,
      enterprise: true
    },
    {
      feature: "API access",
      free: false,
      pro: false,
      enterprise: true
    },
    {
      feature: "Priority support",
      free: false,
      pro: true,
      enterprise: true
    },
    {
      feature: "Dedicated account manager",
      free: false,
      pro: false,
      enterprise: true
    }
  ];

  const renderFeatureValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="h-5 w-5 text-green-500" />
      ) : (
        <X className="h-5 w-5 text-muted-foreground" />
      );
    }
    return <span className="text-sm font-medium">{value}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-28 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium rounded-full bg-elevate-50 text-elevate-700">
              Pricing Plans
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent tracking-tight">
              Choose Your Plan
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Start for free and upgrade as you grow. All plans include our core optimization features with no setup fees or hidden costs.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 relative">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gray-100">
                  <Zap className="h-8 w-8 text-gray-600" />
                </div>
                <CardTitle className="text-2xl font-bold">Free</CardTitle>
                <CardDescription className="text-4xl font-bold text-foreground mt-2">
                  $0<span className="text-sm text-muted-foreground font-normal">/month</span>
                </CardDescription>
                <p className="text-sm text-muted-foreground mt-2">Perfect for getting started</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Basic profile analysis</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">3 optimization suggestions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Profile score tracking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Monthly reports</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Email support</span>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Get Started Free
                </Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 relative border-elevate-500 scale-105">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-elevate-500 text-white">
                Most Popular
              </Badge>
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-elevate-50">
                  <Users className="h-8 w-8 text-elevate-500" />
                </div>
                <CardTitle className="text-2xl font-bold">Pro</CardTitle>
                <CardDescription className="text-4xl font-bold text-foreground mt-2">
                  $19<span className="text-sm text-muted-foreground font-normal">/month</span>
                </CardDescription>
                <p className="text-sm text-muted-foreground mt-2">For serious professionals</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Everything in Free</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Unlimited optimization suggestions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Weekly detailed reports</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Post analytics & insights</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Content optimization</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Priority support</span>
                  </div>
                </div>
                <Button className="w-full bg-elevate-500 hover:bg-elevate-600">
                  Upgrade to Pro
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 relative">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-yellow-50">
                  <Crown className="h-8 w-8 text-yellow-600" />
                </div>
                <CardTitle className="text-2xl font-bold">Enterprise</CardTitle>
                <CardDescription className="text-4xl font-bold text-foreground mt-2">
                  $49<span className="text-sm text-muted-foreground font-normal">/month</span>
                </CardDescription>
                <p className="text-sm text-muted-foreground mt-2">For teams and organizations</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Everything in Pro</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Daily insights & alerts</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Team collaboration tools</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Custom branding</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">API access</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Dedicated account manager</span>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
              Feature Comparison
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Compare all features across our plans to find the perfect fit for your needs
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-6 font-medium text-muted-foreground">Features</th>
                  <th className="text-center py-4 px-6 font-medium">Free</th>
                  <th className="text-center py-4 px-6 font-medium">Pro</th>
                  <th className="text-center py-4 px-6 font-medium">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-6 font-medium">{feature.feature}</td>
                    <td className="text-center py-4 px-6">
                      {renderFeatureValue(feature.free)}
                    </td>
                    <td className="text-center py-4 px-6">
                      {renderFeatureValue(feature.pro)}
                    </td>
                    <td className="text-center py-4 px-6">
                      {renderFeatureValue(feature.enterprise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Got questions? We've got answers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">Can I change plans anytime?</h3>
              <p className="text-muted-foreground text-sm">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately and you'll be charged prorated.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Is there a free trial?</h3>
              <p className="text-muted-foreground text-sm">
                Our Free plan gives you full access to basic features forever. You can upgrade to Pro or Enterprise when you're ready.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-muted-foreground text-sm">
                We accept all major credit cards, PayPal, and bank transfers for Enterprise customers.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Do you offer refunds?</h3>
              <p className="text-muted-foreground text-sm">
                Yes, we offer a 30-day money-back guarantee for all paid plans. No questions asked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-elevate-700 to-elevate-500 bg-clip-text text-transparent">
            Ready to Elevate Your LinkedIn?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of professionals who are already using LinkElevate to boost their LinkedIn presence.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="px-8 py-3 bg-elevate-500 hover:bg-elevate-600 text-white font-medium rounded-lg">
              Start Free Trial
            </Button>
            <Button variant="outline" className="px-8 py-3">
              Contact Sales
            </Button>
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

export default Pricing;
