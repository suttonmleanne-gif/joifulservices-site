import { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Mail,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Wrench,
  TreeDeciduous,
  Sofa,
  Users,
  Check,
  MessageSquare,
  Send,
} from 'lucide-react';

const servicesData = [
  {
    num: '01',
    title: 'Cleaning & Turnovers',
    description:
      'Professional deep cleans and fast turnovers for Airbnb, PadSplit, and rental properties across Atlanta. Your property is guest-ready and spotless every single time.',
    tag: 'CLEANING',
  },
  {
    num: '02',
    title: 'Furnishing & Setup',
    description:
      'We take Atlanta PadSplit rooms and rental properties from bare walls to move-in ready, fully staged and stocked to platform standards.',
    tag: 'SETUP',
  },
  {
    num: '03',
    title: 'Repairs & Maintenance',
    description:
      'Property maintenance and handyman services across Atlanta including fixture replacements, digital lock programming, access code changes, and camera maintenance. No vendor sourcing needed.',
    tag: 'MAINTENANCE',
  },
  {
    num: '04',
    title: 'Lawn Care',
    description:
      'Professional lawn care and grounds maintenance for Atlanta rental properties, PadSplit homes, and HOA properties. Curb appeal locked in, zero effort from you.',
    tag: 'EXTERIOR',
  },
  {
    num: '05',
    title: 'Property & Tenant Checks',
    description:
      'On-the-ground property inspection services for remote investors across Atlanta. Regular walkthroughs, tenant accountability checks, and detailed photo reports sent straight to you.',
    tag: 'OVERSIGHT',
  },
  {
    num: '06',
    title: 'Airbnb & STR Services',
    description:
      'High-standard Airbnb and short term rental turnovers in Atlanta, including supplies management, guest coordination, and access code changes between every stay. Every guest arrives to a spotless, secure, and stocked property.',
    tag: 'GUEST SERVICES',
  },
];

const reviewsData = [
  {
    quote:
      "JoiFul Services has been a game-changer for our properties. They handle everything from turnovers to maintenance without us having to lift a finger. Reliable, professional, and always on time.",
    name: "Marcus T.",
    role: "3D Properties",
    initials: "MT",
  },
  {
    quote:
      "We've worked with many vendors over the years, but JoiFul stands out. They treat our properties like their own, and it shows in every clean, every repair, every turnover.",
    name: "Sarah K.",
    role: "Gallery House",
    initials: "SK",
  },
  {
    quote:
      "As an out-of-state investor, I needed someone I could trust to handle everything. JoiFul sends photo reports, handles issues before they become problems, and keeps my PadSplit rooms occupied.",
    name: "Amy B.",
    role: "Remote Property Owner",
    initials: "AB",
  },
  {
    quote:
      "Our HOA has strict standards, and JoiFul has kept our properties compliant for over a year now. Lawn care, maintenance, turnovers everything is handled. We don't have to worry about a thing.",
    name: "David R.",
    role: "Anatole HOA Board",
    initials: "DR",
  },
  {
    quote:
      "Professional, responsive, and thorough. They've handled everything from emergency repairs to routine lawn care. The peace of mind is worth every penny.",
    name: "Linda M.",
    role: "Hadley Township Properties",
    initials: "LM",
  },
  {
    quote:
      "JoiFul helped us get a new PadSplit property from bare walls to fully occupied in under two weeks. Furnishing, setup, cleaning, lock installation the whole package. Incredible service.",
    name: "James W.",
    role: "Austell Gas and Light",
    initials: "JW",
  },
  {
    quote:
      "I manage multiple STR units and JoiFul is the only team I trust. Turnovers are flawless, guests are happy, and my 5-star ratings have stayed consistent since I started using them.",
    name: "Danielle W.",
    role: "Airbnb Superhost",
    initials: "DW",
  },
];

