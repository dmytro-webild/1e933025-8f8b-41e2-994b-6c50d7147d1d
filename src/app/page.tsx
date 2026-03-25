"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Menu",
          id: "menu",
        },
      ]}
      brandName="Hakim Al Mashakeek"
      button={{
        text: "Order Now",
        href: "#menu",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Hakim Al Mashakeek"
      description="Experience the Art of the Skewer. Flawless flavors, every bite worth the journey. حكيم المشاكيك: فن الشواء، كل لقمة تستحق التجربة."
      buttons={[
        {
          text: "Order Now",
          href: "#menu",
        },
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mixed-fried-meat-with-eggplant-rolls_140725-4404.jpg",
          imageAlt: "Artfully arranged grilled skewers",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-imposes-pineapple-jam-saucer-with-nuts-glass-tea-table_141793-13056.jpg",
          imageAlt: "Elegant restaurant interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chef-putting-grilled-steak-serving-plate-with-herbs-salad_141793-164.jpg",
          imageAlt: "Chef grilling skewers over open fire",
        },
      ]}
      autoplayDelay={4000}
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="The Hakim Experience: Where Culinary Art Meets Authentic Taste"
      description={[
        "At Hakim Al Mashakeek, we craft more than just meals; we create memories. Our beautiful ambiance and dedication to quality ingredients ensure every dish is a masterpiece, celebrating the true art of grilled skewers. From the moment you step in, you're enveloped in a welcoming, high-energy atmosphere.",
        "في حكيم المشاكيك، نقدم أكثر من مجرد وجبات؛ نصنع ذكريات. أجواؤنا الجميلة والتزامنا بأجود المكونات يضمنان أن كل طبق تحفة فنية، نحتفي بفن المشاكيك الأصيل. من اللحظة التي تخطو فيها إلى مطعمنا، ستغمرك أجواء دافئة ومليئة بالحيوية.",
      ]}
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardOne
      animationType="opacity"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ahmed Al-Mansoori",
          role: "Local Foodie",
          company: "Dubai Eateries",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-friends-date_23-2149073428.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Fatima Al-Hajri",
          role: "Restaurant Critic",
          company: "Gulf Bites",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-looking-camera-violet-shirt-looking-glad-front-view_176474-15367.jpg",
        },
        {
          id: "3",
          name: "Khalid Bin Sultan",
          role: "Regular Guest",
          company: "Mashakeek Lover",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-friends-restaurant_23-2148395392.jpg",
        },
        {
          id: "4",
          name: "Noura Abdullah",
          role: "Travel Blogger",
          company: "Wanderlust Eats",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-spending-time-outdoors_23-2150361017.jpg",
        },
        {
          id: "5",
          name: "Omar Fahad",
          role: "Food Enthusiast",
          company: "Local Guide",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-friends-date_23-2149073428.jpg?_wi=2",
        },
      ]}
      title="What Our Guests Say: The Flawless Taste"
      description="Hear directly from those who've savored the true art of the skewer. Their words capture the magic of Hakim Al Mashakeek."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="opacity"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "mashakeek-lamb",
          brand: "Hakim Al Mashakeek",
          name: "Spicy Lamb Mashakeek",
          price: "AED 45",
          rating: 5,
          reviewCount: "120 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-chicken-with-vegetables-fruits-table_140725-4107.jpg",
          imageAlt: "Spicy Lamb Mashakeek",
        },
        {
          id: "mashakeek-chicken",
          brand: "Hakim Al Mashakeek",
          name: "Marinated Chicken Shish Tawook",
          price: "AED 35",
          rating: 5,
          reviewCount: "98 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/cooked-meat-veggies-kebab-tomatoes_23-2148651058.jpg",
          imageAlt: "Marinated Chicken Shish Tawook",
        },
        {
          id: "mashakeek-mixed",
          brand: "Hakim Al Mashakeek",
          name: "Hakim's Mixed Grill Platter",
          price: "AED 50",
          rating: 5,
          reviewCount: "150 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-lula-kebab-lavash-with-grilled-tomato-fresh-herbs-onion-spicies-wooden-board_141793-2990.jpg",
          imageAlt: "Hakim's Mixed Grill Platter",
        },
      ]}
      title="Our Signature Skewers: The Heart of Hakim Al Mashakeek"
      description="Discover our celebrated grilled skewers, each a flawless work of art prepared with passion and tradition. Order now for an unforgettable experience!"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          title: "Affordable Delights",
          description: "Savor premium quality with prices ranging from AED 1–50, ensuring a delicious experience for every budget.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-delicious-food-arrangement_23-2149182195.jpg?_wi=1",
          imageAlt: "Takeout box with grilled skewers",
        },
        {
          id: 2,
          title: "Excellent Take Out",
          description: "Enjoy our flawless skewers at home! Our efficient take-out service is highly praised by local guides for its speed and quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-delicious-food-arrangement_23-2149182195.jpg?_wi=2",
          imageAlt: "Fast takeout service",
        },
      ]}
      title="Practical Info: Taste the Tradition, Anywhere, Anytime"
      description="From our grill to your table, enjoy the authentic flavor and convenience with our excellent services and accessible pricing."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Hakim Al Mashakeek"
      copyrightText="© 2024 Hakim Al Mashakeek. All rights reserved."
      socialLinks={[
        {
          icon: Facebook,
          href: "https://facebook.com/hakimalmashakeek",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "https://instagram.com/hakimalmashakeek",
          ariaLabel: "Instagram",
        },
        {
          icon: Twitter,
          href: "https://twitter.com/hakimalmashakeek",
          ariaLabel: "Twitter",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
