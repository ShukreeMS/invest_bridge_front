import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  TrendingUp, 
  Users, 
  Search, 
  FileText, 
  CheckCircle2, 
  BarChart3, 
  Shield, 
  Award,
  Sparkles,
  Target,
  Rocket,
  ArrowRight
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { insertEntrepreneurSignupSchema, insertInvestorSignupSchema, type BusinessOpportunity } from "@shared/schema";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@assets/generated_images/hero_image_business_collaboration.png";
import techImage from "@assets/generated_images/tech_startup_business_thumbnail.png";
import retailImage from "@assets/generated_images/retail_business_thumbnail.png";
import manufacturingImage from "@assets/generated_images/manufacturing_business_thumbnail.png";
import servicesImage from "@assets/generated_images/services_business_thumbnail.png";
import ecoImage from "@assets/generated_images/eco_business_thumbnail.png";
import foodImage from "@assets/generated_images/food_business_thumbnail.png";
import entrepreneurHead1 from "@assets/generated_images/entrepreneur_testimonial_headshot_1.png";
import investorHead1 from "@assets/generated_images/investor_testimonial_headshot_1.png";
import entrepreneurHead2 from "@assets/generated_images/entrepreneur_testimonial_headshot_2.png";
import investorHead2 from "@assets/generated_images/investor_testimonial_headshot_2.png";

