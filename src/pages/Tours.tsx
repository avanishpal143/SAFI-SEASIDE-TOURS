import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Users, MapPin, Camera, Gift } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-peggys-cove.jpg";
import lunenburgImage from "@/assets/lunenburg-waterfront.jpg";

const Tours = () => {
  const tours = [
    {
      id: 1,
      name: "Peggy's Cove Tour",
      price: "$160",
      duration: "4-5 hours",
      image: heroImage,
      description:
        "Visit Canada's most photographed lighthouse at Peggy's Cove. Experience the dramatic Atlantic coastline, explore the quaint fishing village, and capture stunning photographs of this iconic Nova Scotia landmark.",
      highlights: [
        "Peggy's Cove Lighthouse",
        "Coastal village exploration",
        "Scenic coastal drive",
        "Professional photography opportunities",
        "Complimentary lobster roll",
      ],
      maxGuests: "Up to 6 guests",
    },
    {
      id: 2,
      name: "Lunenburg Tour",
      price: "$175",
      duration: "6-7 hours",
      image: lunenburgImage,
      description:
        "Discover the UNESCO World Heritage Site of Lunenburg. Walk through colorful streets, visit the Fisheries Museum, and learn about Nova Scotia's rich maritime heritage in this beautifully preserved historic town.",
      highlights: [
        "UNESCO World Heritage Site",
        "Historic Old Town walking tour",
        "Fisheries Museum of the Atlantic",
        "Colorful waterfront architecture",
        "Local artisan shops",
        "Complimentary lobster roll",
      ],
      maxGuests: "Up to 6 guests",
    },
    {
      id: 3,
      name: "Peggy's Cove + Lunenburg Combo",
      price: "$200",
      duration: "8-9 hours",
      image: heroImage,
      description:
        "Experience the best of Nova Scotia in one comprehensive tour. Visit both Peggy's Cove and Lunenburg, combining coastal beauty with historic charm for an unforgettable full-day adventure.",
      highlights: [
        "Peggy's Cove Lighthouse & village",
        "Scenic coastal drive",
        "Lunenburg UNESCO site",
        "Historic Old Town",
        "Fisheries Museum",
        "Two complimentary lobster rolls",
      ],
      maxGuests: "Up to 6 guests",
      badge: "BEST VALUE",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="mb-6">Tours & Experiences</h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Choose from our carefully crafted private tours, each designed to showcase the
            very best of Nova Scotia's coastal beauty and maritime heritage.
          </p>
        </div>
      </section>

      {/* Tours Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-12">
            {tours.map((tour) => (
              <Card
                key={tour.id}
                className={`shadow-card hover:shadow-hover transition-smooth overflow-hidden ${
                  tour.badge ? "border-2 border-accent" : ""
                }`}
              >
                {tour.badge && (
                  <div className="bg-accent text-accent-foreground text-center py-2 font-semibold">
                    {tour.badge}
                  </div>
                )}
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div
                      className="h-80 md:h-auto bg-cover bg-center"
                      style={{ backgroundImage: `url(${tour.image})` }}
                    />
                    <div className="p-8">
                      <h2 className="mb-4 text-primary">{tour.name}</h2>
                      <p className="text-muted-foreground mb-6">{tour.description}</p>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-5 h-5 text-secondary" />
                          <span className="text-sm">{tour.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-5 h-5 text-secondary" />
                          <span className="text-sm">{tour.maxGuests}</span>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold mb-3 text-primary">Tour Highlights:</h4>
                        <ul className="space-y-2">
                          {tour.highlights.map((highlight, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <MapPin className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t">
                        <div>
                          <p className="text-sm text-muted-foreground">Starting from</p>
                          <p className="text-3xl font-bold text-secondary">{tour.price}</p>
                        </div>
                        <Link to="/contact">
                          <Button variant="accent" size="lg">
                            Book This Tour
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-center mb-12 text-primary">What's Included in Every Tour</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-secondary" />
              <h3 className="mb-2 text-lg">Door-to-Door Service</h3>
              <p className="text-sm text-muted-foreground">
                Convenient pickup and drop-off at your location
              </p>
            </div>
            <div className="text-center">
              <Gift className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="mb-2 text-lg">Complimentary Lobster Rolls</h3>
              <p className="text-sm text-muted-foreground">
                Enjoy authentic Nova Scotia cuisine
              </p>
            </div>
            <div className="text-center">
              <Camera className="w-12 h-12 mx-auto mb-4 text-secondary" />
              <h3 className="mb-2 text-lg">Photo Opportunities</h3>
              <p className="text-sm text-muted-foreground">
                Plenty of stops for memorable photos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6">Have Questions?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Contact us to customize your tour or learn more about our services.
          </p>
          <Link to="/contact">
            <Button variant="accent" size="lg">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tours;
