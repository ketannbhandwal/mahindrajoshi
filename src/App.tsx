import {
  ArrowRight,
  Brain,
  CalendarClock,
  Check,
  ChevronDown,
  CircleHelp,
  Globe,
  MapPin,
  Play,
  Presentation,
  Star,
  Target,
  Ticket,
  TrendingUp,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import { FallbackComponent } from "./CustomComponents";
import { ScrollReveal, StaggerReveal } from "@/components/ui/ScrollReveal";

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "speakers", "agenda", "register"];
      const scrollPosition = window.scrollY + 160; // offset for header

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 80;
      window.scrollTo({
        top: top >= 0 ? top : 0,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  const faqs = [
    {
      question: "Online or offline?",
      answer: "Both options are available. You can attend the live seminar in person or join the interactive online broadcast.",
    },
    {
      question: "Who is it for?",
      answer: "The seminar is designed for sales professionals, founders, entrepreneurs, and business owners looking to optimize their sales conversions.",
    },
    {
      question: "Certificate?",
      answer: "Yes, you will receive an official Certificate of Completion signed by Mahendra Joshi.",
    },
    {
      question: "Can't attend?",
      answer: "We offer a 100% full refund within 7 days of purchase, no questions asked.",
    },
    {
      question: "Food included?",
      answer: "Yes, full lunch and coffee refreshments are included for all in-person attendees.",
    },
  ];

  return (
    <div>
      <div className="bg-white text-zinc-950 w-full h-fit h-fit min-h-screen w-screen min-w-screen max-w-screen overflow-visible">
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-zinc-200 border-t-0 border-r-0 border-b border-l-0 border-solid shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
          <div className="max-w-[1140px] flex mx-auto px-8 py-4 justify-between items-center relative">
            <div
              className="flex items-center gap-2 cursor-pointer select-none group"
              onClick={() => scrollToSection("home")}
            >
              <span className="font-bold text-lg leading-7 tracking-tight group-hover:text-[#2b7fff] transition-colors duration-300">
                Mahindra Joshi
              </span>
            </div>
            <nav className="hidden md:flex text-sm leading-5 items-center gap-1.5 bg-zinc-100/70 p-1 rounded-full border border-zinc-200/40">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "speakers", label: "Speakers" },
                { id: "agenda", label: "Agenda" },
                { id: "register", label: "Register" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer border-none select-none outline-none",
                    activeSection === item.id
                      ? "bg-[#2b7fff] text-blue-50 shadow-sm"
                      : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/50"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <Button
              className="hidden md:flex shadow-sm rounded-full bg-[#2b7fff] text-blue-50 px-5 h-10 hover:scale-105 hover:bg-[#1a6eef] transition-all duration-300 items-center justify-center gap-1.5"
              onClick={() => scrollToSection("register")}
            >
              <Ticket className="size-4" />
              Reserve Seat
            </Button>

            {/* Mobile Menu Button with morphing animation */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex md:hidden text-zinc-950 p-2 focus:outline-none relative z-50 cursor-pointer hover:bg-zinc-100 rounded-full transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <div className={cn("flex flex-col gap-1.5 justify-center items-center size-6", menuOpen && "hamburger-open")}>
                <span className="hamburger-line line-1" />
                <span className="hamburger-line line-2" />
                <span className="hamburger-line line-3" />
              </div>
            </button>
          </div>
        </header>

        {/* Mobile Overlay Mask */}
        <div
          className={cn(
            "fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden",
            menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          )}
          onClick={() => setMenuOpen(false)}
        />

        {/* Mobile Navigation Drawer Panel */}
        <div
          className={cn(
            "fixed top-0 right-0 bottom-0 w-4/5 max-w-[320px] bg-white z-50 shadow-2xl flex flex-col justify-between p-6 transform transition-transform duration-300 ease-in-out md:hidden border-zinc-200 border-t-0 border-r-0 border-b-0 border-l border-solid",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex flex-col gap-8">
            {/* Header inside drawer */}
            <div className="flex items-center justify-between border-zinc-100 border-t-0 border-r-0 border-b border-l-0 border-solid pb-4 mt-2">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-lg bg-[#2b7fff] text-blue-50 flex justify-center items-center">
                  <Presentation className="size-4" />
                </div>
                <span className="font-bold text-base leading-5">
                  Mahindra Joshi
                </span>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-zinc-400 hover:text-zinc-950 p-1.5 rounded-full hover:bg-zinc-100 transition-colors duration-200 cursor-pointer border-none outline-none"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="flex flex-col gap-2">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "speakers", label: "Speakers" },
                { id: "agenda", label: "Agenda" },
                { id: "register", label: "Register" },
              ].map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMenuOpen(false);
                  }}
                  style={{
                    transitionDelay: menuOpen ? `${index * 50}ms` : '0ms'
                  }}
                  className={cn(
                    "w-full py-3 px-4 text-left rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer border-none select-none outline-none flex items-center justify-between group",
                    activeSection === item.id
                      ? "bg-[#2b7fff]/10 text-[#2b7fff]"
                      : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50"
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowRight className={cn(
                    "size-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0",
                    activeSection === item.id && "opacity-100 translate-x-0"
                  )} />
                </button>
              ))}
            </nav>
          </div>

          {/* Bottom card and CTA block inside drawer */}
          <div className="flex flex-col gap-4 border-zinc-100 border-t border-r-0 border-b-0 border-l-0 border-solid pt-6 mb-4">
            <div className="rounded-2xl bg-zinc-50 p-4 border border-zinc-100 flex flex-col gap-1.5">
              <span className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider">Next Live Session</span>
              <span className="font-bold text-sm text-zinc-950">Apr 28 · 8:30 PM IST</span>
              <span className="text-[#71717b] text-xs leading-4">Online Masterclass Registration is free.</span>
            </div>
            <Button
              className="shadow-sm rounded-full bg-[#2b7fff] text-blue-50 px-6 h-12 w-full hover:bg-[#1a6eef] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer font-bold"
              onClick={() => {
                scrollToSection("register");
                setMenuOpen(false);
              }}
            >
              <Ticket className="size-4" />
              Reserve Free Seat
            </Button>
          </div>
        </div>
        <main className="max-w-[1140px] mx-auto px-8 relative overflow-visible">
          {/* Ambient decorative blobs */}
          <div className="absolute top-[5%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-blue-300/10 via-indigo-200/5 to-transparent blur-[120px] rounded-full -z-10 pointer-events-none" />
          <div className="absolute top-[30%] left-[-20%] w-[600px] h-[600px] bg-gradient-to-br from-sky-200/10 via-transparent to-transparent blur-[130px] rounded-full -z-10 pointer-events-none" />
          <div className="absolute top-[65%] right-[-15%] w-[550px] h-[550px] bg-gradient-to-bl from-blue-200/10 via-indigo-100/5 to-transparent blur-[120px] rounded-full -z-10 pointer-events-none" />

          <section id="home" className="grid grid-cols-1 md:grid-cols-2 py-8 md:py-12 items-center gap-8 md:gap-12">
            <div className="flex flex-col gap-6">
              <ScrollReveal delayClass="delay-50">
                <Badge className="shadow-sm font-semibold rounded-full bg-[#2b7fff]/10 text-[#2b7fff] text-xs leading-4 px-4 py-1.5 w-fit border border-[#2b7fff]/20">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2b7fff] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2b7fff]"></span>
                  </span>
                  Live Sales Masterclass · Free Registration
                </Badge>
              </ScrollReveal>
              <ScrollReveal delayClass="delay-150">
                <div className="flex flex-col gap-3">
                  <h1 className="max-w-xl font-extrabold text-zinc-950 text-5xl leading-[50px] tracking-tight">
                    Master the Psychology of Selling{" "}
                    <span className="text-[#2b7fff]">with Mahendra Joshi</span>
                  </h1>
                  <p className="max-w-lg text-[#71717b] text-base leading-7">
                    Join Mahendra Joshi for a high-impact seminar built for sales
                    professionals, founders, and business owners who want to close
                    more deals, understand buyer behavior, and build a repeatable
                    sales system that scales.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delayClass="delay-300">
                <div className="flex items-center gap-4">
                  <Button
                    className="shadow-sm font-semibold rounded-full bg-[#2b7fff] text-blue-50 text-sm leading-5 px-6 h-12 hover:scale-105 hover:bg-[#1a6eef] transition-all duration-300 cursor-pointer"
                    onClick={() => scrollToSection("register")}
                  >
                    <span>Reserve My Seat</span>
                    <ArrowRight className="size-4" />
                  </Button>
                  <Button
                    className="font-semibold rounded-full text-zinc-950 text-sm leading-5 border-zinc-200 border border-solid px-6 h-12 hover:bg-zinc-50 transition-colors duration-300 cursor-pointer"
                    variant="outline"
                    onClick={() => scrollToSection("about")}
                  >
                    <Play className="size-4" />
                    Watch Trailer
                  </Button>
                </div>
              </ScrollReveal>
              <ScrollReveal delayClass="delay-450">
                <div className="flex pt-2 items-center gap-6">
                  <div className="-space-x-3 flex">
                    <img
                      alt="Attendee"
                      className="size-10 object-cover rounded-full border-white border-2 border-solid"
                      data-authorname="Giorgio Trovato"
                      data-authorurl="https://unsplash.com/@giorgiotrovato"
                      data-blurhash="LPDSzW_3pIo#~qxuNHRko#RjaKjY"
                      data-photoid="BUlOJ2Ag_24"
                      src="https://images.unsplash.com/photo-1699899657675-1003c7d28f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzJTIwdGVzdGltb25pYWwlMjBoZWFkc2hvdHxlbnwxfDJ8fHwxNzgzMTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=400"
                    />
                    <img
                      alt="Attendee"
                      className="size-10 object-cover rounded-full border-white border-2 border-solid"
                      data-authorname="Nicolas Horn"
                      data-authorurl="https://unsplash.com/@sysengineer"
                      data-blurhash="LIH-_c%#u5_N0}?HxtaxVsNGrXM{"
                      data-photoid="ARBQCe2GrjQ"
                      src="https://images.unsplash.com/photo-1625241152315-4a698f74ceb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxtYW4lMjBidXNpbmVzcyUyMHRlc3RpbW9uaWFsJTIwaGVhZHNob3QlMjBzbWlsaW5nfGVufDF8Mnx8fDE3ODMxNTQ0NTJ8MA&ixlib=rb-4.1.0&q=80&w=400"
                    />
                    <img
                      alt="Attendee"
                      className="size-10 object-cover rounded-full border-white border-2 border-solid"
                      data-authorname="LinkedIn Sales Solutions"
                      data-authorurl="https://unsplash.com/@linkedinsalesnavigator"
                      data-blurhash="LYIF3y?ct,Io~qMxtRogE2M{s+t8"
                      data-photoid="pAtA8xe_iVM"
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjBwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0JTIwc3BlYWtlcnxlbnwxfDF8fHwxNzgzMTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=400"
                    />
                    <div className="size-10 font-bold rounded-full bg-[#2b7fff] text-blue-50 text-xs leading-4 border-white border-2 border-solid flex justify-center items-center">
                      5K+
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-[#2b7fff] flex items-center gap-1">
                      <Star className="size-4 fill-primary text-[#2b7fff]" />
                      <Star className="size-4 fill-primary text-[#2b7fff]" />
                      <Star className="size-4 fill-primary text-[#2b7fff]" />
                      <Star className="size-4 fill-primary text-[#2b7fff]" />
                      <Star className="size-4 fill-primary text-[#2b7fff]" />
                    </div>
                    <span className="text-[#71717b] text-xs leading-4">
                      Trusted by 5,000+ sales pros
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal delayClass="delay-200">
              <div className="relative">
                <div className="size-24 rounded-full bg-[#2b7fff]/10 absolute -left-4 -top-4" />
                <div className="relative aspect-[4/5] shadow-[0_20px_60px_rgba(15,23,42,0.08)] rounded-3xl bg-zinc-100 overflow-hidden">
                  <img
                    alt="Mahendra Joshi"
                    className="object-cover w-full h-full"
                    src="/image.png"
                  />
                  <div className="bg-[linear-gradient(to_top,oklch(0.141_0.005_285.823/.88),transparent)] absolute inset-x-0 bottom-0 h-40" />
                  <div className="text-white absolute left-6 bottom-6">
                    <p className="font-bold text-lg leading-7">Mahendra Joshi</p>
                    <p className="text-white/80 text-xs leading-4">{`TEDx Speaker · Sales & Growth Mentor`}</p>
                  </div>
                </div>
                <Card className="shadow-lg rounded-2xl absolute -right-6 -bottom-6 p-4 gap-3 w-52 hover:scale-105 transition-transform duration-300">
                  <CardContent className="flex p-0 items-center gap-3">
                    <div className="size-10 rounded-xl bg-[#2b7fff]/10 text-[#2b7fff] flex justify-center items-center">
                      <CalendarClock className="size-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#71717b] text-xs leading-4">
                        Next Session
                      </span>
                      <span className="font-bold text-sm leading-5">
                        Apr 28 · 8:30 PM
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollReveal>
          </section>
          <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 py-6 gap-4 md:gap-6" staggerInterval={100}>
            <Card className="shadow-sm rounded-2xl p-6 gap-1 hover:scale-[1.03] hover:shadow-[0_12px_30px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/60 backdrop-blur-sm">
              <CardContent className="flex p-0 flex-col gap-1">
                <span className="font-extrabold text-[#2b7fff] text-3xl leading-9">
                  2500+
                </span>
                <span className="text-[#71717b] text-sm leading-5">
                  Seminars
                </span>
              </CardContent>
            </Card>
            <Card className="shadow-sm rounded-2xl p-6 gap-1 hover:scale-[1.03] hover:shadow-[0_12px_30px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/60 backdrop-blur-sm">
              <CardContent className="flex p-0 flex-col gap-1">
                <span className="font-extrabold text-[#2b7fff] text-3xl leading-9">
                  300+
                </span>
                <span className="text-[#71717b] text-sm leading-5">
                  Workshops
                </span>
              </CardContent>
            </Card>
            <Card className="shadow-sm rounded-2xl p-6 gap-1 hover:scale-[1.03] hover:shadow-[0_12px_30px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/60 backdrop-blur-sm">
              <CardContent className="flex p-0 flex-col gap-1">
                <span className="font-extrabold text-[#2b7fff] text-3xl leading-9">
                  20+ Years
                </span>
                <span className="text-[#71717b] text-sm leading-5">
                  Experience
                </span>
              </CardContent>
            </Card>
            <Card className="shadow-sm rounded-2xl p-6 gap-1 hover:scale-[1.03] hover:shadow-[0_12px_30px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/60 backdrop-blur-sm">
              <CardContent className="flex p-0 flex-col gap-1">
                <span className="font-extrabold text-[#2b7fff] text-3xl leading-9">
                  5+
                </span>
                <span className="text-[#71717b] text-sm font-semibold leading-5">
                  Key Industries
                </span>
                <span className="text-[#71717b]/70 text-[10px] leading-4 mt-1">
                  Manufacturing, IT, Pharma, BFSI, Energy
                </span>
              </CardContent>
            </Card>
          </StaggerReveal>
          {/* What You'll Learn Section */}
          <section id="about" className="py-12">
            <div className="flex flex-col gap-8">
              <ScrollReveal>
                <div className="text-center flex flex-col items-center gap-3">
                  <Badge className="font-semibold rounded-full bg-zinc-100 text-zinc-950 text-xs leading-4 px-4 py-1.5">
                    What You'll Learn
                  </Badge>
                  <h2 className="font-extrabold text-3xl leading-9 tracking-tight">
                    Everything To Master High-Impact Selling
                  </h2>
                  <p className="max-w-xl text-[#71717b] text-sm leading-6">
                    A practical seminar agenda designed to sharpen your sales
                    psychology, improve conversions, and help you sell with
                    confidence.
                  </p>
                </div>
              </ScrollReveal>
              <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerInterval={100}>
                <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.08)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                  <CardHeader className="p-0 gap-3">
                    <div className="size-12 rounded-xl bg-gradient-to-br from-[#2b7fff]/10 to-[#2b7fff]/5 text-[#2b7fff] flex justify-center items-center border border-[#2b7fff]/15">
                      <Target className="size-6" />
                    </div>
                    <h3 className="font-bold text-lg leading-7">
                      Close More Deals
                    </h3>
                  </CardHeader>
                  <CardContent className="p-0 gap-2">
                    <p className="text-[#71717b] text-sm leading-6">
                      Close more deals without feeling pushy and create a
                      buying experience that feels natural and confident.
                    </p>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.08)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                  <CardHeader className="p-0 gap-3">
                    <div className="size-12 rounded-xl bg-gradient-to-br from-[#2b7fff]/10 to-[#2b7fff]/5 text-[#2b7fff] flex justify-center items-center border border-[#2b7fff]/15">
                      <Brain className="size-6" />
                    </div>
                    <h3 className="font-bold text-lg leading-7">
                      Buyer Psychology
                    </h3>
                  </CardHeader>
                  <CardContent className="p-0 gap-2">
                    <p className="text-[#71717b] text-sm leading-6">
                      Read buyer psychology in real time and understand what
                      drives hesitation, trust, and decision-making.
                    </p>
                  </CardContent>
                </Card>
                <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.08)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                  <CardHeader className="p-0 gap-3">
                    <div className="size-12 rounded-xl bg-gradient-to-br from-[#2b7fff]/10 to-[#2b7fff]/5 text-[#2b7fff] flex justify-center items-center border border-[#2b7fff]/15">
                      <TrendingUp className="size-6" />
                    </div>
                    <h3 className="font-bold text-lg leading-7">
                      Repeatable Systems
                    </h3>
                  </CardHeader>
                  <CardContent className="p-0 gap-2">
                    <p className="text-[#71717b] text-sm leading-6">
                      Build a repeatable sales system, handle objections with
                      confidence, and turn cold leads into loyal clients.
                    </p>
                  </CardContent>
                </Card>
              </StaggerReveal>
            </div>
          </section>

          {/* Pricing Section */}
          <section id="register" className="py-12 border-t border-zinc-100">
            <ScrollReveal className="max-w-xl mx-auto w-full">
              <Card className="relative shadow-[0_20px_50px_rgba(43,127,255,0.08)] rounded-3xl p-8 sm:p-10 gap-6 border border-[#2b7fff]/30 bg-white overflow-hidden hover:scale-[1.01] transition-transform duration-300">
                {/* Popular / Best Value Ribbon */}
                <div className="absolute top-0 right-0 bg-[#2b7fff] text-blue-50 text-[10px] font-bold tracking-widest uppercase px-6 py-2 rounded-bl-2xl">
                  Limited Spots
                </div>

                <CardHeader className="p-0 gap-3">
                  <Badge className="font-semibold rounded-full bg-[#2b7fff]/10 text-[#2b7fff] text-xs leading-4 px-4 py-1.5 w-fit border border-[#2b7fff]/15">
                    Premium Masterclass Ticket
                  </Badge>
                  <div className="flex flex-col gap-1.5 mt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-extrabold text-zinc-950 text-5xl leading-none tracking-tight">
                        ₹2,999
                      </span>
                      <span className="text-[#71717b] text-base line-through">
                        ₹4,999
                      </span>
                    </div>
                    <div className="text-emerald-600 text-xs font-semibold flex items-center gap-1">
                      <span className="inline-block size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Save 40% (Early Bird Discount Applied)
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-6 flex flex-col">
                  {/* Divider line */}
                  <div className="h-px bg-zinc-100 w-full" />

                  {/* Features list with nice checkmarks */}
                  <div className="flex flex-col gap-4">
                    {[
                      "Full-Day Interactive Seminar Access",
                      "Live Q&A Session with Mahendra Joshi",
                      "Exclusive Objection Handling Frameworks",
                      "Post-event Resources & Masterclass Playbook",
                      "Certificate of Completion from Sales Academy",
                    ].map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-zinc-700">
                        <div className="size-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-100">
                          <Check className="size-3" />
                        </div>
                        <span className="text-sm leading-5">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="h-px bg-zinc-100 w-full" />

                  {/* Info badges */}
                  <div className="grid grid-cols-2 gap-3 text-[#71717b]">
                    <div className="flex items-center gap-2 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                      <MapPin className="size-4 text-[#2b7fff] shrink-0" />
                      <span className="text-xs leading-4">[City] · Online</span>
                    </div>
                    <div className="flex items-center gap-2 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                      <Users className="size-4 text-[#2b7fff] shrink-0" />
                      <span className="text-xs leading-4">100 Seats Max</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-0 mt-2">
                  <Button
                    className="shadow-[0_4px_20px_rgba(43,127,255,0.25)] font-bold rounded-full bg-[#2b7fff] text-blue-50 text-sm leading-5 px-6 h-13 w-full hover:bg-[#1a6eef] hover:scale-[1.02] transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5"
                    onClick={() => scrollToSection("register")}
                  >
                    <span>Reserve My Spot Now</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          </section>
          <section className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">
              <ScrollReveal delayClass="delay-50">
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 shadow-sm">
                    <img
                      alt="Sales team"
                      className="object-cover w-full h-full"
                      data-authorname="Dylan Gillis"
                      data-authorurl="https://unsplash.com/@mainermedia"
                      data-blurhash="LLH2K8Dh0L%h-:XUem%2E2r;xFW="
                      data-photoid="KdeqA3aTnBY"
                      src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxzYWxlcyUyMHRlYW0lMjBtZWV0aW5nJTIwZ3Jvd3RoJTIwc3RyYXRlZ3l8ZW58MXwwfHx8MTc4MzE1NDQ1Mnww&ixlib=rb-4.1.0&q=80&w=600"
                    />
                  </div>
                  <div className="flex pt-8 flex-col gap-4">
                    <div className="aspect-square rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 shadow-sm">
                      <img
                        alt="Webinar setup"
                        className="object-cover w-full h-full"
                        data-authorname="Kari Shea"
                        data-authorurl="https://unsplash.com/@karishea"
                        data-blurhash="LVMH0=M_%1WB?wWBt7ay_2xu9Fj["
                        data-photoid="1SAnrIxw5OY"
                        src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjB3ZWJpbmFyJTIwbGFwdG9wJTIwd29ya2luZyUyMGRlc2t8ZW58MXwwfHx8MTc4MzE1NDQ1Mnww&ixlib=rb-4.1.0&q=80&w=600"
                      />
                    </div>
                    <Card className="rounded-2xl bg-[#2b7fff] text-blue-50 p-4.5 gap-1.5 hover:shadow-[0_12px_30px_rgba(43,127,255,0.25)] hover:scale-[1.02] transition-all duration-300 border-none shadow-[0_4px_20px_rgba(43,127,255,0.1)]">
                      <CardContent className="flex p-0 flex-col gap-1">
                        <span className="font-extrabold text-2xl leading-8">
                          Limited to 100 Seats
                        </span>
                        <span className="text-blue-50/80 text-xs leading-4">
                          Online available with live interaction
                        </span>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delayClass="delay-150">
                <div className="flex flex-col gap-6">
                  <Badge className="font-semibold rounded-full bg-zinc-100 text-zinc-950 text-xs leading-4 px-4 py-1.5 w-fit">
                    About The Host
                  </Badge>
                  <h2 className="font-extrabold text-3xl leading-9 tracking-tight">
                    Meet Mahendra Joshi, Your Sales Growth Mentor
                  </h2>
                  <p className="text-[#71717b] text-sm leading-6">
                    With over 20 years of experience across manufacturing, IT,
                    pharma, BFSI, and energy, Mahendra Joshi has helped teams and
                    founders build stronger sales conversations, better systems,
                    and more predictable revenue.
                  </p>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="size-6 rounded-full bg-[#2b7fff]/10 text-[#2b7fff] flex justify-center items-center">
                        <Check className="size-3.5" />
                      </div>
                      <span className="font-medium text-sm leading-5">
                        Trained sales teams at 200+ companies
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="size-6 rounded-full bg-[#2b7fff]/10 text-[#2b7fff] flex justify-center items-center">
                        <Check className="size-3.5" />
                      </div>
                      <span className="font-medium text-sm leading-5">
                        Featured speaker at global sales summits
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="size-6 rounded-full bg-[#2b7fff]/10 text-[#2b7fff] flex justify-center items-center">
                        <Check className="size-3.5" />
                      </div>
                      <span className="font-medium text-sm leading-5">
                        Author of best-selling sales playbook
                      </span>
                    </div>
                  </div>
                  <Button
                    className="rounded-full bg-[#2b7fff] text-blue-50 px-6 w-fit h-11 hover:scale-105 hover:bg-[#1a6eef] transition-all duration-300 cursor-pointer"
                    onClick={() => scrollToSection("register")}
                  >
                    <span>Join The Webinar</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </section>
          <section id="agenda" className="py-12">
            <ScrollReveal>
              <div className="text-center flex flex-col items-center gap-3">
                <Badge className="font-semibold rounded-full bg-zinc-100 text-zinc-950 text-xs leading-4 px-4 py-1.5">
                  Agenda
                </Badge>
                <h2 className="font-extrabold text-3xl leading-9 tracking-tight">
                  A Full-Day Seminar Flow Built For Action
                </h2>
              </div>
            </ScrollReveal>
            <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 pt-8 gap-4 md:gap-6" staggerInterval={80}>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <span className="font-extrabold text-[#2b7fff] text-2xl leading-8">
                    9:00 AM
                  </span>
                  <h3 className="font-bold text-lg leading-7">{`Welcome & Mindset Reset`}</h3>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <p className="text-[#71717b] text-sm leading-6">
                    Set the tone for the day with a focused reset and the core
                    mindset needed for high-performance selling.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <span className="font-extrabold text-[#2b7fff] text-2xl leading-8">
                    10:00 AM
                  </span>
                  <h3 className="font-bold text-lg leading-7">
                    Psychology of the Buyer
                  </h3>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <p className="text-[#71717b] text-sm leading-6">
                    Learn how buyers think, what they fear, and how to guide
                    conversations with clarity and trust.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <span className="font-extrabold text-[#2b7fff] text-2xl leading-8">
                    12:00 PM
                  </span>
                  <h3 className="font-bold text-lg leading-7">Lunch Break</h3>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <p className="text-[#71717b] text-sm leading-6">
                    Recharge, network, and prepare for the afternoon masterclass
                    sessions.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <span className="font-extrabold text-[#2b7fff] text-2xl leading-8">
                    1:00 PM
                  </span>
                  <h3 className="font-bold text-lg leading-7">
                    Objection Handling Masterclass
                  </h3>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <p className="text-[#71717b] text-sm leading-6">
                    Practice confident responses that reduce friction and move
                    conversations forward naturally.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <span className="font-extrabold text-[#2b7fff] text-2xl leading-8">
                    3:00 PM
                  </span>
                  <h3 className="font-bold text-lg leading-7">{`Live Role Plays & Feedback`}</h3>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <p className="text-[#71717b] text-sm leading-6">
                    Watch live examples, refine your approach, and get practical
                    feedback on real sales scenarios.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <span className="font-extrabold text-[#2b7fff] text-2xl leading-8">
                    5:00 PM
                  </span>
                  <h3 className="font-bold text-lg leading-7">{`Action Plan & Closing`}</h3>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <p className="text-[#71717b] text-sm leading-6">
                    Leave with a clear action plan, next steps, and a framework
                    you can apply immediately.
                  </p>
                </CardContent>
              </Card>
            </StaggerReveal>
          </section>
          <section id="speakers" className="py-12">
            <ScrollReveal>
              <div className="text-center flex flex-col items-center gap-3 mb-8">
                <Badge className="font-semibold rounded-full bg-zinc-100 text-zinc-950 text-xs leading-4 px-4 py-1.5">
                  Success Stories
                </Badge>
                <h2 className="font-extrabold text-3xl leading-9 tracking-tight">
                  Loved By Sales Professionals
                </h2>
              </div>
            </ScrollReveal>
            <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 pt-8 gap-4 md:gap-6" staggerInterval={100}>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <div className="text-[#2b7fff] flex items-center gap-1">
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-4">
                  <p className="text-[#71717b] text-sm leading-6">
                    "My sales doubled in 3 months. Mahendra's frameworks made
                    our team sharper, faster, and far more confident in every
                    conversation."
                  </p>
                </CardContent>
                <CardFooter className="p-0 items-center gap-3 border-t border-zinc-100 pt-4">
                  <img
                    alt="Ravi Sharma"
                    className="size-10 object-cover rounded-full"
                    data-authorname="Giorgio Trovato"
                    data-authorurl="https://unsplash.com/@giorgiotrovato"
                    data-blurhash="LPDSzW_3pIo#~qxuNHRko#RjaKjY"
                    data-photoid="BUlOJ2Ag_24"
                    src="https://images.unsplash.com/photo-1699899657675-1003c7d28f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzJTIwdGVzdGltb25pYWwlMjBoZWFkc2hvdHxlbnwxfDJ8fHwxNzgzMTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=200"
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm leading-5">
                      Ravi Sharma
                    </span>
                    <span className="text-[#71717b] text-xs leading-4">
                      Sales Head, Infosys
                    </span>
                  </div>
                </CardFooter>
              </Card>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <div className="text-[#2b7fff] flex items-center gap-1">
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-4">
                  <p className="text-[#71717b] text-sm leading-6">
                    "The best seminar I attended in 15 years. The content was
                    practical, the delivery was clear, and the takeaways were
                    immediately usable."
                  </p>
                </CardContent>
                <CardFooter className="p-0 items-center gap-3 border-t border-zinc-100 pt-4">
                  <img
                    alt="Priya Menon"
                    className="size-10 object-cover rounded-full"
                    data-authorname="Nicolas Horn"
                    data-authorurl="https://unsplash.com/@sysengineer"
                    data-blurhash="LIH-_c%#u5_N0}?HxtaxVsNGrXM{"
                    data-photoid="ARBQCe2GrjQ"
                    src="https://images.unsplash.com/photo-1625241152315-4a698f74ceb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxtYW4lMjBidXNpbmVzcyUyMHRlc3RpbW9uaWFsJTIwaGVhZHNob3QlMjBzbWlsaW5nfGVufDF8Mnx8fDE3ODMxNTQ0NTJ8MA&ixlib=rb-4.1.0&q=80&w=200"
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm leading-5">
                      Priya Menon
                    </span>
                    <span className="text-[#71717b] text-xs leading-4">
                      VP, HDFC
                    </span>
                  </div>
                </CardFooter>
              </Card>
              <Card className="shadow-sm rounded-2xl p-6 gap-4 hover:scale-[1.03] hover:shadow-[0_12px_30px_-5px_rgba(43,127,255,0.06)] hover:border-[#2b7fff]/20 transition-all duration-300 border border-zinc-200/40 bg-white/70 backdrop-blur-sm">
                <CardHeader className="p-0 gap-2">
                  <div className="text-[#2b7fff] flex items-center gap-1">
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                    <Star className="size-4 fill-primary text-[#2b7fff]" />
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-4">
                  <p className="text-[#71717b] text-sm leading-6">
                    "Mahendra changed how our entire team thinks. We left with a
                    stronger sales process, better language, and a lot more
                    confidence."
                  </p>
                </CardContent>
                <CardFooter className="p-0 items-center gap-3 border-t border-zinc-100 pt-4">
                  <img
                    alt="Amit Roy"
                    className="size-10 object-cover rounded-full"
                    data-authorname="LinkedIn Sales Solutions"
                    data-authorurl="https://unsplash.com/@linkedinsalesnavigator"
                    data-blurhash="LYIF3y?ct,Io~qMxtRogE2M{s+t8"
                    data-photoid="pAtA8xe_iVM"
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjBwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0JTIwc3BlYWtlcnxlbnwxfDF8fHwxNzgzMTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=200"
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm leading-5">
                      Amit Roy
                    </span>
                    <span className="text-[#71717b] text-xs leading-4">
                      CEO, Tata Steel
                    </span>
                  </div>
                </CardFooter>
              </Card>
            </StaggerReveal>
          </section>
          <section className="py-12">
            <ScrollReveal>
              <Card className="relative shadow-sm rounded-3xl bg-[#2b7fff] text-blue-50 p-6 sm:p-12 gap-6 overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="size-48 rounded-full bg-white/10 absolute -right-10 -top-10" />
                <div className="size-56 rounded-full bg-white/10 absolute -left-10 -bottom-16" />
                <CardContent className="relative text-center flex p-0 flex-col items-center gap-6">
                  <Badge className="font-semibold rounded-full bg-white/15 text-blue-50 text-xs leading-4 px-4 py-1.5 animate-pulse">
                    <Zap className="size-3.5 mr-1" />
                    Limited Seats Available
                  </Badge>
                  <h2 className="max-w-2xl font-extrabold text-4xl leading-10">
                    Reserve Your Seat For Master the Psychology of Selling
                  </h2>
                  <p className="max-w-lg text-blue-50/85 text-sm leading-6">{`Reserve your seat now and get the complete seminar experience, practical frameworks, and a live Q&A session with Mahendra Joshi.`}</p>
                  <Button
                    className="font-bold rounded-full bg-white text-zinc-950 text-sm leading-5 px-7 h-12 hover:scale-105 transition-all duration-300 cursor-pointer"
                    onClick={() => scrollToSection("register")}
                  >
                    <span>Reserve My Seat</span>
                    <ArrowRight className="size-4" />
                  </Button>
                  <div className="text-blue-50/85 text-xs leading-4 flex pt-2 items-center gap-6">
                    <div className="flex items-center gap-2">
                      <CalendarClock className="size-4" />
                      [Date] · [City] · Online Available
                    </div>
                    <div className="flex items-center gap-2">
                      <Video className="size-4" />
                      Live Online Event
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </section>
          <section className="py-16 border-t border-zinc-100">
            <ScrollReveal className="max-w-3xl mx-auto flex flex-col gap-10">
              <div className="text-center flex flex-col items-center gap-3">
                <Badge className="font-semibold rounded-full bg-zinc-100 text-zinc-950 text-xs leading-4 px-4 py-1.5">
                  FAQ
                </Badge>
                <h2 className="font-extrabold text-3xl leading-9 tracking-tight text-zinc-950">
                  Frequently Asked Questions
                </h2>
                <p className="text-[#71717b] text-sm leading-6">
                  Everything you need to know before reserving your seat.
                </p>
              </div>
              <div className="flex flex-col gap-4 mt-8">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={index}
                      className={cn(
                        "rounded-2xl border border-solid p-5 transition-all duration-300",
                        isOpen
                          ? "bg-zinc-50/80 border-[#2b7fff]/20 shadow-[0_4px_20px_rgba(43,127,255,0.03)]"
                          : "bg-white border-zinc-200/40 hover:bg-zinc-50/30 hover:border-zinc-200/80"
                      )}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="w-full flex justify-between items-center text-left font-semibold text-base text-zinc-950 focus:outline-none cursor-pointer group"
                      >
                        <span className="flex items-center gap-3.5 pr-4">
                          <div className={cn(
                            "size-8 rounded-lg flex justify-center items-center transition-all duration-300",
                            isOpen ? "bg-[#2b7fff] text-white" : "bg-[#2b7fff]/10 text-[#2b7fff] group-hover:scale-105"
                          )}>
                            <CircleHelp className="size-4.5" />
                          </div>
                          <span className={cn(
                            "transition-colors duration-300 text-sm md:text-base",
                            isOpen ? "text-[#2b7fff]" : "text-zinc-900 group-hover:text-zinc-950"
                          )}>
                            {faq.question}
                          </span>
                        </span>
                        <div className={cn(
                          "size-7 rounded-full flex justify-center items-center transition-all duration-300",
                          isOpen ? "bg-[#2b7fff]/10 text-[#2b7fff] rotate-180" : "bg-zinc-100 text-zinc-400 group-hover:bg-zinc-200"
                        )}>
                          <ChevronDown className="size-4" />
                        </div>
                      </button>
                      <div
                        className={cn(
                          "grid transition-all duration-300 ease-in-out overflow-hidden",
                          isOpen
                            ? "grid-rows-[1fr] opacity-100 mt-4"
                            : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="text-[#71717b] text-sm leading-6 pl-11 pr-4">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </section>
        </main>
        <footer className="border-zinc-200 border-t-1 border-r-0 border-b-0 border-l-0 border-solid mt-6">
          <div className="max-w-[1140px] flex flex-col sm:flex-row mx-auto p-8 justify-between items-center gap-4 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm leading-5">
                Mahindra Joshi
              </span>
            </div>
            <span className="text-[#71717b] text-xs leading-4">
              © 2024 Mahindra Joshi Sales Academy. All rights reserved.
            </span>
            <div className="text-[#71717b] flex items-center gap-4">
              <Globe className="size-4" />
              <FallbackComponent className="size-4" />
              <FallbackComponent className="size-4" />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
