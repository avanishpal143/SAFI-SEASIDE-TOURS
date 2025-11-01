import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Users, Gift } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-peggys-cove.jpg";
import guideImage from "@/assets/guide-welcome.jpg";
import lobsterRollImage from "@/assets/lobster-roll.jpg";
import lunenburgImage from "@/assets/lunenburg-waterfront.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 gradient-hero" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-primary-foreground mb-6">
            Guiding Unforgettable Journeys
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Experience the beauty, history, and charm of Nova Scotia with your trusted
            local, private tour guide.
          </p>
          <Link to="/tours">
            <Button variant="accent" size="lg" className="text-lg">
              Explore Our Tours
            </Button>
          </Link>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <img
                src={guideImage}
                alt="Asif Safi - Your trusted tour guide"
                className="rounded-lg shadow-hover w-full h-auto"
              />
            </div>
            <div>
              <h2 className="mb-6 text-primary">Welcome to Your Nova Scotia Adventure</h2>
              <p className="text-lg text-muted-foreground mb-6">
                With over 15 years of global experience and deep local expertise, Asif Safi
                brings genuine hospitality to every tour. Offering multilingual service and
                personalized attention, we ensure your journey through Nova Scotia is truly
                unforgettable.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Users className="w-6 h-6 text-secondary mt-1" />
                  <p className="text-muted-foreground">
                    Private and small group tours tailored to your interests
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 text-secondary mt-1" />
                  <p className="text-muted-foreground">
                    Door-to-door service in comfortable vehicles
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-secondary mt-1" />
                  <p className="text-muted-foreground">
                    Flexible itineraries designed around your schedule
                  </p>
                </div>
              </div>
              <Link to="/about" className="inline-block mt-8">
                <Button variant="secondary" size="lg">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Top Tours Section */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center mb-4 text-primary">Our Signature Tours</h2>
          <p className="text-center text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Discover the most iconic destinations in Nova Scotia with our expertly crafted
            private tours
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Peggy's Cove Tour */}
            <Card className="shadow-card hover:shadow-hover transition-smooth gradient-card">
              <CardContent className="p-0">
                <div className="h-64 bg-cover bg-center rounded-t-lg" style={{ backgroundImage: `url(${heroImage})` }} />
                <div className="p-6">
                  <h3 className="mb-3 text-primary">Peggy's Cove Tour</h3>
                  <p className="text-muted-foreground mb-4">
                    Explore Canada's most photographed lighthouse and the stunning coastal
                    village of Peggy's Cove.
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-secondary">$160</span>
                    <span className="text-sm text-muted-foreground">4-5 hours</span>
                  </div>
                  <Link to="/tours">
                    <Button variant="accent" className="w-full">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Lunenburg Tour */}
            <Card className="shadow-card hover:shadow-hover transition-smooth gradient-card">
              <CardContent className="p-0">
                <div className="h-64 bg-cover bg-center rounded-t-lg" style={{ backgroundImage: `url(${lunenburgImage})` }} />
                <div className="p-6">
                  <h3 className="mb-3 text-primary">Lunenburg Tour</h3>
                  <p className="text-muted-foreground mb-4">
                    Visit the UNESCO World Heritage Site with colorful architecture and
                    maritime history.
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-secondary">$175</span>
                    <span className="text-sm text-muted-foreground">6-7 hours</span>
                  </div>
                  <Link to="/tours">
                    <Button variant="accent" className="w-full">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Combo Tour */}
            <Card className="shadow-card hover:shadow-hover transition-smooth gradient-card border-2 border-accent">
              <CardContent className="p-0">
                <div className="bg-accent text-accent-foreground text-center py-2 text-sm font-semibold">
                  BEST VALUE
                </div>
                <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }} />
                <div className="p-6">
                  <h3 className="mb-3 text-primary">Peggy's Cove + Lunenburg</h3>
                  <p className="text-muted-foreground mb-4">
                    Experience both iconic destinations in one unforgettable day trip.
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-secondary">$200</span>
                    <span className="text-sm text-muted-foreground">8-9 hours</span>
                  </div>
                  <Link to="/tours">
                    <Button variant="accent" className="w-full">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center mb-12 text-primary">Why Choose Safi Seaside Tours?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-primary text-primary-foreground shadow-hover">
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-4">Genuine Hospitality & Local Insight</h3>
                <p className="text-primary-foreground/80">
                  Experience authentic Nova Scotian warmth with a guide who knows the hidden
                  gems and local stories.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground shadow-hover">
              <CardContent className="p-8 text-center">
                <MapPin className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-4">Comfortable, Door-to-Door Service</h3>
                <p className="text-primary-foreground/80">
                  Relax in our comfortable vehicles with convenient pickup and drop-off at
                  your location.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-accent text-accent-foreground shadow-hover">
              <CardContent className="p-8 text-center">
                <Gift className="w-12 h-12 mx-auto mb-4" />
                <h3 className="mb-4">Complimentary Nova Scotia Lobster Rolls!</h3>
                <p>
                  Taste the local flavors with our signature treat included in every tour.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Lobster Roll Feature */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <img
            src={lobsterRollImage}
            alt="Complimentary Nova Scotia Lobster Roll"
            className="w-full max-w-md mx-auto rounded-lg shadow-hover mb-8"
          />
          <h2 className="mb-4 text-primary">A Taste of Nova Scotia</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every tour includes our complimentary Nova Scotia Lobster Rolls – a delicious
            taste of the region's famous seafood, prepared fresh for your enjoyment.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6">Ready to Explore Nova Scotia?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Book your private tour today and create memories that will last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tours">
              <Button variant="accent" size="lg">
                View All Tours
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
