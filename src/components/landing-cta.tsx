import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export function LandingCTA() {
  return (
    <section className="py-24 bg-white-900 text-zinc">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-semibold mb-6">
            Start growing with Novagates
          </h2>
          <p className="text-xl text-gray-500 mb-12">
            Join over 4,000+ startups already growing with Novagates.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="text-gray border-0 hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold bg-transparent"
              >
                Contact Us
              </Button>
            </Link>
            <Button
              size="lg"
              className="bg-red-800 hover:bg-red-950 text-white px-8 py-4 text-lg font-semibold"
            >
              View Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
