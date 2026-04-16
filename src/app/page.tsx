"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Coffee, Users, Wifi } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Our Story",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Brew & Bean"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      title="A Warm Welcome to Brew & Bean"
      description="The perfect blend of cozy atmosphere, artisanal coffee, and fresh pastries. Your neighborhood escape."
      kpis={[
        {
          value: "12",
          label: "Coffee Varieties",
        },
        {
          value: "24/7",
          label: "Passion",
        },
        {
          value: "5k+",
          label: "Happy Guests",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/person-cafe-enjoying-book_23-2150064692.jpg"
      imageAlt="Cafe interior scene"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-successful-bearded-south-asian-young-indian-freelancer-blue-jeans-shirt-sitting-cafe-with-chicken-nuggets-lemonade_627829-5095.jpg",
          alt: "Portrait of handsome successful bearded south asian young indian freelancer in blue jeans shirt sitting in cafe with chicken nuggets and lemonade",
        },
        {
          src: "http://img.b2bpic.net/free-photo/boy-having-coffee-restaurant_23-2148172665.jpg",
          alt: "Boy having coffee in a restaurant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cafe-with-burning-candles-tables_140725-7784.jpg",
          alt: "Cafe with burning candles on the tables",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-drinking-tea-cafe_1303-25721.jpg",
          alt: "Young woman drinking tea in a cafe",
        },
        {
          src: "http://img.b2bpic.net/free-photo/waitress-pouring-milk-into-coffee-cup-counter_107420-12302.jpg",
          alt: "Waitress pouring milk into coffee cup at counter",
        },
      ]}
      avatarText="Join our 5,000+ local regulars"
      marqueeItems={[
        {
          type: "text",
          text: "Freshly Roasted Daily",
        },
        {
          type: "text",
          text: "Locally Sourced Beans",
        },
        {
          type: "text-icon",
          text: "Cozy Atmosphere",
          icon: Coffee,
        },
        {
          type: "text",
          text: "Artisanal Pastries",
        },
        {
          type: "text-icon",
          text: "Fast Wi-Fi",
          icon: Wifi,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Passion for Coffee"
      description={[
        "Brew & Bean was born from a simple desire: to bring the finest ethically sourced beans to the heart of our community.",
        "We believe that every cup tells a story, and we're committed to crafting a space where stories are shared and connections are made.",
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Coffee",
          name: "Signature Cappuccino",
          price: "$4.50",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/art-food-coffee-vintage-drink_1203-5641.jpg",
        },
        {
          id: "p2",
          brand: "Pastry",
          name: "Golden Croissant",
          price: "$3.75",
          rating: 4,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/three-sweet-croissants-with-sugar-powder-white-napkin_114579-37473.jpg",
        },
        {
          id: "p3",
          brand: "Iced",
          name: "Cold Brew",
          price: "$5.00",
          rating: 5,
          reviewCount: "92",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-young-female-hat-drinks-coffee-from-paper-cup-summer-green-park_613910-14271.jpg",
        },
        {
          id: "p4",
          brand: "Food",
          name: "Avocado Toast",
          price: "$9.50",
          rating: 4,
          reviewCount: "67",
          imageSrc: "http://img.b2bpic.net/free-photo/morning-healthy-breakfast-white-background_23-2147863006.jpg",
        },
        {
          id: "p5",
          brand: "Pastry",
          name: "Blueberry Muffin",
          price: "$3.50",
          rating: 5,
          reviewCount: "110",
          imageSrc: "http://img.b2bpic.net/free-photo/blueberry-muffin_74190-2636.jpg",
        },
        {
          id: "p6",
          brand: "Tea",
          name: "Matcha Latte",
          price: "$5.25",
          rating: 4,
          reviewCount: "54",
          imageSrc: "http://img.b2bpic.net/free-photo/lemonade-piece-chocolate-cake-wooden-table_169016-40025.jpg",
        },
      ]}
      title="Today's Delights"
      description="Explore our curated selection of beverages and bakes, crafted with love and the highest quality ingredients."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          tag: "Relax",
          title: "Outdoor Seating",
          subtitle: "Garden Views",
          description: "Enjoy your morning brew on our sunny patio.",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-cup_74190-1517.jpg",
        },
        {
          tag: "Fresh",
          title: "Artisanal Baking",
          subtitle: "Daily Prep",
          description: "Baked fresh every single morning.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-close-up-view-cup-tea-with-lemon-two-cupcakes-with-cream-sweets-cup-herbal-tea-with-lemon-cinnamon-dark-table_140725-111268.jpg",
        },
        {
          tag: "Work",
          title: "Fast Wi-Fi",
          subtitle: "Productivity",
          description: "Stay connected while you recharge.",
          imageSrc: "http://img.b2bpic.net/free-photo/barista-cafe-making-coffee-preparation-service-concept_1157-36644.jpg",
        },
      ]}
      title="Why You'll Love It Here"
      description="More than just a coffee shop, we've designed our space to enhance your day-to-day routine."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Elena R.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-brunette-woman-drinks-morning-coffee-cafe_613910-12094.jpg",
        },
        {
          id: "t2",
          name: "Mark S.",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-girl-drinking-coffee-cafe_1157-20656.jpg",
        },
        {
          id: "t3",
          name: "Sarah & Tom",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-details-hands-woman-sitting-cafe-summer-fashion-outfit-pink-cotton-dress-sunglasses-drinking-coffee-stylish-accessories-relaxing-trendy-apparel_285396-104.jpg",
        },
        {
          id: "t4",
          name: "Jason K.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-reddish-man-drinking-coffee-while-looking-right_158595-3729.jpg",
        },
        {
          id: "t5",
          name: "Martha G.",
          imageSrc: "http://img.b2bpic.net/free-photo/elderly-woman-enjoying-hot-drink_23-2147790431.jpg",
        },
      ]}
      cardTitle="Loved by Locals"
      cardTag="Community"
      cardAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          title: "Coffee Cups Served",
          value: "50k+",
          icon: Coffee,
        },
        {
          id: "m2",
          title: "Local Suppliers",
          value: "8",
          icon: Users,
        },
        {
          id: "m3",
          title: "Years of Roasting",
          value: "10+",
          icon: Award,
        },
      ]}
      title="Our Community Impact"
      description="We are proud to serve over 5,000 neighborhood regulars every month."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Do you offer vegan milk options?",
          content: "Absolutely! We offer oat, almond, and soy milk at no extra charge.",
        },
        {
          id: "f2",
          title: "Can I reserve space for a party?",
          content: "Yes, please call us 48 hours in advance for group bookings.",
        },
        {
          id: "f3",
          title: "Is your coffee fair-trade?",
          content: "We source all our beans from fair-trade certified partners.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/smiling-waitress-using-digital-tablet-while-talking-guest-taking-her-order-pub_637285-2431.jpg"
      mediaAnimation="slide-up"
      title="Common Questions"
      description="Answers to the most frequent questions from our guests."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Newsletter"
      title="Stay Updated"
      description="Sign up for our newsletter to get updates on seasonal menus and special cafe events."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Brew & Bean"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Visit Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Twitter",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
