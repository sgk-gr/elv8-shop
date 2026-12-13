"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Zap, ShieldCheck, Sparkles, Heart, ArrowRight, Laptop, Dumbbell, Sun, Brain, Smile, CheckCircle2 } from "lucide-react";
import WholesaleForm from "@/components/WholesaleForm";
import { useTranslation } from "@/context/LanguageContext";

type CreatorCardProps = {
  name: string;
  role: string;
  bio: string;
  isEl: boolean;
  image?: string;
  hoverBorder: string;
  roleClass: string;
  tagline?: string;
};

function CreatorCard({ name, role, bio, isEl, image, hoverBorder, roleClass, tagline }: CreatorCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col items-center text-center space-y-6 group">
      <div className={`relative w-48 h-48 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-slate-100 ${hoverBorder} transition-colors duration-500 shadow-xl bg-slate-100 ${image ? "" : "flex items-center justify-center"}`}>
        {image ? (
          <Image
            src={image}
            alt={`${name} - ELV8`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 192px, 256px"
          />
        ) : (
          <svg viewBox="0 0 100 100" className="w-full h-full text-slate-300" fill="currentColor">
            <circle cx="50" cy="38" r="22" />
            <ellipse cx="50" cy="90" rx="35" ry="28" />
          </svg>
        )}
      </div>
      <div className="space-y-2 w-full">
        <h3 className="text-2xl font-black font-display text-slate-900">
          {name}
        </h3>
        <p className={`font-bold text-sm uppercase tracking-widest ${roleClass}`}>
          {role}
        </p>
        <p className={`text-slate-600 text-sm max-w-md mx-auto leading-relaxed ${expanded ? "" : "line-clamp-3"}`}>
          {bio}
          {tagline && (
            <>
              <br />
              <span className="text-[#FF1D8E] font-bold tracking-wide">{tagline}</span>
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="text-[#FF1D8E] text-xs font-bold tracking-wide hover:underline"
        >
          {expanded ? (isEl ? "Λιγότερα" : "Less") : (isEl ? "Περισσότερα" : "More")}
        </button>
      </div>
    </div>
  );
}

export default function AboutClient() {
  const { t, language } = useTranslation();
  const isEl = language === "el";

  return (
    <div className="min-h-screen bg-white text-slate-900 font-body overflow-x-hidden">

      {/* ================= 1. HERO SECTION ================= */}
      <section className="relative pt-28 pb-12 md:pt-32 md:pb-16 bg-white overflow-hidden">
        {/* Soft Organic Background Blobs */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -left-[10vw] top-[10%] w-[50vw] h-[50vw] bg-[#FF1D8E]/15 rounded-full blur-3xl" />
          <div className="absolute -right-[10vw] top-[30%] w-[50vw] h-[50vw] bg-[#FDE047]/30 rounded-full blur-3xl" />
        </div>

        <div className="container max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
            
            {/* Left Copy */}
            <div className="w-full lg:w-6/12 text-left space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.02] text-slate-900">
                Made for <span className="text-[#FF1D8E]">Ambitious Minds.</span>
              </h1>

              <div className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal space-y-2">
                {isEl ? (
                  <>
                    <p>Οι μεγάλες ιδέες χρειάζονται συγκέντρωση. Οι μεγάλοι στόχοι χρειάζονται αφοσίωση.</p>
                    <p>Δημιουργήσαμε το ELV8 για ανθρώπους που σκέφτονται διαφορετικά, δημιουργούν, εξελίσσονται και δεν σταματούν να θέτουν νέους στόχους.</p>
                    <p>Ένα Focus Drink σχεδιασμένο για τη σύγχρονη καθημερινότητα, με φυσική καφεΐνη, L-θεανίνη, χολίνη, Panax Ginseng και βιταμίνες Β6 &amp; Β12, σε μια αναζωογονητική βάση πράσινου τσαγιού.</p>
                    <p>Από το πρώτο meeting μέχρι το τελευταίο deadline. Από τη μελέτη και το gaming μέχρι την προπόνηση. Για κάθε στιγμή που θέλεις να επικεντρωθείς σε αυτό που έχει σημασία.</p>
                    <p><strong>Zero Sugar. Zero Calories. Big Ambitions.</strong></p>
                    <p><strong>Elevate Yourself.</strong></p>
                  </>
                ) : (
                  <>
                    <p>Big ideas need focus. Big goals need dedication.</p>
                    <p>We created ELV8 for people who think differently, create, evolve, and never stop setting new goals.</p>
                    <p>A Focus Drink designed for modern everyday life, with natural caffeine, L-theanine, choline, Panax Ginseng and vitamins B6 &amp; B12, in a refreshing green tea base.</p>
                    <p>From the first meeting to the last deadline. From studying and gaming to training. For every moment you want to focus on what matters.</p>
                    <p><strong>Zero Sugar. Zero Calories. Big Ambitions.</strong></p>
                    <p><strong>Elevate Yourself.</strong></p>
                  </>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#use-cases"
                  className="bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs sm:text-sm tracking-[0.15em] uppercase px-8 py-4 rounded-full transition-all duration-300 border border-slate-200"
                >
                  {isEl ? "Για Ποιον Είναι" : "Who It's For"}
                </a>
              </div>
            </div>

            {/* Right: Large Can with Organic Blobs & Lightning Bolts */}
            <div className="w-full lg:w-6/12 flex justify-center items-center overflow-visible">
              <div className="relative w-full max-w-[500px] h-[380px] sm:h-[420px] md:h-[440px]">
                
                {/* Background Organic Blobs */}
                <div className="absolute top-[5%] right-[0%] w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] bg-[#FDE047] rounded-full opacity-80 z-0" />
                <div className="absolute bottom-[0%] left-[0%] w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] bg-[#FF1D8E]/70 rounded-full opacity-60 z-0" />
                <div className="absolute top-[45%] left-[8%] w-[100px] h-[100px] sm:w-[130px] sm:h-[130px] bg-[#FDE047]/60 rounded-full z-0" />

                {/* Lightning Bolt SVGs */}
                <svg className="absolute top-[2%] left-[5%] w-9 h-9 sm:w-11 sm:h-11 text-black z-20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                </svg>
                <svg className="absolute top-[8%] right-[2%] w-8 h-8 sm:w-10 sm:h-10 text-black z-20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                </svg>
                <svg className="absolute bottom-[10%] left-[2%] w-7 h-7 sm:w-9 sm:h-9 text-black z-20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                </svg>
                <svg className="absolute bottom-[15%] right-[5%] w-8 h-8 sm:w-9 sm:h-9 text-black z-20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                </svg>

                {/* Main ELV8 Can */}
                <div className="absolute inset-x-0 -top-[30%] -bottom-[20%] z-10 flex items-center justify-center pointer-events-none">
                  <div className="relative w-[260px] sm:w-[300px] md:w-[320px] h-[520px] sm:h-[580px] md:h-[620px]">
                    <Image
                      src="/ELV8%20Strawberry%20Lemon%20%CF%83%CE%B5%20%CE%B4%CE%B9%CE%B1%CF%86%CE%B1%CE%BD%CE%AD%CF%82%20%CF%86%CF%8C%CE%BD%CF%84%CE%BF.png"
                      alt="ELV8 Strawberry Lemon Energy Drink"
                      fill
                      priority
                      className="object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.3)]"
                    />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 2. HIGHLIGHTS BAR ================= */}
      <section className="py-10 bg-[#FDE047] text-black border-y border-black/10">
        <div className="container max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-black font-display flex items-center justify-center min-h-[2.5rem]">100%</p>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              {isEl ? "Φυσική Καφεΐνη" : "Natural Caffeine"}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-black font-display flex items-center justify-center min-h-[2.5rem]">0g</p>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              Zero Sugar
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-base sm:text-[28px] lg:text-[22px] xl:text-[28px] font-black font-display whitespace-nowrap flex items-center justify-center min-h-[2.5rem]">{isEl ? "ΒΙΤΑΜΙΝΕΣ B6-B12" : "VITAMINS B6-B12"}</p>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              {isEl ? "Απαραίτητες Βιταμίνες" : "Essential Vitamins"}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-black font-display flex items-center justify-center min-h-[2.5rem]">⚡</p>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              {isEl ? "Έξυπνη Σύνθεση" : "Smart Blend"}
            </p>
          </div>
        </div>
      </section>

      {/* ================= 3. USE CASES ================= */}
      <section id="use-cases" className="py-20 sm:py-28 bg-slate-50 relative">
        <div className="container max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight">
              Big Ideas. Bigger Ambitions.
            </h2>
            <div className="text-slate-600 text-base sm:text-lg space-y-2">
              {isEl ? (
                <>
                  <p>Για τα απαιτητικά πρωινά, τις μεγάλες ιδέες, τα δημιουργικά sessions και τους στόχους που σε κάνουν να στοχεύεις ψηλότερα.</p>
                  <p>Το ELV8 είναι ένα Focus Drink με προσεκτικά επιλεγμένα λειτουργικά συστατικά, σχεδιασμένο για ανθρώπους με ανήσυχο μυαλό, παραγωγική καθημερινότητα και μεγάλες φιλοδοξίες.</p>
                  <p>Από το γραφείο στο στούντιο. Από τη μελέτη και το gaming μέχρι την προπόνηση.</p>
                  <p><strong>Focus. Productivity. Ambition.</strong></p>
                  <p><strong>Elevate Yourself.</strong></p>
                </>
              ) : (
                <>
                  <p>For demanding mornings, big ideas, creative sessions and the goals that make you aim higher.</p>
                  <p>ELV8 is a Focus Drink with carefully selected functional ingredients, designed for people with a restless mind, a productive everyday life and big ambitions.</p>
                  <p>From the office to the studio. From studying and gaming to training.</p>
                  <p><strong>Focus. Productivity. Ambition.</strong></p>
                  <p><strong>Elevate Yourself.</strong></p>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1: Work & Study */}
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:shadow-xl hover:border-[#FF1D8E] transition-all duration-300 overflow-hidden flex flex-col">
              <div className="relative w-full h-40">
                <Image src="/about-office.jpg" alt="Office & Studying" fill className="object-cover" />
              </div>
              <div className="p-6 text-left flex flex-col flex-1">
                <h3 className="text-xl font-bold font-display text-slate-900">
                  {isEl ? "Επαγγελματίες & Φοιτητές" : "Professionals & Students"}
                </h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Για τις ημέρες γεμάτες meetings, τα απαιτητικά deadlines, τα πολύωρα coding sessions και τις ατελείωτες ώρες μελέτης. Το ELV8 είναι το Focus Drink για τις στιγμές που η συγκέντρωση και η παραγωγικότητα έχουν σημασία."
                  ) : (
                    "For days full of meetings, demanding deadlines, long coding sessions and endless hours of study. ELV8 is the Focus Drink for the moments when focus and productivity matter."
                  )}
                </p>
                <p className="mt-auto pt-4 text-[#FF1D8E] text-xs sm:text-[13px] font-bold tracking-wide">
                  Work Smarter. Think Bigger.
                </p>
              </div>
            </div>

            {/* Card 2: Training & Performance */}
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:shadow-xl hover:border-[#FF1D8E] transition-all duration-300 overflow-hidden flex flex-col">
              <div className="relative w-full h-40">
                <Image src="/about-gym.jpg" alt="Gym & Sports" fill className="object-cover" />
              </div>
              <div className="p-6 text-left flex flex-col flex-1">
                <h3 className="text-xl font-bold font-display text-slate-900">
                  Training &amp; Performance
                </h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Από το πρώτο ζέσταμα μέχρι την τελευταία επανάληψη. Το ELV8 συνδυάζει φυσική καφεΐνη, L-θεανίνη και προσεκτικά επιλεγμένα λειτουργικά συστατικά, για τις στιγμές που η συγκέντρωση, η πειθαρχία και η αφοσίωση στους στόχους σου έχουν σημασία."
                  ) : (
                    "From the first warm-up to the final rep. ELV8 combines natural caffeine, L-theanine and carefully selected functional ingredients, for the moments when focus, discipline and dedication to your goals matter."
                  )}
                </p>
                <p className="mt-auto pt-4 text-[#FF1D8E] text-xs sm:text-[13px] font-bold tracking-wide">
                  Train Hard. Stay Focused.
                </p>
              </div>
            </div>

            {/* Card 3: Outdoors & Gaming */}
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:shadow-xl hover:border-[#FF1D8E] transition-all duration-300 overflow-hidden flex flex-col">
              <div className="relative w-full h-40">
                <Image src="/about-outdoors.jpg" alt="Outdoors & Trips" fill className="object-cover" />
              </div>
              <div className="p-6 text-left flex flex-col flex-1">
                <h3 className="text-xl font-bold font-display text-slate-900">
                  {isEl ? "Gamers & Δημιουργοί" : "Gamers & Creators"}
                </h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Από τα competitive gaming sessions μέχρι την επόμενη μεγάλη δημιουργική ιδέα. Το ELV8 είναι το Focus Drink για τις στιγμές που κάθε απόφαση, κάθε λεπτομέρεια και κάθε ιδέα μετράει."
                  ) : (
                    "From competitive gaming sessions to the next big creative idea. ELV8 is the Focus Drink for the moments when every decision, every detail and every idea counts."
                  )}
                </p>
                <p className="mt-auto pt-4 text-[#FF1D8E] text-xs sm:text-[13px] font-bold tracking-wide">
                  Stay Focused. Keep Creating.
                </p>
              </div>
            </div>

            {/* Card 4: Everyday Ambition */}
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:shadow-xl hover:border-[#FF1D8E] transition-all duration-300 overflow-hidden flex flex-col">
              <div className="relative w-full h-40">
                <Image src="/about-daily.jpg" alt="Everyday Hustle" fill className="object-cover" />
              </div>
              <div className="p-6 text-left flex flex-col flex-1">
                <h3 className="text-xl font-bold font-display text-slate-900">
                  Everyday Ambition
                </h3>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Για όσους έχουν μεγάλες ιδέες, υψηλούς στόχους και τη φιλοδοξία να εξελίσσονται καθημερινά. Το ELV8 είναι το Focus Drink για τις απαιτητικές ημέρες και τις στιγμές που θέλεις να δώσεις τον καλύτερό σου εαυτό."
                  ) : (
                    "For those with big ideas, high goals and the ambition to evolve every day. ELV8 is the Focus Drink for demanding days and the moments you want to give your best."
                  )}
                </p>
                <p className="mt-auto pt-4 text-[#FF1D8E] text-xs sm:text-[13px] font-bold tracking-wide">
                  Dream Bigger. Aim Higher.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= 4. FORMULA & INGREDIENTS ================= */}
      <section className="py-10 sm:py-16 bg-white relative">
        <div className="container max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            
            {/* Left Image Showcase */}
            <div className="w-full lg:w-5/12 flex justify-center">
              <div className="relative w-full max-w-[480px] aspect-[4/3] rounded-[32px] overflow-hidden shadow-2xl border border-slate-100">
                <Image
                  src="/ice.jpeg"
                  alt="ELV8 Strawberry Lemon can on ice"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-7/12 space-y-5 text-left">
              <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-900">
                {isEl ? "Κάθε συστατικό έχει τον λόγο του." : "Every Ingredient Has Its Purpose."}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {isEl ? (
                  "Έξυπνη σύνθεση. Προσεκτικά επιλεγμένα λειτουργικά συστατικά. Απόλυτη διαφάνεια. Ανακάλυψε τη φόρμουλα πίσω από το ELV8 Focus Drink."
                ) : (
                  "Smart formula. Carefully selected functional ingredients. Absolute transparency. Discover the formula behind ELV8 Focus Drink."
                )}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FF1D8E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {isEl ? "100 mg Φυσική Καφεΐνη" : "100 mg Natural Caffeine"}
                    </h4>
                    <p className="text-slate-600 text-sm">
                      {isEl ? "Για τα απαιτητικά πρωινά, τις μεγάλες ιδέες και τις στιγμές που χρειάζεσαι ενέργεια." : "For demanding mornings, big ideas and the moments you need energy."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FF1D8E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {isEl ? "180 mg L-Θεανίνη" : "180 mg L-Theanine"}
                    </h4>
                    <p className="text-slate-600 text-sm">
                      {isEl ? "Ένα φυσικό αμινοξύ του πράσινου τσαγιού, που συνδυάζουμε με τη φυσική καφεΐνη. Για τις στιγμές που η συγκέντρωση έχει σημασία." : "A natural amino acid from green tea, which we combine with natural caffeine. For the moments when focus matters."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FF1D8E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {isEl ? "250 mg Διτρυγική Χολίνη" : "250 mg Choline Bitartrate"}
                    </h4>
                    <p className="text-slate-600 text-sm">
                      {isEl ? "Πηγή χολίνης, ενός απαραίτητου θρεπτικού συστατικού που συμμετέχει στη σύνθεση της ακετυλοχολίνης, ενός σημαντικού νευροδιαβιβαστή." : "A source of choline, an essential nutrient involved in the synthesis of acetylcholine, an important neurotransmitter."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FF1D8E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {isEl ? "100 mg Panax Ginseng" : "100 mg Panax Ginseng"}
                    </h4>
                    <p className="text-slate-600 text-sm">
                      {isEl ? "Ένα ξεχωριστό φυτικό συστατικό με ιστορία αιώνων και επιστημονικό ενδιαφέρον για τη γνωστική λειτουργία και την ανθρώπινη απόδοση." : "A distinct botanical ingredient with a centuries-old history and scientific interest in cognitive function and human performance."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FF1D8E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {isEl ? "Βιταμίνες B6 & B12" : "Vitamins B6 & B12"}
                    </h4>
                    <p className="text-slate-600 text-sm">
                      {isEl ? "Συμβάλλουν στον φυσιολογικό μεταβολισμό της ενέργειας, στη φυσιολογική ψυχολογική λειτουργία και στη μείωση της κόπωσης." : "Contribute to normal energy metabolism, normal psychological function and the reduction of tiredness and fatigue."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#FF1D8E] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      {isEl ? "95% Έγχυμα Πράσινου Τσαγιού" : "95% Green Tea Infusion"}
                    </h4>
                    <p className="text-slate-600 text-sm">
                      {isEl ? "Επιλέξαμε το πραγματικό έγχυμα πράσινου τσαγιού ως βάση της φόρμουλάς μας, ένα συστατικό που είναι φυσικά πλούσιο σε βιοδραστικές ενώσεις, όπως οι πολυφαινόλες και οι κατεχίνες." : "We chose real green tea infusion as the base of our formula, an ingredient naturally rich in bioactive compounds such as polyphenols and catechins."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-1">
                <p className="text-[#FF1D8E] text-sm font-bold tracking-wide">Smart Ingredients. Big Ambitions.</p>
                <p className="text-[#FF1D8E] text-sm font-bold tracking-wide">Elevate Yourself.</p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= 5. PHILOSOPHY ================= */}
      <section className="py-12 sm:py-16 bg-slate-900 text-white relative">
        <div className="container max-w-5xl mx-auto px-6 text-center space-y-5">
          <span className="text-[#FDE047] text-xs font-black tracking-[0.25em] uppercase">
            {isEl ? "Η Φιλοσοφία Μας" : "Our Philosophy"}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white">
            Born in Greece. Built for Focus.
          </h2>
          <div className="text-slate-300 text-sm sm:text-lg leading-relaxed max-w-3xl mx-auto font-light space-y-2">
            {isEl ? (
              <>
                <p>Δημιουργήσαμε το ELV8 στην Ελλάδα με μια ξεκάθαρη αποστολή: να δημιουργήσουμε ένα Focus Drink που ανταποκρίνεται στις απαιτήσεις και τις φιλοδοξίες του σύγχρονου ανθρώπου.</p>
                <p>Συνδυάζοντας τη διατροφική επιστήμη, προσεκτικά επιλεγμένα λειτουργικά συστατικά και απολαυστική γεύση, δημιουργήσαμε κάτι διαφορετικό.</p>
                <p>Για τους επιχειρηματίες που χτίζουν το μέλλον τους, τους επαγγελματίες που θέλουν να πετύχουν περισσότερα, τους φοιτητές που αφιερώνουν ώρες στη μελέτη, τους αθλητές που επιδιώκουν τη μέγιστη απόδοση, τους gamers που κυνηγούν το επόμενο level και τους δημιουργούς που μετατρέπουν τις ιδέες τους σε πραγματικότητα.</p>
                <p>Για όλους εκείνους που θέτουν υψηλούς στόχους και δεν σταματούν να εξελίσσονται.</p>
                <p>Πιστεύουμε στη δύναμη της συγκέντρωσης, της παραγωγικότητας και της φιλοδοξίας. Στη δυνατότητα να γινόμαστε λίγο καλύτεροι κάθε μέρα.</p>
                <p><strong>Focus. Productivity. Performance. Ambition.</strong></p>
                <p><strong>Elevate Yourself.</strong></p>
              </>
            ) : (
              <>
                <p>We created ELV8 in Greece with a clear mission: to create a Focus Drink that meets the demands and ambitions of the modern person.</p>
                <p>Combining nutritional science, carefully selected functional ingredients and great taste, we created something different.</p>
                <p>For entrepreneurs building their future, professionals who want to achieve more, students who dedicate hours to studying, athletes striving for maximum performance, gamers chasing the next level and creators turning their ideas into reality.</p>
                <p>For all those who set high goals and never stop evolving.</p>
                <p>We believe in the power of focus, productivity and ambition. In the ability to become a little better every day.</p>
                <p><strong>Focus. Productivity. Performance. Ambition.</strong></p>
                <p><strong>Elevate Yourself.</strong></p>
              </>
            )}
          </div>
          <div className="pt-2">
            <span className="text-white font-bold text-base block font-display">
              The ELV8 Team
            </span>
            <span className="text-slate-400 text-xs uppercase tracking-widest font-semibold">
              {isEl ? "Αθήνα, Ελλάδα" : "Athens, Greece"}
            </span>
          </div>
        </div>
      </section>

      {/* ================= 5.5. MEET THE CREATORS ================= */}
      <section className="py-14 sm:py-20 bg-white relative">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="text-center space-y-4 mb-10">
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-900">
              {isEl ? "Γνωρίστε τους Δημιουργούς" : "Meet the Creators"}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              {isEl ? (
                "Οι άνθρωποι πίσω από το ELV8 που θέλησαν να δημιουργήσουν ένα καθαρό ενεργειακό brand για τις σύγχρονες ανάγκες."
              ) : (
                "The visionaries behind ELV8 who wanted to build a clean energy brand for the modern hustler."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start justify-center max-w-5xl mx-auto">
            <CreatorCard
              isEl={isEl}
              name="Δημήτρης"
              image="/dim.png"
              hoverBorder="group-hover:border-[#FF1D8E]"
              roleClass="text-[#FF1D8E]"
              role={isEl ? "Επιστήμονας Άσκησης & Διαιτολόγος, PhD(c)" : "Exercise Scientist & Dietitian, PhD(c)"}
              bio={
                isEl
                  ? "Η ιδέα του ELV8 γεννήθηκε από μια προσωπική ανάγκη. Ανάμεσα στη μελέτη για το διδακτορικό μου, τα γυρίσματα του podcast και τις καθημερινές προπονήσεις, αναζητούσα κάτι περισσότερο από ένα συμβατικό ενεργειακό ποτό: συγκέντρωση και σταθερή ενέργεια για να αποδίδω στο μέγιστο, πνευματικά και σωματικά. Έτσι, μαζί με την ομάδα μου, δημιουργήσαμε το ELV8. Ένα Focus Drink εμπνευσμένο από τις πραγματικές ανάγκες ανθρώπων με μεγάλες ιδέες και ακόμη μεγαλύτερες φιλοδοξίες."
                  : "The idea for ELV8 was born out of a personal need. Between my PhD research, podcast recordings and daily training sessions, I was looking for something more than a conventional energy drink: focus and steady energy to perform at my best, mentally and physically. So, together with my team, we created ELV8. A Focus Drink inspired by the real needs of people with big ideas and even bigger ambitions."
              }
              tagline="I wanted something better. So we created it."
            />

            <CreatorCard
              isEl={isEl}
              name="Γιάννης"
              image="/gian.png"
              hoverBorder="group-hover:border-[#FDE047]"
              roleClass="text-slate-900"
              role="Content Creator"
              bio={
                isEl
                  ? "Είμαι χρόνια content creator, ίσως με έχει πάρει το μάτι σας στο ίντερνετ. Τώρα θα αναρωτιέστε τι ακριβώς προσφέρω στην ομάδα του ELV8. Δεν ξέρω. Αυτό που ξέρω είναι ότι έψαχνα κάτι να πίνω στα livestreams, δεν υπήρχε κάτι αντίστοιχο, οπότε έπρεπε να το φτιάξουμε από την αρχή."
                  : "I have been a content creator for years — you may have spotted me online. Now you are probably wondering what exactly I bring to the ELV8 team. I don't know. What I do know is that I was looking for something to drink during my livestreams, nothing like it existed, so we had to build it from scratch."
              }
            />

            <CreatorCard
              isEl={isEl}
              name="Ανδρέας"
              image="/an.JPG"
              hoverBorder="group-hover:border-[#FDE047]"
              roleClass="text-slate-900"
              role={isEl ? "Κωμικός" : "Comedian"}
              bio={
                isEl
                  ? "Είμαι κωμικός και η δουλειά μου είναι να γράφω αστεία και να προσπαθώ να θυμάμαι να τα λέω στη σκηνή. Τι σχέση έχω με το ELV8; Ήθελα ένα νόστιμο, healthy drink που να με βοηθάει να συγκεντρώνομαι και να δουλεύω, χωρίς να αισθάνομαι ότι πίνω κάτι που θα έπρεπε να καταναλώνεται υπό ιατρική παρακολούθηση. Δεν το βρίσκαμε, οπότε το φτιάξαμε."
                  : "I am a comedian and my job is to write jokes and try to remember to tell them on stage. What I have to do with ELV8? I wanted a tasty, healthy drink that helps me focus and work, without feeling like I am drinking something that should be consumed under medical supervision. We could not find it, so we made it."
              }
            />

            <CreatorCard
              isEl={isEl}
              name="Σπύρος"
              image="/spi.jpg"
              hoverBorder="group-hover:border-[#FF1D8E]"
              roleClass="text-[#FF1D8E]"
              role="MSc — Co-Founder, Cardiac Scientist"
              bio={
                isEl
                  ? "Από το 2018 εργάζομαι ως Cardiac Scientist στο NHS της Αγγλίας (εγγεγραμμένος στο HCPC, πιστοποιημένος από το BHRS) και ασχολούμαι με τους αγώνες αυτοκινήτων. Μέσα από απαιτητικές βάρδιες και πίστες, έψαχνα καθαρή ενέργεια και focus χωρίς ζάχαρη ή «κρασαρίσματα». Έτσι γεννήθηκε το ELV8."
                  : "Since 2018 I have been working as a Cardiac Scientist at the NHS in England (registered with the HCPC, certified by the BHRS), and I am also involved in motorsport. Through demanding shifts and race tracks, I was looking for clean energy and focus without sugar or crashes. That is how ELV8 was born."
              }
            />
          </div>
        </div>
      </section>

      {/* ================= 6. WHOLESALE & B2B INQUIRIES SECTION ================= */}
      <section id="wholesale" className="py-20 sm:py-24 bg-slate-50 relative border-t border-slate-200">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-900">
              {isEl ? "Ενδιαφέρεστε για Χονδρική;" : "Interested in Wholesale?"}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto">
              {isEl ? (
                "Είστε γυμναστήριο, σούπερ μάρκετ, μίνι μάρκετ ή διανομέας; Συμπληρώστε τη φόρμα και η ομάδα μας θα επικοινωνήσει μαζί σας."
              ) : (
                "Are you a gym, supermarket, kiosk, or distributor? Fill out the form below and our team will get in touch with you."
              )}
            </p>
          </div>

          <WholesaleForm />
        </div>
      </section>

      {/* ================= 6. CALL TO ACTION ================= */}
      <section className="py-20 bg-gradient-to-r from-[#FF1D8E] to-[#FDE047] text-white text-center relative overflow-hidden">
        <div className="container max-w-4xl mx-auto px-6 relative z-10 space-y-8">
          <h2 className="text-4xl sm:text-6xl font-black font-display tracking-tight drop-shadow-md text-slate-900">
            Ready to Elevate Yourself?
          </h2>
          <p className="text-lg sm:text-xl font-bold max-w-2xl mx-auto text-slate-900/90">
            {isEl ? (
              "Μεγάλες ιδέες. Υψηλοί στόχοι. Ακόμη μεγαλύτερες φιλοδοξίες. Γίνε μέρος μιας κοινότητας ανθρώπων που δημιουργούν, εξελίσσονται και στοχεύουν ψηλότερα. Focus. Productivity. Ambition."
            ) : (
              "Big ideas. High goals. Even bigger ambitions. Join a community of people who create, evolve and aim higher. Focus. Productivity. Ambition."
            )}
          </p>
          <div>
            <Link
              href="/products"
              className="bg-black text-white hover:bg-white hover:text-black font-black text-xs sm:text-sm tracking-[0.25em] uppercase px-12 py-5 rounded-full shadow-2xl transition-all duration-300 inline-block"
            >
              {isEl ? "Αγορά" : "Shop Now"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
