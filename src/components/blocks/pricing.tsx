import * as React from "react";

import { CheckIcon, SparklesIcon, XIcon } from "lucide-react";

import { cn } from "../../lib/utils";
import { Badge } from "../micro/badge";
import { Button } from "../micro/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../micro/card";
import { Switch, SwitchThumb } from "../micro/switch";

const PRICING_PLANS = [
  {
    name: "Starter",
    description: "Perfect for individuals and small projects.",
    monthlyPrice: "$15",
    yearlyPrice: "$12",
    features: [
      { name: "Up to 5 projects", included: true },
      { name: "Basic analytics", included: true },
      { name: "24-hour support response time", included: true },
      { name: "Custom domains", included: false },
      { name: "Advanced integrations", included: false },
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    description: "Ideal for growing teams and businesses.",
    monthlyPrice: "$49",
    yearlyPrice: "$39",
    features: [
      { name: "Unlimited projects", included: true },
      { name: "Advanced analytics", included: true },
      { name: "1-hour support response time", included: true },
      { name: "Custom domains", included: true },
      { name: "Advanced integrations", included: false },
    ],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large scale organizations with advanced needs.",
    monthlyPrice: "$99",
    yearlyPrice: "$89",
    features: [
      { name: "Unlimited everything", included: true },
      { name: "Custom reporting", included: true },
      { name: "24/7 dedicated phone support", included: true },
      { name: "Custom domains", included: true },
      { name: "Advanced integrations", included: true },
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function PricingBlock() {
  const [isYearly, setIsYearly] = React.useState(false);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-neutral-50 px-4 py-24 text-neutral-900 sm:px-6 lg:px-8 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
        <Badge
          variant="soft"
          color="primary"
          className="mb-6 rounded-full px-4 py-1.5 font-medium tracking-wide"
        >
          <SparklesIcon aria-hidden="true" className="mr-1.5 size-3.5" />
          Pricing Plans
        </Badge>

        <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="block text-neutral-900 dark:text-neutral-100">
            Simple, transparent
          </span>
          <span className="mt-1 block bg-linear-to-r from-primary-600 to-primary-400 bg-clip-text pb-2 text-transparent dark:from-primary-400 dark:to-primary-300">
            pricing for everyone.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-500 dark:text-neutral-400">
          Choose the perfect plan for your needs. Always know what you&apos;ll
          pay with no hidden fees.
        </p>

        <div className="mt-12 flex items-center justify-center gap-x-4 rounded-full border border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-neutral-900">
          <span
            className={cn("pl-4 text-sm font-semibold transition-colors", {
              "text-neutral-900 dark:text-neutral-100": !isYearly,
              "text-neutral-500 dark:text-neutral-400": isYearly,
            })}
          >
            Monthly
          </span>
          <Switch
            checked={isYearly}
            onCheckedChange={setIsYearly}
            aria-label="Toggle yearly billing"
          >
            <SwitchThumb />
          </Switch>
          <span
            className={cn(
              "flex items-center gap-2 pr-4 text-sm font-semibold transition-colors",
              {
                "text-neutral-900 dark:text-neutral-100": isYearly,
                "text-neutral-500 dark:text-neutral-400": !isYearly,
              },
            )}
          >
            Yearly
            <Badge variant="soft" color="success">
              Save 20%
            </Badge>
          </span>
        </div>

        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 items-center gap-8 lg:mx-0 lg:max-w-5xl lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "group relative flex flex-col justify-between transition-transform duration-300 ease-out hover:-translate-y-1",
                {
                  "z-10 ring-2 ring-primary-600 lg:scale-105 dark:ring-primary-400":
                    plan.popular,
                  "z-0 scale-100": !plan.popular,
                },
              )}
            >
              {plan.popular && (
                <div className="mx-auto mt-4 w-fit">
                  <Badge variant="solid" color="primary" className="uppercase">
                    <SparklesIcon aria-hidden="true" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader
                className={cn("pt-8 pb-6 text-left", {
                  "pt-4": plan.popular,
                })}
              >
                <CardTitle className="text-2xl font-bold">
                  {plan.name}
                </CardTitle>
                <CardDescription className="mt-3 min-h-10 text-sm leading-relaxed">
                  {plan.description}
                </CardDescription>

                <div className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
                    {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-sm leading-6 font-semibold text-neutral-500 dark:text-neutral-400">
                    /month
                  </span>
                </div>

                <div className="mt-2 h-5">
                  {isYearly && (
                    <p className="text-xs font-medium text-success-600 dark:text-success-400">
                      Billed annually
                    </p>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex-1 text-left">
                <div className="mb-6 h-px w-full bg-neutral-200 dark:bg-neutral-800" />
                <ul className="space-y-4 text-sm leading-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.name}
                      className="flex items-start gap-x-3"
                    >
                      {feature.included ? (
                        <div className="mt-0.5 rounded-full bg-primary-50 p-1 dark:bg-primary-950/60">
                          <CheckIcon
                            className="size-3.5 flex-none text-primary-600 dark:text-primary-400"
                            aria-hidden="true"
                          />
                        </div>
                      ) : (
                        <div className="mt-0.5 rounded-full bg-neutral-100 p-1 dark:bg-neutral-800">
                          <XIcon
                            className="size-3.5 flex-none text-neutral-400 dark:text-neutral-500"
                            aria-hidden="true"
                          />
                        </div>
                      )}
                      <span
                        className={cn("font-medium", {
                          "text-neutral-900 dark:text-neutral-100":
                            feature.included,
                          "text-neutral-400 line-through decoration-neutral-300 dark:text-neutral-500 dark:decoration-neutral-700":
                            !feature.included,
                        })}
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6 pb-8">
                <Button
                  type="button"
                  size="lg"
                  className="h-11 w-full font-semibold"
                  color={plan.popular ? "primary" : "secondary"}
                  variant={plan.popular ? "solid" : "outline"}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
