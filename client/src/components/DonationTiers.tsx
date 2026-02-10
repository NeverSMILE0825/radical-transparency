import { useCreateCheckout, usePortal } from "@/hooks/use-subscriptions";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ShieldCheck, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const TIERS = [
  {
    id: "price_monthly",
    plan: "monthly",
    name: "Community Supporter",
    price: 10,
    interval: "month",
    features: ["Access to donor updates", "Name on digital wall", "Monthly newsletter"],
    color: "bg-white",
    btnVariant: "outline" as const,
  },
  {
    id: "price_quarterly",
    plan: "quarterly",
    name: "Field Builder",
    price: 25,
    interval: "quarter",
    features: ["All Supporter benefits", "Early access to events", "Vote on minor design choices", "Exclusive sticker pack"],
    popular: true,
    color: "bg-primary/5 border-primary/20",
    btnVariant: "default" as const,
  },
  {
    id: "price_annual",
    plan: "annual",
    name: "Legacy Champion",
    price: 100,
    interval: "year",
    features: ["All Builder benefits", "Name on physical plaque", "VIP opening ceremony invite", "Private tour with architect"],
    color: "bg-white",
    btnVariant: "outline" as const,
  }
];

export function DonationTiers() {
  const { user } = useAuth();
  const { mutate: createCheckout, isPending: isCheckoutPending } = useCreateCheckout();
  const { mutate: openPortal, isPending: isPortalPending } = usePortal();
  const { toast } = useToast();

  const handleSubscribe = (priceId: string, planName: 'monthly' | 'quarterly' | 'annual') => {
    if (!user) {
      window.location.href = "/api/login";
      return;
    }

    createCheckout(
      { priceId, planName },
      {
        onSuccess: (data) => {
          window.location.href = data.url;
        },
        onError: (err) => {
          toast({
            title: "Error",
            description: err.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  const handlePortal = () => {
    openPortal(undefined, {
      onSuccess: (data) => window.location.href = data.url,
      onError: (err) => toast({ title: "Error", description: err.message, variant: "destructive" }),
    });
  };

  return (
    <section id="donate" className="py-24 bg-background relative">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Become a Supporter</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Choose a recurring donation plan to help maintain the field for years to come. 
            Cancel or change your plan anytime.
          </p>
          
          {user && (
            <div className="mt-8">
              <Button 
                variant="link" 
                onClick={() => handlePortal()}
                disabled={isPortalPending}
                className="text-primary"
              >
                {isPortalPending ? "Loading..." : "Manage existing subscription"}
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {TIERS.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className={`relative h-full flex flex-col ${tier.color} transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30`}>
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg shadow-blue-500/30 flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-current" />
                    Most Popular
                  </div>
                )}
                
                <CardHeader className="pt-8 pb-4">
                  <CardTitle className="text-xl font-bold">{tier.name}</CardTitle>
                  <CardDescription className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-display font-bold text-foreground">${tier.price}</span>
                    <span className="text-muted-foreground">/{tier.interval}</span>
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className="pt-6">
                  <Button 
                    className="w-full h-12 text-base rounded-xl font-semibold shadow-lg shadow-transparent hover:shadow-primary/20"
                    variant={tier.btnVariant}
                    size="lg"
                    onClick={() => handleSubscribe(tier.id, tier.plan as any)}
                    disabled={isCheckoutPending}
                  >
                    {isCheckoutPending ? "Processing..." : `Choose ${tier.name}`}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-muted-foreground bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
            <ShieldCheck className="w-5 h-5 text-gray-400" />
            <span className="text-sm">Secure payments powered by Stripe. 100% tax deductible.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
