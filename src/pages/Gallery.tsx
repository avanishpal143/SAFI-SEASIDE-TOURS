import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-peggys-cove.jpg";
import lunenburgImage from "@/assets/lunenburg-waterfront.jpg";
import guideImage from "@/assets/guide-welcome.jpg";
import lobsterRollImage from "@/assets/lobster-roll.jpg";
import suvInterior from "@/assets/suv-interior.jpg";
import galleryCoast from "@/assets/gallery-coast.jpg";

const Gallery = () => {
  const images = [
    {
      src: heroImage,
      alt: "Peggy's Cove Lighthouse at sunset",
      category: "Landmarks",
    },
    {
      src: lunenburgImage,
      alt: "Colorful houses of Lunenburg waterfront",
      category: "Landmarks",
    },
    {
      src: galleryCoast,
      alt: "Dramatic coastal cliffs and waves",
      category: "Coastal Views",
    },
    {
      src: lobsterRollImage,
      alt: "Fresh Nova Scotia lobster roll",
      category: "Food",
    },
    {
      src: suvInterior,
      alt: "Comfortable SUV interior",
      category: "Vehicles",
    },
    {
      src: guideImage,
      alt: "Tour guide at scenic coastal location",
      category: "Tours",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="mb-6">Gallery</h1>
          <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
            Explore the beauty of Nova Scotia through our collection of photos from past
            tours and adventures
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-card hover:shadow-hover transition-smooth aspect-square"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-primary-foreground font-semibold text-lg">
                      {image.alt}
                    </p>
                    <p className="text-secondary text-sm mt-1">{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-primary">Create Your Own Memories</h2>
          <p className="text-xl mb-8 text-muted-foreground">
            Join us on a tour and capture your own stunning photos of Nova Scotia's coastal
            beauty.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/tours">
              <button className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-card hover:shadow-hover transform hover:scale-105 transition-smooth h-14 rounded-lg px-10 text-base font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
                View Our Tours
              </button>
            </a>
            <a href="/contact">
              <button className="border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground transition-smooth h-14 rounded-lg px-10 text-base font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
                Contact Us
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
