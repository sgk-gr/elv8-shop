"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, User, Heart, Menu, X, ArrowRight, Truck, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";

import { useTranslation } from "@/context/LanguageContext";
import { FREE_SHIPPING_THRESHOLD, getRemainingForFreeShipping } from "@/lib/shipping";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Flavors" },
  { href: "/about", label: "About Us" },
  { href: "/store-locator", label: "Store Locator" },
  { href: "/b2b-wholesale", label: "B2B Wholesale" },
];

export default function Header() {
  const { t, language, setLanguage } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentHash, setCurrentHash] = useState("");
  const [mounted, setMounted] = useState(false);
  const { totalItems, totalPrice, setIsCartOpen } = useCart();
  const { favorites } = useFavorites();
  const pathname = usePathname();
  const remainingForFreeShipping = getRemainingForFreeShipping(totalPrice);
  const freeShippingProgress = Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100);

  useEffect(() => {
    setMounted(true);
    setCurrentHash(window.location.hash);
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    const handleHashChange = () => setCurrentHash(window.location.hash);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [pathname]);

  const rawPath = typeof window !== "undefined" ? (pathname || window.location.pathname) : (pathname || "/");
  const cleanPath = (rawPath || "").split("?")[0].replace(/\/$/, "") || "/";
  const isHomePage = cleanPath === "/";

  const isB2BActive = mounted && (cleanPath.startsWith("/b2b-wholesale") || cleanPath === "/b2b-wholesale");
  const isAboutActive = mounted && (cleanPath.startsWith("/about") || cleanPath === "/about");
  const isHomeActive = mounted && cleanPath === "/";
  const isProductsActive = mounted && cleanPath.startsWith("/products");
  const isStoreLocatorActive = mounted && (cleanPath.startsWith("/store-locator") || cleanPath === "/store-locator");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHomePage && !isScrolled
            ? "bg-transparent border-b border-transparent"
            : "bg-white/90 backdrop-blur-md border-b border-slate-200/60 shadow-sm"
        }`}
      >
        {/* Free Shipping Top Bar */}
        <div
          onClick={() => totalItems > 0 && setIsCartOpen(true)}
          className={`w-full bg-slate-900 text-white text-xs sm:text-sm font-semibold py-2 px-4 text-center relative overflow-hidden ${
            totalItems > 0 ? "cursor-pointer hover:bg-slate-800 transition-colors" : ""
          }`}
        >
          <div className="container mx-auto flex items-center justify-center gap-2 relative z-10">
            {totalItems === 0 ? (
              <>
                <Truck className="w-4 h-4 text-[#FF1D8E] shrink-0" />
                <span>
                  {language === "el"
                    ? `Δωρεάν μεταφορικά για παραγγελίες άνω των €${FREE_SHIPPING_THRESHOLD}`
                    : `Free shipping on orders over €${FREE_SHIPPING_THRESHOLD}`}
                </span>
              </>
            ) : remainingForFreeShipping === 0 ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-300 font-bold">
                  {language === "el"
                    ? "Κερδίσατε δωρεάν μεταφορικά!"
                    : "You've unlocked free shipping!"}
                </span>
              </>
            ) : (
              <>
                <Truck className="w-4 h-4 text-[#FF1D8E] shrink-0" />
                <span>
                  {language === "el" ? (
                    <>
                      Ακόμα <span className="text-[#FF1D8E] font-bold">€{remainingForFreeShipping.toFixed(2)}</span> για δωρεάν μεταφορικά!
                    </>
                  ) : (
                    <>
                      Add <span className="text-[#FF1D8E] font-bold">€{remainingForFreeShipping.toFixed(2)}</span> more for free shipping!
                    </>
                  )}
                </span>
              </>
            )}
          </div>
          {totalItems > 0 && (
            <div
              className={`absolute bottom-0 left-0 h-[2px] transition-all duration-500 ${
                remainingForFreeShipping === 0 ? "bg-emerald-400" : "bg-[#FF1D8E]"
              }`}
              style={{ width: `${freeShippingProgress}%` }}
            />
          )}
        </div>

        <div className="container mx-auto flex items-center justify-between py-3 px-4 md:px-8">
          
          {/* Left: Mobile Menu Toggle & Brand Logo */}
          <div className="flex items-center gap-3 md:gap-10">
            {/* Mobile Hamburger Toggle Button (Mobile Only) */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Mobile Menu"
              className="md:hidden p-2 rounded-full text-black hover:bg-black/10 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Brand Logo */}
            <Link href="/" className="flex items-center group select-none">
              <Image
                src="/logo2.png"
                alt="ELV8 Logo"
                width={96}
                height={79}
                className="h-14 md:h-16 w-auto object-contain drop-shadow-md transition-transform group-hover:scale-105"
                priority
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className={`text-sm font-black transition-all relative pb-1 ${
                  isHomeActive ? "!text-[#FF1D8E]" : "text-slate-900 hover:text-[#FF1D8E]"
                }`}
              >
                {t("nav.home")}
                {isHomeActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF1D8E] rounded-full" />
                )}
              </Link>
              <Link
                href="/products"
                className={`text-sm font-black transition-all relative pb-1 ${
                  isProductsActive ? "!text-[#FF1D8E]" : "text-slate-900 hover:text-[#FF1D8E]"
                }`}
              >
                {t("nav.products")}
                {isProductsActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF1D8E] rounded-full" />
                )}
              </Link>
              <Link
                href="/about"
                className={`text-sm font-black transition-all relative pb-1 ${
                  isAboutActive ? "!text-[#FF1D8E]" : "text-slate-900 hover:text-[#FF1D8E]"
                }`}
              >
                {t("nav.about")}
                {isAboutActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF1D8E] rounded-full" />
                )}
              </Link>
              <Link
                href="/store-locator"
                className={`text-sm font-black transition-all relative pb-1 ${
                  isStoreLocatorActive ? "!text-[#FF1D8E]" : "text-slate-900 hover:text-[#FF1D8E]"
                }`}
              >
                {t("nav.store_locator")}
                {isStoreLocatorActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF1D8E] rounded-full" />
                )}
              </Link>
              <Link
                href="/b2b-wholesale"
                className={`text-sm font-black transition-all relative pb-1 ${
                  isB2BActive ? "!text-[#FF1D8E]" : "text-slate-900 hover:text-[#FF1D8E]"
                }`}
              >
                {t("nav.b2b")}
                {isB2BActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF1D8E] rounded-full" />
                )}
              </Link>
            </nav>
          </div>

          {/* Right: Actions (Favorites, Cart & User Icons) */}
          <div className="flex items-center gap-1.5 md:gap-3 text-black">
            {/* Language Switcher */}
            <div className="hidden sm:flex items-center gap-0.5 border border-slate-200 rounded-full p-0.5 bg-slate-50/50 text-[9px] font-black font-body select-none">
              <button
                onClick={() => setLanguage("el")}
                className={`px-2 py-0.5 rounded-full transition-all ${
                  language === "el" ? "bg-black text-white" : "text-slate-500 hover:text-black"
                }`}
              >
                EL
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-0.5 rounded-full transition-all ${
                  language === "en" ? "bg-black text-white" : "text-slate-500 hover:text-black"
                }`}
              >
                EN
              </button>
            </div>
            {/* Favorites Icon Button */}
            <Link
              href="/favorites"
              aria-label="Favorites"
              className="relative p-2 rounded-full hover:bg-black/10 transition-colors"
            >
              <Heart className="w-6 h-6 text-black" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF1D8E] text-white font-black text-[10px] rounded-full flex items-center justify-center shadow-md">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Cart Icon Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative p-2 rounded-full hover:bg-black/10 transition-colors"
            >
              <ShoppingBag className="w-6 h-6 text-black" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white font-black text-[10px] rounded-full flex items-center justify-center shadow-md">
                  {totalItems}
                </span>
              )}
            </button>

            {/* User Icon Button */}
            <Link 
              href="/account" 
              aria-label="Account" 
              className="p-2 rounded-full hover:bg-black/10 transition-colors"
            >
              <User className="w-6 h-6 text-black" />
            </Link>
          </div>

        </div>
      </header>

      {/* Mobile Slide-Over Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
          />

          {/* Drawer Container (Pure White & Solid Black Accents) */}
          <div className="fixed inset-y-0 left-0 w-[80%] max-w-sm bg-white text-black p-6 shadow-2xl flex flex-col justify-between z-50 animate-in slide-in-from-left duration-300 border-r border-slate-200">
            
            {/* Drawer Top Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <Link 
                  href="/" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center select-none"
                >
                  <Image
                    src="/logo2.png"
                    alt="ELV8 Logo"
                    width={50}
                    height={50}
                    className="w-12 h-12 object-contain drop-shadow-md"
                    priority
                  />
                </Link>
                <div className="flex items-center gap-3">
                  {/* Mobile Language Switcher */}
                  <div className="flex items-center gap-0.5 border border-slate-200 rounded-full p-0.5 bg-slate-50/50 text-[9px] font-black font-body select-none">
                    <button
                      onClick={() => setLanguage("el")}
                      className={`px-2 py-0.5 rounded-full transition-all ${
                        language === "el" ? "bg-black text-white" : "text-slate-500 hover:text-black"
                      }`}
                    >
                      EL
                    </button>
                    <button
                      onClick={() => setLanguage("en")}
                      className={`px-2 py-0.5 rounded-full transition-all ${
                        language === "en" ? "bg-black text-white" : "text-slate-500 hover:text-black"
                      }`}
                    >
                      EN
                    </button>
                  </div>

                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close Mobile Menu"
                    className="p-2 rounded-full bg-slate-100 text-black hover:bg-slate-200 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Navigation Links List */}
              <nav className="mt-8 flex flex-col gap-3">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between p-3.5 rounded-2xl font-extrabold text-base transition-all ${
                        isActive
                          ? "bg-black text-white pl-5 shadow-md"
                          : "text-black hover:bg-slate-100"
                      }`}
                    >
                      <span>
                        {link.href === "/" ? t("nav.home") :
                         link.href === "/products" ? t("nav.products") :
                         link.href === "/about" ? t("nav.about") :
                         link.href === "/store-locator" ? t("nav.store_locator") :
                         link.href === "/b2b-wholesale" ? t("nav.b2b") : link.label}
                      </span>
                      <ArrowRight className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400"}`} />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-6 border-t border-slate-100">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="w-full bg-black text-white py-4 rounded-full font-black text-base flex items-center justify-center gap-2 shadow-xl hover:bg-slate-900 transition-colors"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                <span>{t("nav.view_cart")} ({totalItems})</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