const carouselPhotos: (string | null)[] = [
  '/Screenshot_2026-06-23_at_8.34.45_AM.png',
  '/Screenshot_2026-06-23_at_8.39.47_AM.png',
  '/Screenshot_2026-06-23_at_8.43.25_AM.png',
  '/Screenshot_2026-06-23_at_8.46.11_AM.png',
  '/Screenshot_2026-06-23_at_8.55.18_AM.png',
  '/Screenshot_2026-06-23_at_9.02.24_AM.png',
  '/Screenshot_2026-06-23_at_8.57.56_AM.png',
  '/Screenshot_2026-06-17_at_9.23.00_AM.png',
  '/Screenshot_2026-06-23_at_8.53.32_AM.png',
  '/Screenshot_2026-06-23_at_8.48.12_AM.png',
  '/Screenshot_2026-06-23_at_8.59.39_AM.png',
  '/Screenshot_2026-06-23_at_8.51.00_AM.png',
];

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'PadSplit', href: '#padsplit' },
    { label: 'Clients', href: '#reviews' },
    { label: 'About', href: '#about' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-warm-white scroll-shadow' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-1">
            <span className="font-nunito font-extrabold text-2xl text-navy">
              JoiFul
            </span>
            <span className="font-nunito font-extrabold text-2xl text-blue">
              Services
            </span>
            <span className="w-2 h-2 rounded-full bg-olive ml-0.5"></span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-nunito-sans font-medium text-navy hover:text-blue transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-navy text-white font-nunito font-semibold px-5 py-2.5 rounded-full hover:bg-navy/90 transition-all"
            >
              Get a Quote
            </a>
          </div>

          <button
            className="md:hidden p-2 text-navy"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-warm-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block font-nunito-sans font-medium text-navy hover:text-blue transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block bg-navy text-white font-nunito font-semibold px-5 py-2.5 rounded-full text-center hover:bg-navy/90 transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get a Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const servicePills = [
    { label: 'Cleaning', icon: Sparkles },
    { label: 'Repairs', icon: Wrench },
    { label: 'Lawn Care', icon: TreeDeciduous },
    { label: 'Furnishing', icon: Sofa },
    { label: 'Guest Services', icon: Users },
  ];

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-warm-white">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="hidden sm:block h-px w-12 bg-olive"></span>
          <span className="font-nunito-sans font-semibold text-sm tracking-wider text-olive uppercase">
            Atlanta & Surrounding Cities
          </span>
          <span className="hidden sm:block h-px w-12 bg-olive"></span>
        </div>

        <h1 className="font-nunito font-black text-navy mb-4" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', lineHeight: 1.1 }}>
          Your Property,
        </h1>
        <h2 className="font-nunito font-black text-blue italic mb-8" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', lineHeight: 1.1 }}>
          Fully Handled.
        </h2>

        <p className="font-nunito-sans text-lg sm:text-xl text-navy/80 max-w-3xl mx-auto mb-10 leading-relaxed">
          Skip the hassle of hiring multiple contractors. At JoiFul Services, we
          provide expert property cleaning, lawn care, maintenance, PadSplit
          furnishing, and dedicated Airbnb and STR guest services across Atlanta
          and surrounding cities. One call. Done.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="#services"
            className="bg-navy text-white font-nunito font-semibold px-8 py-4 rounded-full hover:bg-navy/90 transition-all inline-flex items-center justify-center gap-2"
          >
            See Our Services
          </a>
          <a
            href="#contact"
            className="border-2 border-navy text-navy font-nunito font-semibold px-8 py-4 rounded-full hover:bg-navy hover:text-white transition-all inline-flex items-center justify-center gap-2"
          >
            Get a Quote
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {servicePills.map((pill) => (
            <span
              key={pill.label}
              className="inline-flex items-center gap-2 bg-off-white text-navy font-nunito-sans font-medium text-sm px-4 py-2 rounded-full"
            >
              <pill.icon size={16} className="text-olive" />
              {pill.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function TaglineStrip() {
  const items = [
    'PadSplit Specialists',
    'Airbnb & STR Ready',
    'Remote Investor Friendly',
    'No Vendor Juggling',
  ];

  return (
    <section className="bg-navy py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {items.map((item, index) => (
            <div key={item} className="flex items-center gap-3">
              <span className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-olive flex items-center justify-center">
                  <Check size={14} className="text-white" strokeWidth={3} />
                </span>
                <span className="font-nunito-sans font-medium text-white text-sm sm:text-base">
                  {item}
                </span>
              </span>
              {index < items.length - 1 && (
                <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/40"></span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-nunito-sans font-semibold text-sm tracking-wider text-olive uppercase inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-olive"></span>
            What We Do
            <span className="h-px w-8 bg-olive"></span>
          </span>
          <h2 className="font-nunito font-bold text-3xl sm:text-4xl text-navy">
            Atlanta's Go-To Property Services Team
          </h2>
          <p className="font-nunito-sans text-navy/70 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            From PadSplit furnishing and Airbnb turnovers to lawn care and
            property maintenance across Atlanta, we handle everything so you
            don't have to coordinate a single contractor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <div
              key={service.num}
              className="group bg-white rounded-2xl p-8 border border-[#D0DCF0] hover:border-[#478CD7] hover:shadow-xl transition-all duration-300"
            >
              <span className="font-nunito font-black text-7xl text-olive/40 group-hover:text-olive transition-colors leading-none block">
                {service.num}
              </span>
              <h3 className="font-nunito font-bold text-xl text-navy mt-5 mb-3">
                {service.title}
              </h3>
              <p className="font-nunito-sans text-navy/75 mb-6 leading-relaxed">
                {service.description}
              </p>
              <a
                href="#contact"
                className="inline-block bg-[#EDF3FB] text-olive font-nunito-sans font-semibold text-xs tracking-wider px-4 py-2 rounded-full hover:bg-olive hover:text-white transition-all uppercase"
              >
                {service.tag}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PadSplitSection() {
  const checklistItems = [
    'Full room furnishing staged to PadSplit requirements',
    'Turnover cleaning between every resident',
    'Ongoing maintenance and on-call repairs',
    'Vendor coordination for electrical, plumbing, and more',
    'On-site checks and photo reports for remote owners',
  ];

  return (
    <section id="padsplit" className="bg-navy py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-olive/20 text-olive font-nunito-sans font-semibold text-sm px-4 py-2 rounded-full mb-6">
              PadSplit Specialists - Atlanta
            </span>
            <h2 className="font-nunito font-bold text-3xl sm:text-4xl text-white mb-3">
              PadSplit Co-Living, Done Right.
            </h2>

            <p className="font-nunito-sans text-white/80 text-lg leading-relaxed mb-8">
              We are Atlanta's trusted PadSplit property services team. From
              furnishing and setup to turnovers, maintenance, and on-site checks
              for remote investors, we handle every part of keeping your PadSplit
              co-living rooms occupied, compliant, and running smoothly.
            </p>

            <ul className="space-y-4 mb-8">
              {checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-olive flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </span>
                  <span className="font-nunito-sans text-white/90">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-blue text-white font-nunito font-semibold px-6 py-3 rounded-full hover:bg-blue/90 transition-all"
            >
              <MessageSquare size={18} />
              Ask Us About PadSplit in Atlanta
            </a>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="/Screenshot_2026-06-17_at_8.53.35_AM.png"
                alt="PadSplit furnished room by JoiFul Services"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 310;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <span className="font-nunito-sans font-semibold text-sm tracking-wider text-olive uppercase inline-flex items-center gap-3">
            <span className="h-px w-8 bg-olive"></span>
            Our Work
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-navy/20 flex items-center justify-center hover:bg-navy hover:text-white transition-all text-navy"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-navy/20 flex items-center justify-center hover:bg-navy hover:text-white transition-all text-navy"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto hide-scrollbar pb-4"
        >
          {carouselPhotos.map((src, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[290px] h-[210px] bg-off-white rounded-xl border border-gray-100 flex items-center justify-center overflow-hidden"
            >
              {src ? (
                <img src={src} alt={`Our work ${i + 1}`} className="w-full h-full object-cover" />
              ) : (
                <span className="font-nunito-sans text-navy/30">Photo {i + 1}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => setCurrentIndex(index);
  const goToPrev = () =>
    setCurrentIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  const goToNext = () =>
    setCurrentIndex((prev) => (prev + 1) % reviewsData.length);

  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 bg-off-white">
      <div className="max-w-4xl mx-auto text-center">
        <span className="font-nunito-sans font-semibold text-sm tracking-wider text-olive uppercase inline-flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-olive"></span>
          What People Say
          <span className="h-px w-8 bg-olive"></span>
        </span>
        <h2 className="font-nunito font-bold text-3xl sm:text-4xl text-navy mb-12">
          Don't Take Our Word For It
        </h2>

        <div className="relative">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>

            <blockquote className="font-nunito-sans text-lg sm:text-xl text-navy/80 italic leading-relaxed mb-8">
              "{reviewsData[currentIndex].quote}"
            </blockquote>

            <div className="flex items-center justify-center gap-4">
              <div className="flex">
                <span className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-nunito font-bold text-lg -mr-3">
                  {reviewsData[currentIndex].initials[0]}
                </span>
              </div>
              <div className="text-left">
                <p className="font-nunito font-bold text-navy">
                  {reviewsData[currentIndex].name}
                </p>
                <p className="font-nunito-sans text-olive text-sm italic">
                  {reviewsData[currentIndex].role}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-navy hover:text-white transition-all text-navy hidden sm:flex"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-navy hover:text-white transition-all text-navy hidden sm:flex"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {reviewsData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-navy w-6' : 'bg-navy/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] bg-off-white rounded-2xl overflow-hidden">
              <img src="/Screenshot_2026-06-23_at_9.04.48_AM.png" alt="Atlanta property" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-navy text-white px-6 py-4 rounded-xl shadow-lg">
              <p className="font-nunito font-bold text-lg">Atlanta Area</p>
              <p className="font-nunito-sans text-white/70 text-sm">
                Atlanta & Surrounding Cities
              </p>
            </div>
          </div>

          <div>
            <span className="font-nunito-sans font-semibold text-sm tracking-wider text-olive uppercase inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-olive"></span>
              About Us
            </span>
            <h2 className="font-nunito font-bold text-3xl sm:text-4xl text-navy mb-6">
              Atlanta's Trusted Property Services Duo
            </h2>
            <p className="font-nunito-sans text-navy/80 text-lg leading-relaxed mb-10">
              We started JoiFul Services because Atlanta property owners
              shouldn't have to become full-time contractors just to keep their
              properties clean and running. We've built a reputation across
              Atlanta and surrounding cities for doing the work right, showing up
              when we say we will, and treating every property like it's our own.
              From PadSplit co-living homes to Airbnb short term rentals and long
              term rental properties, we've got you fully covered inside and out.
              First-time Airbnb host, scaling PadSplit investor, or a remote
              owner who's never set foot in the Atlanta property, we are your
              eyes, hands, and boots on the ground.
            </p>

            <div className="flex items-center gap-4">
              <div className="flex">
                <span className="w-14 h-14 rounded-full bg-navy flex items-center justify-center text-white font-nunito font-bold text-xl -mr-3">
                  O
                </span>
                <span className="w-14 h-14 rounded-full bg-olive flex items-center justify-center text-white font-nunito font-bold text-xl">
                  L
                </span>
              </div>
              <div>
                <p className="font-nunito font-bold text-navy text-lg">
                  Omar & LaTanya
                </p>
                <p className="font-nunito-sans text-olive italic">
                  Husband, wife, and the hardworking duo behind every JoiFul
                  property in Atlanta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    contact_method: 'Text',
    service_needed: 'Cleaning & Turnovers',
    urgency: 'ASAP within 24hrs',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('https://hook.us2.make.com/c80qt2z1vtvts61o185qlb6xihwqmevb', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    setSubmitted(true);
  };

  const services = [
    'Cleaning & Turnovers',
    'Furnishing & Setup',
    'Repairs & Maintenance',
    'Lawn Care',
    'Property & Tenant Checks',
    'Airbnb & STR Services',
    'Multiple Services',
  ];

  const urgencyOptions = [
    'ASAP within 24hrs',
    'Within 48 hours',
    'This week',
    'Just planning ahead',
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-navy">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="h-px w-12 bg-olive"></span>
          <span className="font-nunito-sans font-semibold text-sm tracking-wider text-olive uppercase">
            Get In Touch
          </span>
          <span className="h-px w-12 bg-olive"></span>
        </div>

        <h2 className="font-nunito font-bold text-3xl sm:text-4xl text-white mb-4">
          Ready to Hand Off the Property Headaches?
        </h2>
        <p className="font-nunito-sans text-white/70 text-lg mb-10">
          Tell us what you need. We serve property owners across Atlanta and
          surrounding cities, and we'll put together a custom quote with no
          pressure and no per-service runaround.
        </p>

        <div className="bg-white rounded-2xl p-8 text-left">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-olive rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={32} className="text-white" />
              </div>
              <h3 className="font-nunito font-bold text-2xl text-navy mb-2">
                Thank You!
              </h3>
              <p className="font-nunito-sans text-navy/70">
                We've received your request and will get back to you shortly.
              </p>
            </div>
          ) : (
            <>
              <p className="font-nunito font-bold text-olive text-center mb-2">
                The easiest way to reach us is by text or email.
              </p>
              <p className="font-nunito-sans text-navy/60 text-center text-sm mb-6">
                We're out in the field across Atlanta and moving fast, so a
                quick text or email gets the fastest response.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                <a
                  href="tel:+14707028757"
                  className="inline-flex items-center justify-center gap-2 bg-navy text-white font-nunito font-semibold px-6 py-3 rounded-full hover:bg-navy/90 transition-all"
                >
                  <Phone size={18} />
                  Call Us
                </a>
                <a
                  href="sms:+14707028757"
                  className="inline-flex items-center justify-center gap-2 bg-olive text-white font-nunito font-semibold px-6 py-3 rounded-full hover:bg-olive/90 transition-all"
                >
                  <MessageSquare size={18} />
                  Text Us
                </a>
                <a
                  href="mailto:joifulservices24@gmail.com"
                  className="inline-flex items-center justify-center gap-2 bg-blue text-white font-nunito font-semibold px-6 py-3 rounded-full hover:bg-blue/90 transition-all"
                >
                  <Mail size={18} />
                  Email Us
                </a>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="flex-1 h-px bg-gray-200"></span>
                <span className="font-nunito-sans text-navy/50 text-sm">
                  Or fill in your details
                </span>
                <span className="flex-1 h-px bg-gray-200"></span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-nunito-sans font-medium text-navy text-sm mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-olive focus:ring-1 focus:ring-olive outline-none transition-all font-nunito-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-nunito-sans font-medium text-navy text-sm mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-olive focus:ring-1 focus:ring-olive outline-none transition-all font-nunito-sans"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-nunito-sans font-medium text-navy text-sm mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-olive focus:ring-1 focus:ring-olive outline-none transition-all font-nunito-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-nunito-sans font-medium text-navy text-sm mb-1">
                      Best way to reach you
                    </label>
                    <select
                      value={formData.contact_method}
                      onChange={(e) =>
                        setFormData({ ...formData, contact_method: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-olive focus:ring-1 focus:ring-olive outline-none transition-all font-nunito-sans bg-white"
                    >
                      <option>Text</option>
                      <option>Call</option>
                      <option>Email</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-nunito-sans font-medium text-navy text-sm mb-1">
                      What do you need help with?
                    </label>
                    <select
                      value={formData.service_needed}
                      onChange={(e) =>
                        setFormData({ ...formData, service_needed: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-olive focus:ring-1 focus:ring-olive outline-none transition-all font-nunito-sans bg-white"
                    >
                      {services.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-nunito-sans font-medium text-navy text-sm mb-1">
                      How urgent?
                    </label>
                    <select
                      value={formData.urgency}
                      onChange={(e) =>
                        setFormData({ ...formData, urgency: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-olive focus:ring-1 focus:ring-olive outline-none transition-all font-nunito-sans bg-white"
                    >
                      {urgencyOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-nunito-sans font-medium text-navy text-sm mb-1">
                    Tell us more
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-olive focus:ring-1 focus:ring-olive outline-none transition-all font-nunito-sans resize-none"
                    placeholder="Describe your property and what you need..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-navy text-white font-nunito font-semibold px-8 py-4 rounded-full hover:bg-navy/90 transition-all inline-flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Send My Request
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function ChatSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-off-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="h-px w-12 bg-olive"></span>
          <span className="font-nunito-sans font-semibold text-sm tracking-wider text-olive uppercase">
            Chat With Us
          </span>
          <span className="h-px w-12 bg-olive"></span>
        </div>
        <h2 className="font-nunito font-bold text-3xl sm:text-4xl text-navy mb-4">
          Have a Question? Ask Us Now.
        </h2>
        <p className="font-nunito-sans text-navy/70 text-lg mb-10">
          Have a question about services, pricing, or your property? Start a conversation below and we'll get back to you right away.
        </p>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://joiful-chatbot.vercel.app"
            width="100%"
            height="600px"
            style={{ border: 'none' }}
            title="JoiFul Services Chat"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = [
    { label: 'Services', href: '#services' },
    { label: 'PadSplit', href: '#padsplit' },
    { label: 'Clients', href: '#reviews' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-navy py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1 mb-3">
            <span className="font-nunito font-extrabold text-2xl text-white">
              JoiFul
            </span>
            <span className="font-nunito font-extrabold text-2xl text-blue">
              Services
            </span>
          </div>

          <p className="font-nunito-sans text-white/70 mb-6">
            Where We Go The Extra Mile • Atlanta & Surrounding Cities • joifulservices.com
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-nunito-sans font-medium text-white/80 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 text-white/60 mb-8">
            <a
              href="tel:+14707028757"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone size={16} />
              (470) 702-8757
            </a>
            <span className="hidden sm:inline">|</span>
            <a
              href="mailto:joifulservices24@gmail.com"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={16} />
              joifulservices24@gmail.com
            </a>
          </div>

          <p className="font-nunito-sans text-white/50 text-sm">
            &copy; 2025 JoiFul Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function AnimatedSection({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      {children}
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-warm-white overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <TaglineStrip />
        <AnimatedSection>
          <ServicesSection />
        </AnimatedSection>
        <PadSplitSection />
        <AnimatedSection>
          <PhotoStrip />
        </AnimatedSection>
        <AnimatedSection>
          <ReviewsCarousel />
        </AnimatedSection>
        <AnimatedSection>
          <AboutSection />
        </AnimatedSection>
        <ContactSection />
        <ChatSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
