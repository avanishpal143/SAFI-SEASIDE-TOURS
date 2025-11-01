import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Plane, Shield, Clock, DollarSign } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import suvInterior from "@/assets/suv-interior.jpg";

const AirportTransfers = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-6xl text-center">
          <Plane className="w-16 h-16 mx-auto mb-6 text-secondary" />
          <h1 className="mb-6">Airport Transfer Services</h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Reliable, comfortable, and professional airport transportation to and from
            Halifax Stanfield International Airport
          </p>
        </div>
      </section>

      {/* Service Overview Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-primary">Travel in Comfort and Style</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Start or end your Nova Scotia journey with peace of mind. Our professional
                airport transfer service offers comfortable, reliable transportation in
                clean, well-maintained SUVs.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Whether you're arriving for business, pleasure, or connecting to one of our
                signature tours, we ensure a smooth, stress-free journey to your destination.
              </p>
              <Link to="/contact">
                <Button variant="accent" size="lg">
                  Request a Quote
                </Button>
              </Link>
            </div>
            <div className="animate-fade-in">
              <img
                src={suvInterior}
                alt="Comfortable SUV interior"
                className="rounded-lg shadow-hover w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center mb-12 text-primary">Why Choose Our Transfer Service?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Professional Drivers</h3>
                <p className="text-sm text-muted-foreground">
                  Experienced, licensed, and fully insured drivers who prioritize your safety
                  and comfort.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <Clock className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Punctual Service</h3>
                <p className="text-sm text-muted-foreground">
                  Flight tracking and timely pickups ensure you never miss a flight or wait
                  unnecessarily.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <Plane className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Meet & Greet</h3>
                <p className="text-sm text-muted-foreground">
                  Personalized meet and greet service at arrivals with assistance for your
                  luggage.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <DollarSign className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Transparent Pricing</h3>
                <p className="text-sm text-muted-foreground">
                  No hidden fees or surge pricing. Get a clear quote upfront for your
                  journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Details Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-center mb-12 text-primary">Service Details</h2>
          <div className="space-y-8">
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h3 className="mb-4 text-xl text-primary">Private SUV Transfer</h3>
                <p className="text-muted-foreground mb-4">
                  Our comfortable, spacious SUVs accommodate up to 6 passengers with ample
                  luggage space. Perfect for families, small groups, or business travelers.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">
                      Clean, well-maintained vehicles
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">
                      Climate-controlled comfort
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">
                      Complimentary bottled water
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">
                      Door-to-door service
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-8">
                <h3 className="mb-4 text-xl text-primary">Service Areas</h3>
                <p className="text-muted-foreground mb-4">
                  We provide transfers to and from Halifax Stanfield International Airport
                  (YHZ) to destinations throughout the Halifax Regional Municipality and
                  beyond, including:
                </p>
                <ul className="grid md:grid-cols-2 gap-2">
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Downtown Halifax</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Dartmouth</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Bedford</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Peggy's Cove area</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Chester</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Other destinations (inquire)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-8">
                <h3 className="mb-4 text-xl text-primary">Booking Information</h3>
                <p className="text-muted-foreground mb-4">
                  For rates and to book your airport transfer, please contact us with your
                  travel details:
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">
                      Flight number and arrival/departure time
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">
                      Pickup and drop-off locations
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Number of passengers</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-secondary">•</span>
                    <span className="text-muted-foreground">Luggage requirements</span>
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground italic">
                  We recommend booking at least 24 hours in advance to ensure availability,
                  especially during peak travel seasons.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6">Ready to Book Your Transfer?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Contact us today for a personalized quote and ensure a smooth start to your Nova
            Scotia adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="accent" size="lg">
                Get a Quote
              </Button>
            </Link>
            <a href="tel:19024027263">
              <Button variant="outline" size="lg">
                Call: 1 (902) 402-7263
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AirportTransfers;