export default function Home() {
  const { toast } = useToast();

  // Fetch business opportunities
  const { data: opportunities = [], isLoading: isLoadingOpportunities } = useQuery<BusinessOpportunity[]>({
    queryKey: ["/api/opportunities"],
  });

  // Entrepreneur form
  const entrepreneurForm = useForm({
    resolver: zodResolver(insertEntrepreneurSignupSchema),
    defaultValues: {
      businessName: "",
      industry: "",
      fundingTarget: "",
      email: "",
      password: "",
    },
  });

  const entrepreneurMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/signup/entrepreneur", data),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your entrepreneur account has been created. We'll be in touch soon.",
      });
      entrepreneurForm.reset();
    },
    onError: (error: any) => {
      const userMessage = error.message?.includes("Validation failed")
        ? "Please check all fields are filled correctly. Funding target must be at least £1,000."
        : "Unable to create your account. Please try again or contact support.";
      
      toast({
        title: "Registration Error",
        description: userMessage,
        variant: "destructive",
      });
    },
  });

  // Investor form
  const investorForm = useForm({
    resolver: zodResolver(insertInvestorSignupSchema),
    defaultValues: {
      name: "",
      email: "",
      investmentRange: "",
      password: "",
    },
  });

  const investorMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/signup/investor", data),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your investor account has been created. Welcome to FundBridge!",
      });
      investorForm.reset();
    },
    onError: (error: any) => {
      const userMessage = error.message?.includes("Validation failed")
        ? "Please ensure all fields are completed correctly with valid information."
        : "Unable to create your account. Please try again or contact support.";
      
      toast({
        title: "Registration Error",
        description: userMessage,
        variant: "destructive",
      });
    },
  });

  const scrollToSignup = (type: "entrepreneur" | "investor") => {
    const element = document.getElementById(type === "entrepreneur" ? "entrepreneur-signup" : "investor-signup");
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Entrepreneurs and investors collaborating"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
                Connect Ideas with Capital, Drive Real Returns
              </h1>
              <p className="font-body text-lg md:text-xl mb-8 text-white/90">
                FundBridge brings UK entrepreneurs and investors together on a platform focused on business opportunities that generate financial returns. Pitch your business or build your investment portfolio today.
              </p>
              
              {/* Dual CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
                  onClick={() => scrollToSignup("entrepreneur")}
                  data-testid="button-pitch-business"
                >
                  <Rocket className="mr-2 h-5 w-5" />
                  Pitch Your Business
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/20 backdrop-blur-md font-semibold px-8"
                  onClick={() => scrollToSignup("investor")}
                  data-testid="button-start-investing"
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Start Investing
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 items-center text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  <span>FCA Regulated</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Investor Protection</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  <span>UK Based</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Business Opportunities */}
      <section className="py-16 md:py-24 lg:py-32 bg-background" id="opportunities">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
              Featured Investment Opportunities
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover vetted UK businesses seeking funding. Every opportunity includes detailed financials and growth projections.
            </p>
          </div>

          {isLoadingOpportunities ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="aspect-video bg-muted animate-pulse rounded-t-xl" />
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="h-6 bg-muted animate-pulse rounded w-3/4" />
                      <div className="h-4 bg-muted animate-pulse rounded w-full" />
                      <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <div className="h-3 bg-muted animate-pulse rounded w-12" />
                        <div className="h-4 bg-muted animate-pulse rounded w-16" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted animate-pulse rounded w-12" />
                        <div className="h-4 bg-muted animate-pulse rounded w-10" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted animate-pulse rounded w-16" />
                        <div className="h-4 bg-muted animate-pulse rounded w-14" />
                      </div>
                    </div>
                    <div className="h-2 bg-muted animate-pulse rounded" />
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <div className="h-10 bg-muted animate-pulse rounded w-full" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {opportunities.slice(0, 6).map((opportunity) => (
                <Card
                  key={opportunity.id}
                  className="hover-elevate active-elevate-2 transition-all duration-300 overflow-hidden"
                  data-testid={`card-opportunity-${opportunity.id}`}
                >
                  <CardHeader className="p-0">
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={opportunity.imageUrl}
                        alt={opportunity.name}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground font-semibold">
                        {opportunity.category}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <h3 className="font-heading font-bold text-xl text-foreground mb-2" data-testid={`text-opportunity-name-${opportunity.id}`}>
                      {opportunity.name}
                    </h3>
                    <p className="font-body text-muted-foreground mb-4 line-clamp-2">
                      {opportunity.pitch}
                    </p>
                    
                    {/* Key Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                      <div>
                        <div className="text-muted-foreground text-xs mb-1">Target</div>
                        <div className="font-semibold text-foreground">£{opportunity.targetAmount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground text-xs mb-1">Raised</div>
                        <div className="font-semibold text-success">{opportunity.fundingPercentage}%</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground text-xs mb-1">Min. Investment</div>
                        <div className="font-semibold text-foreground">£{opportunity.minInvestment.toLocaleString()}</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <Progress value={opportunity.fundingPercentage} className="h-2 mb-4" />
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button variant="outline" className="w-full" data-testid={`button-view-details-${opportunity.id}`}>
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="font-semibold" data-testid="button-view-all-opportunities">
              View All Opportunities
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
              How FundBridge Works
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent processes for both investors and entrepreneurs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* For Investors */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-foreground">For Investors</h3>
              </div>
              
              <div className="space-y-8">
                {[
                  { icon: Search, title: "Browse Opportunities", desc: "Explore vetted UK businesses across various sectors and investment sizes" },
                  { icon: Target, title: "Invest Wisely", desc: "Choose businesses that align with your investment goals and risk appetite" },
                  { icon: BarChart3, title: "Track Progress", desc: "Monitor your portfolio performance with real-time updates and reports" },
                  { icon: TrendingUp, title: "Earn Returns", desc: "Receive dividends and capital growth as businesses succeed" },
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-4" data-testid={`step-investor-${idx}`}>
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <step.icon className="h-5 w-5 text-secondary" />
                        <h4 className="font-heading font-semibold text-lg text-foreground">{step.title}</h4>
                      </div>
                      <p className="font-body text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* For Entrepreneurs */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-foreground">For Entrepreneurs</h3>
              </div>
              
              <div className="space-y-8">
                {[
                  { icon: FileText, title: "Apply & Submit", desc: "Complete your business profile and submit your funding proposal" },
                  { icon: Sparkles, title: "Create Your Pitch", desc: "Work with our team to craft a compelling investment case" },
                  { icon: Users, title: "Get Funded", desc: "Launch your campaign and connect with interested investors" },
                  { icon: Rocket, title: "Grow Your Business", desc: "Use the capital to scale and achieve your business goals" },
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-4" data-testid={`step-entrepreneur-${idx}`}>
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <step.icon className="h-5 w-5 text-primary" />
                        <h4 className="font-heading font-semibold text-lg text-foreground">{step.title}</h4>
                      </div>
                      <p className="font-body text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
              Success Stories
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Real results from entrepreneurs and investors who've grown with FundBridge
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                image: entrepreneurHead1,
                quote: "FundBridge connected me with investors who truly believed in my vision. We raised £150K in just 6 weeks and are now expanding across the UK.",
                name: "Sarah Johnson",
                role: "Entrepreneur",
                company: "EcoStyle Boutique",
                metric: "Raised £150K",
              },
              {
                image: investorHead1,
                quote: "As a casual investor, I appreciate the transparency and detailed financials. My portfolio has delivered consistent 15% annual returns.",
                name: "David Chen",
                role: "Investor",
                company: "Portfolio: 12 businesses",
                metric: "200% ROI",
              },
              {
                image: entrepreneurHead2,
                quote: "The platform made it easy to pitch our tech startup. The investor community is engaged and asks the right questions. Highly recommended!",
                name: "Miguel Rodriguez",
                role: "Entrepreneur",
                company: "DataFlow Analytics",
                metric: "Raised £250K",
              },
              {
                image: investorHead2,
                quote: "After 30 years in finance, I've found FundBridge to be the most professional crowdfunding platform. The due diligence is thorough and impressive.",
                name: "Margaret Williams",
                role: "Investor",
                company: "Portfolio: 8 businesses",
                metric: "£500K invested",
              },
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6" data-testid={`card-testimonial-${idx}`}>
                <CardContent className="p-0">
                  <div className="flex gap-4 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="h-20 w-20 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-heading font-semibold text-lg text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                      <Badge variant="secondary" className="mt-2 bg-success/10 text-success hover:bg-success/20">
                        {testimonial.metric}
                      </Badge>
                    </div>
                  </div>
                  <p className="font-body text-foreground italic">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Statistics Bar */}
      <section className="py-16 md:py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, label: "Total Funded", value: "£12.5M", color: "text-primary" },
              { icon: Users, label: "Active Investors", value: "3,200+", color: "text-secondary" },
              { icon: CheckCircle2, label: "Success Rate", value: "87%", color: "text-success" },
              { icon: BarChart3, label: "Avg. Return", value: "18.5%", color: "text-accent" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center" data-testid={`stat-${idx}`}>
                <div className="flex justify-center mb-3">
                  <div className={`h-12 w-12 rounded-full bg-background flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-sm text-muted-foreground uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Sign-Up Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-background" id="signup">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
              Get Started Today
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of entrepreneurs and investors building the future of UK business
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Entrepreneur Form */}
            <Card className="p-6 md:p-8" id="entrepreneur-signup">
              <CardHeader className="p-0 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Rocket className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-foreground">Launch Your Business Idea</h3>
                </div>
                <p className="font-body text-muted-foreground">Create an entrepreneur account to pitch your business</p>
              </CardHeader>
              <CardContent className="p-0">
                <Form {...entrepreneurForm}>
                  <form onSubmit={entrepreneurForm.handleSubmit((data) => entrepreneurMutation.mutate(data))} className="space-y-4">
                    <FormField
                      control={entrepreneurForm.control}
                      name="businessName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your business name" {...field} data-testid="input-entrepreneur-business-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={entrepreneurForm.control}
                      name="industry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Industry</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Technology, Retail, Manufacturing" {...field} data-testid="input-entrepreneur-industry" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={entrepreneurForm.control}
                      name="fundingTarget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Funding Target (£)</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]*"
                              placeholder="50000"
                              value={field.value}
                              onChange={field.onChange}
                              onBlur={field.onBlur}
                              name={field.name}
                              ref={field.ref}
                              data-testid="input-entrepreneur-funding-target"
                            />
                          </FormControl>
                          <FormDescription>
                            Minimum £1,000. Enter the total amount you're looking to raise.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={entrepreneurForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="you@example.com" {...field} data-testid="input-entrepreneur-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={entrepreneurForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="Min. 8 characters" {...field} data-testid="input-entrepreneur-password" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={entrepreneurMutation.isPending}
                      data-testid="button-submit-entrepreneur"
                    >
                      {entrepreneurMutation.isPending ? "Creating Account..." : "Create Entrepreneur Account"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Investor Form */}
            <Card className="p-6 md:p-8" id="investor-signup">
              <CardHeader className="p-0 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-foreground">Start Building Your Portfolio</h3>
                </div>
                <p className="font-body text-muted-foreground">Create an investor account to discover opportunities</p>
              </CardHeader>
              <CardContent className="p-0">
                <Form {...investorForm}>
                  <form onSubmit={investorForm.handleSubmit((data) => investorMutation.mutate(data))} className="space-y-4">
                    <FormField
                      control={investorForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Smith" {...field} data-testid="input-investor-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={investorForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="you@example.com" {...field} data-testid="input-investor-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={investorForm.control}
                      name="investmentRange"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Investment Range Preference</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-investor-investment-range">
                                <SelectValue placeholder="Choose your typical investment amount" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="£500 - £5,000">£500 - £5,000 (Getting Started)</SelectItem>
                              <SelectItem value="£5,000 - £25,000">£5,000 - £25,000 (Active Investor)</SelectItem>
                              <SelectItem value="£25,000 - £100,000">£25,000 - £100,000 (Experienced)</SelectItem>
                              <SelectItem value="£100,000+">£100,000+ (High Net Worth)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={investorForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="Min. 8 characters" {...field} data-testid="input-investor-password" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      variant="secondary"
                      className="w-full"
                      disabled={investorMutation.isPending}
                      data-testid="button-submit-investor"
                    >
                      {investorMutation.isPending ? "Creating Account..." : "Create Investor Account"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Column 1 */}
            <div>
              <h4 className="font-heading font-bold text-2xl mb-4">FundBridge</h4>
              <p className="font-body text-primary-foreground/80 mb-4">
                Connecting UK entrepreneurs with investors for real financial returns.
              </p>
              <p className="text-sm text-primary-foreground/60">
                FCA Registration: FRN 123456
              </p>
            </div>

            {/* Column 2 */}
            <div>
              <h5 className="font-heading font-semibold text-lg mb-4">Quick Links</h5>
              <ul className="space-y-2 font-body text-primary-foreground/80">
                <li><a href="#opportunities" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#opportunities" className="hover:text-white transition-colors">Browse Opportunities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h5 className="font-heading font-semibold text-lg mb-4">Legal</h5>
              <ul className="space-y-2 font-body text-primary-foreground/80">
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Risk Warning</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <Separator className="bg-primary-foreground/20 mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>&copy; 2025 FundBridge. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
