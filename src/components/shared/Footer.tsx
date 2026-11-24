/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Instagram, Facebook, Phone } from 'lucide-react';
import { imgProps } from '../../lib/imageOpt';
import { showCookiePreferences, trackContactClick } from '../../lib/tracking';

export default function Footer() {

  return (
    <footer className="bg-charcoal-900 text-cream-200 pt-16 pb-12 border-t border-amber-200/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Layout */}
        <div className="flex flex-col items-center text-center justify-center pb-12 border-b border-cream-100/5 space-y-6">
          
          {/* Brand details - Centered & Elegant */}
          <div className="space-y-4 max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-2">
              <img
                {...imgProps("https://bgumoxbjyuzc6ytp.public.blob.vercel-storage.com/shared/footerlogo.png", "128px")}
                width={128}
                height={42}
                alt="Kinga Miskolczi Footer Logo"
                className="h-[57.6px] sm:h-[76.8px] w-auto"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="text-xs text-cream-300 font-light leading-relaxed">
              EB-aranyérmes és háromszoros VB-ezüstérmes sminkmester, nemzetközi zsűritag és oktató.
            </p>
          </div>

          {/* Socials & Contact */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-cream-300 font-light">
            <a
              href="https://www.instagram.com/sminktetovalas_miskolczikinga/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-gold-300 transition-colors"
            >
              <Instagram className="w-4 h-4 text-gold-400 shrink-0" />
              <span>sminktetovalas_miskolczikinga</span>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100075798163564"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-gold-300 transition-colors"
            >
              <Facebook className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Kinga Miskolczi</span>
            </a>
            <a
              href="https://www.instagram.com/miskolczikinga_makeup_school/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-gold-300 transition-colors"
            >
              <Instagram className="w-4 h-4 text-gold-400 shrink-0" />
              <span>miskolczikinga_makeup_school</span>
            </a>
            <a
              href="https://www.facebook.com/Miskolczikingamakeupschool"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-gold-300 transition-colors"
            >
              <Facebook className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Miskolczi Kinga Makeup School</span>
            </a>
            <a
              href="tel:+36307094370"
              onClick={() => trackContactClick('phone')}
              className="flex items-center gap-2 hover:text-gold-300 transition-colors"
            >
              <Phone className="w-4 h-4 text-gold-400 shrink-0" />
              <span>+36 30 709 4370</span>
            </a>
          </div>

        </div>

        {/* Footer Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-[11px] font-mono text-cream-300">
          <p className="order-1 sm:order-1 sm:absolute sm:left-4 sm:lg:left-8">
            &copy; 2026 Hovorka-Miskolczi Kinga. Minden jog fenntartva.
          </p>

          <a
            href="/adatvedelem"
            target="_blank"
            rel="noopener noreferrer"
            className="order-2 hover:text-gold-300 transition-colors cursor-pointer"
          >
            Adatvédelmi Nyilatkozat
          </a>

          <a
            href="/aszf"
            target="_blank"
            rel="noopener noreferrer"
            className="order-2 hover:text-gold-300 transition-colors cursor-pointer"
          >
            ÁSZF
          </a>

          <a
            href="/elallas"
            target="_blank"
            rel="noopener noreferrer"
            className="order-2 hover:text-gold-300 transition-colors cursor-pointer"
          >
            Elállás a szerződéstől</a>

          <a
            href="/impresszum"
            target="_blank"
            rel="noopener noreferrer"
            className="order-2 hover:text-gold-300 transition-colors cursor-pointer"
          >
            Impresszum
          </a>

          <button
            type="button"
            onClick={showCookiePreferences}
            className="order-2 hover:text-gold-300 transition-colors cursor-pointer"
          >
            Süti beállítások
          </button>

          <div className="order-3 sm:order-3 sm:absolute sm:right-4 sm:lg:right-8 flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-gold-400 fill-gold-400" />
            <span>care by</span>
            <a
              href="https://norb.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-300 transition-colors underline"
            >
              Norb
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
