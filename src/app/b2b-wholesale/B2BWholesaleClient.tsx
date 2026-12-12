"use client";

import React from "react";
import Image from "next/image";
import WholesaleForm from "@/components/WholesaleForm";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

export default function B2BWholesaleClient() {
  const { t, language } = useTranslation();
  const isEl = language === "el";

  return (
    <main className="min-h-screen pt-28 md:pt-36 pb-20 bg-white overflow-x-hidden">
      
      {/* ================= 1. B2B HERO LANDING SECTION ================= */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-br from-pink-50/70 via-white to-yellow-50/50 text-slate-900 border-b border-slate-200/80 overflow-hidden">
        {/* Glowing Soft Background Orbs */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FF1D8E]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FDE047]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black font-display tracking-tight text-slate-900 leading-none">
                Let&apos;s <span className="text-[#FF1D8E]">Grow</span> Together.
              </h1>

              <p className="text-slate-600 text-base sm:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {isEl ? (
                  "Φέρε το ELV8 στην επιχείρησή σου και γίνε μέρος μιας νέας φιλοσοφίας γύρω από τη συγκέντρωση, την παραγωγικότητα και την ανθρώπινη απόδοση. Ένα premium Focus Drink με ξεχωριστή λειτουργική σύνθεση, σύγχρονη αισθητική και ελληνική ταυτότητα, σχεδιασμένο για τις απαιτήσεις του σημερινού καταναλωτή. Είτε διαθέτεις γυμναστήριο, café, supermarket, περίπτερο, κατάστημα συμπληρωμάτων ή δίκτυο διανομής, θέλουμε να αναπτυχθούμε μαζί σου. Big Ambitions. Strong Partnerships."
                ) : (
                  "Bring ELV8 to your business and become part of a new philosophy around focus, productivity and human performance. A premium Focus Drink with a distinct functional formula, modern aesthetics and Greek identity, designed for the demands of today's consumer. Whether you run a gym, café, supermarket, kiosk, supplement store or distribution network, we want to grow together. Big Ambitions. Strong Partnerships."
                )}
              </p>

              <div className="pt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href="#partner-form"
                  className="w-full sm:w-auto px-8 py-4 bg-[#FF1D8E] hover:bg-[#d80f74] text-white rounded-full font-black text-xs sm:text-sm uppercase tracking-[0.2em] transition-all shadow-lg hover:shadow-xl hover:shadow-[#FF1D8E]/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isEl ? "Αίτηση για Τιμές Χονδρικής" : "Apply For Wholesale Pricing"}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Showcase Can */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-[300px] sm:w-[380px] h-[460px] sm:h-[540px]">
                <Image
                  src="/ELV8%20Strawberry%20Lemon%20%CF%83%CE%B5%20%CE%B4%CE%B9%CE%B1%CF%86%CE%B1%CE%BD%CE%AD%CF%82%20%CF%86%CF%8C%CE%BD%CF%84%CE%BF.png"
                  alt="ELV8 Focus Drink 330ml"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_25px_45px_rgba(255,29,142,0.3)]"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 3. WHO WE WORK WITH (RETAIL CATEGORIES) ================= */}
      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-900">
              Built for <span className="text-[#FF1D8E]">Every Business.</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {isEl ? (
                <>Από ανεξάρτητα γυμναστήρια και premium cafés μέχρι supermarkets, περίπτερα και μεγάλες αλυσίδες λιανικής. Το ELV8 φέρνει μια διαφορετική πρόταση στην αγορά των λειτουργικών ροφημάτων. Με ξεχωριστή σύνθεση, σύγχρονη αισθητική και ευέλικτες επιλογές χονδρικής, προσαρμοσμένες στις ανάγκες της επιχείρησής σου. <strong>Your Business. Our Ambition.</strong></>
              ) : (
                <>From independent gyms and premium cafés to supermarkets, kiosks and large retail chains. ELV8 brings a different proposition to the functional drinks market. With a distinctive formula, modern aesthetics and flexible wholesale options tailored to your business needs. <strong>Your Business. Our Ambition.</strong></>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Channel 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7 flex flex-col text-left shadow-sm hover:shadow-md transition-all relative overflow-hidden">
              <div className="space-y-3 z-10">
                <h3 className="text-xl font-black font-display text-slate-900">
                  {isEl ? "Γυμναστήρια & Fitness" : "Gyms & Fitness Centers"}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Πρόσφερε στα μέλη σου κάτι περισσότερο. Ένα premium Focus Drink για τις στιγμές που η συγκέντρωση, η πειθαρχία και η απόδοση έχουν σημασία."
                  ) : (
                    "Offer your members something more. A premium Focus Drink for the moments when focus, discipline and performance matter."
                  )}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Εμπλούτισε την προϊοντική γκάμα του γυμναστηρίου σου με μια ξεχωριστή πρόταση που ανταποκρίνεται στις ανάγκες του σύγχρονου fitness κοινού και δημιουργεί νέες ευκαιρίες πωλήσεων."
                  ) : (
                    "Enrich your gym's product range with a distinctive option that meets the needs of today's fitness audience and creates new sales opportunities."
                  )}
                </p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-slate-700 z-10 mt-5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF1D8E] shrink-0" />
                  {isEl ? "Επιτραπέζια Stand Πάγκου" : "Branded Counter Display Units"}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF1D8E] shrink-0" />
                  {isEl ? "Προνομιακή Τιμολόγηση Κιβωτίου" : "High Margin Case Pricing"}
                </li>
              </ul>
              <p className="mt-auto pt-5 text-[#FF1D8E] text-xs font-bold tracking-wide z-10">
                Built for Performance. Made for Focus.
              </p>
            </div>

            {/* Channel 2 */}
            <div className="bg-[#FF1D8E] text-white rounded-3xl p-7 flex flex-col text-left shadow-lg relative overflow-hidden">
              <div className="space-y-3 z-10">
                <h3 className="text-xl font-black font-display text-white">
                  {isEl ? "Supermarkets, Μίνι Μάρκετ & Περίπτερα" : "Supermarkets, Convenience Stores & Kiosks"}
                </h3>
                <p className="text-slate-100 text-sm leading-relaxed">
                  {isEl ? (
                    "Φέρε μια νέα κατηγορία λειτουργικών ροφημάτων στα ψυγεία σου. Με ξεχωριστή αισθητική, καινοτόμο σύνθεση και premium ταυτότητα, το ELV8 απευθύνεται στον σύγχρονο καταναλωτή που αναζητά κάτι διαφορετικό."
                  ) : (
                    "Bring a new category of functional drinks to your fridges. With distinctive aesthetics, an innovative formula and a premium identity, ELV8 speaks to the modern consumer looking for something different."
                  )}
                </p>
                <p className="text-slate-100 text-sm leading-relaxed">
                  {isEl ? (
                    "Διαφοροποίησε την προϊοντική σου γκάμα και δημιούργησε νέες εμπορικές ευκαιρίες με ένα ελληνικό Focus Drink με διεθνείς φιλοδοξίες."
                  ) : (
                    "Differentiate your product range and create new commercial opportunities with a Greek Focus Drink with international ambitions."
                  )}
                </p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-slate-100 z-10 mt-5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                  {isEl ? "Γρήγορη Παράδοση σε 24-48 ώρες" : "Fast 24-48h Restock Delivery"}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                  {isEl ? "Υψηλή Συχνότητα Πωλήσεων" : "High Frequency Repeat Sales"}
                </li>
              </ul>
              <p className="mt-auto pt-5 text-white text-xs font-bold tracking-wide z-10">
                Stand Out. Think Different.
              </p>
            </div>

            {/* Channel 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7 flex flex-col text-left shadow-sm hover:shadow-md transition-all relative overflow-hidden">
              <div className="space-y-3 z-10">
                <h3 className="text-xl font-black font-display text-slate-900">
                  {isEl ? "Χώροι Εστίασης & Εταιρείες" : "HoReCa & Offices"}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Από σύγχρονα cafés, brunch spots και χώρους εστίασης μέχρι εταιρικά γραφεία και coworking spaces."
                  ) : (
                    "From modern cafés, brunch spots and dining venues to corporate offices and coworking spaces."
                  )}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Πρόσφερε στους πελάτες και τους εργαζομένους σου ένα premium Focus Drink που ταιριάζει στον σύγχρονο τρόπο ζωής, με ξεχωριστή λειτουργική σύνθεση, απολαυστική γεύση και μηδενική ζάχαρη."
                  ) : (
                    "Offer your customers and employees a premium Focus Drink that fits the modern lifestyle, with a distinctive functional formula, great taste and zero sugar."
                  )}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Αναβάθμισε τις επιλογές ροφημάτων της επιχείρησής σου με ένα brand που έχει στο επίκεντρο τη συγκέντρωση, την παραγωγικότητα και τη φιλοδοξία."
                  ) : (
                    "Upgrade your business's beverage options with a brand that puts focus, productivity and ambition at its core."
                  )}
                </p>
              </div>
              <p className="mt-auto pt-5 text-[#FF1D8E] text-xs font-bold tracking-wide z-10">
                Good Taste. Big Ideas. Bigger Ambitions.
              </p>
            </div>

            {/* Channel 4 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-7 flex flex-col text-left shadow-sm hover:shadow-md transition-all relative overflow-hidden">
              <div className="space-y-3 z-10">
                <h3 className="text-xl font-black font-display text-slate-900">
                  {isEl ? "Διανομείς & Χονδρική" : "Distributors & Wholesalers"}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Εμπλούτισε το χαρτοφυλάκιο των προϊόντων σου με ένα premium ελληνικό Focus Drink, ξεχωριστή λειτουργική σύνθεση και διεθνή αισθητική."
                  ) : (
                    "Enrich your product portfolio with a premium Greek Focus Drink, a distinctive functional formula and international aesthetics."
                  )}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isEl ? (
                    "Με ανταγωνιστικές τιμές χονδρικής, ευέλικτες επιλογές παραγγελιών και δυνατότητες συνεργασίας σε μεγάλης κλίμακας διανομή, στόχος μας είναι να αναπτυχθούμε μαζί και να φέρουμε το ELV8 σε περισσότερα σημεία πώλησης."
                  ) : (
                    "With competitive wholesale prices, flexible ordering options and large-scale distribution opportunities, our goal is to grow together and bring ELV8 to more points of sale."
                  )}
                </p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-slate-700 z-10 mt-5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF1D8E] shrink-0" />
                  {isEl ? "Κλιμακωτές Τιμές Παλέτας" : "Full Pallet Tiered Pricing"}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF1D8E] shrink-0" />
                  {isEl ? "Προσωπικός Σύμβουλος Συνεργασίας" : "Dedicated Key Account Rep"}
                </li>
              </ul>
              <p className="mt-auto pt-5 text-[#FF1D8E] text-xs font-bold tracking-wide z-10">
                Big Opportunities. Bigger Ambitions.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= 4. WHOLESALE APPLICATION FORM SECTION ================= */}
      <section id="partner-form" className="py-20 sm:py-28 bg-slate-50 border-t border-slate-200 relative">
        <div className="container max-w-4xl mx-auto px-6">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-black tracking-[0.25em] text-[#FF1D8E] uppercase bg-pink-50 border border-pink-100 px-4 py-1.5 rounded-full inline-block">
              {isEl ? "Αίτηση Συνεργασίας" : "Apply For Partnership"}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-900">
              {isEl ? "Ζητήστε Κατάλογο Χονδρικής & Τιμές" : "Request Wholesale Catalog & Pricing"}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto">
              {isEl ? (
                "Συμπληρώστε την παρακάτω φόρμα συνεργασίας και το τμήμα πωλήσεών μας θα επικοινωνήσει μαζί σας εντός 24 εργάσιμων ωρών."
              ) : (
                "Fill out the partner application form below and our sales team will contact you within 24 business hours."
              )}
            </p>
          </div>

          <WholesaleForm />

        </div>
      </section>

    </main>
  );
}
