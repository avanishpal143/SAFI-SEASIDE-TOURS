import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Globe, Heart, Award, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import guideImage from "@/assets/guide-welcome.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="mb-6">About Safi Seaside Tours</h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Your trusted guide to discovering Nova Scotia's coastal treasures
          </p>
        </div>
      </section>

      {/* Meet Your Guide Section */}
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
              <h2 className="mb-6 text-primary">Meet Asif Safi</h2>
              <p className="text-lg text-muted-foreground mb-6">
                With over 15 years of experience guiding travelers across the globe, Asif
                Safi brings a unique blend of international expertise and deep local
                knowledge to every Nova Scotia tour.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Born with a passion for sharing stories and connecting people with places,
                Asif has made it his mission to showcase the authentic beauty and rich
                heritage of Nova Scotia's coastline. His multilingual abilities and genuine
                hospitality ensure that every guest feels welcomed and well-cared for
                throughout their journey.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                When you tour with Asif, you're not just seeing the sights – you're gaining
                a friend who's eager to share the hidden gems, local flavors, and captivating
                tales that make Nova Scotia truly special.
              </p>
              <Link to="/contact">
                <Button variant="secondary" size="lg">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 bg-secondary/10">
        <div className="container mx-auto max-w-4xl">
          <blockquote className="border-l-4 border-secondary pl-6 py-4">
            <p className="text-2xl italic text-primary mb-4">
              "Our mission is to create unforgettable experiences by combining genuine
              hospitality with expert local knowledge, ensuring every guest discovers the
              true spirit of Nova Scotia."
            </p>
            <footer className="text-lg text-muted-foreground">— Asif Safi, Founder</footer>
          </blockquote>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center mb-12 text-primary">What We Stand For</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <Globe className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Authenticity</h3>
                <p className="text-sm text-muted-foreground">
                  We share genuine stories and real local experiences, not scripted tours.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <Heart className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Hospitality</h3>
                <p className="text-sm text-muted-foreground">
                  Treating every guest like family is at the heart of what we do.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  We strive for the highest standards in service and experience.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-hover transition-smooth">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <h3 className="mb-3 text-lg">Personal Touch</h3>
                <p className="text-sm text-muted-foreground">
                  Small groups and private tours ensure personalized attention.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-center mb-12 text-primary">Why Tour with Us?</h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-white font-bold">
                1
              </div>
              <div>
                <h3 className="mb-2 text-lg">Over 15 Years of Global Experience</h3>
                <p className="text-muted-foreground">
                  Asif has guided tours around the world, bringing international standards
                  and perspectives to his Nova Scotia tours.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-white font-bold">
                2
              </div>
              <div>
                <h3 className="mb-2 text-lg">Deep Local Knowledge</h3>
                <p className="text-muted-foreground">
                  Discover hidden gems and local insights that only a true Nova Scotian can
                  share.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-white font-bold">
                3
              </div>
              <div>
                <h3 className="mb-2 text-lg">Multilingual Service</h3>
                <p className="text-muted-foreground">
                  Communication in multiple languages ensures comfort for international
                  visitors.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-white font-bold">
                4
              </div>
              <div>
                <h3 className="mb-2 text-lg">Comfortable Transportation</h3>
                <p className="text-muted-foreground">
                  Travel in clean, comfortable vehicles with convenient door-to-door service.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0 text-white font-bold">
                5
              </div>
              <div>
                <h3 className="mb-2 text-lg">Complimentary Nova Scotia Lobster Rolls</h3>
                <p className="text-muted-foreground">
                  Taste authentic local cuisine with our signature complimentary treat on
                  every tour!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6">Ready to Explore?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Let us guide you through an unforgettable Nova Scotia experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tours">
              <Button variant="accent" size="lg">
                View Our Tours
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

export default About;
