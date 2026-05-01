import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TextPlugin } from 'gsap/TextPlugin'

gsap.registerPlugin(ScrollTrigger, TextPlugin)

const menuItems = [
  {
    name: 'Croissant au Beurre',
    desc: 'Flaky, buttery layers with a golden crust',
    price: '$4.50',
    image: '/assets/mae-mu-unsplash-croissant.webp',
  },
  {
    name: 'Pain au Chocolat',
    desc: 'Dark chocolate nestled in laminated dough',
    price: '$5.00',
    image: '/assets/vicky-nguyen-XDS-YmjUUvY-unsplash.webp',
  },
  {
    name: 'Macarons',
    desc: 'Your choice of pistachio, raspberry, or vanilla bean',
    price: '$12.00',
    emoji: '🧁',
    image: '/assets/chelsea-audibert-unsplash-macaron.webp',
  },
  {
    name: 'Tarte aux Fraises',
    desc: 'Vanilla cream on crisp pâte sucrée',
    price: '$8.00',
    image: '/assets/laurene-gicquel-unsplash-tart.webp',
  },
  {
    name: 'Éclair au Café',
    desc: 'Choux pastry with espresso crème pâtissière',
    price: '$6.00',
    image: '/assets/diliara-garifullina-b6p2EMtKj2Y-unsplash.webp',
  },
  {
    name: 'Madeleine',
    desc: 'Classic shell-shaped cake with a hint of lemon zest',
    price: '$5.50',
    image: '/assets/natalie-behn-unsplash-madeline.webp',
  },
]

const testimonials = [
  {
    text: 'The croissants are worth waking up at 7am for. Truly the best in the city.',
    author: 'Sophie L.',
  },
  {
    text: "Their sourdough has ruined every other bread for me. I wouldn\u2019t have it any other way.",
    author: 'Marcus T.',
  },
  {
    text: 'Every visit feels like a little escape to Paris. The pastries are sublime.',
    author: 'Amara K.',
  },
]

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroSubRef = useRef<HTMLParagraphElement>(null)
  const heroCTARef = useRef<HTMLDivElement>(null)
  const floatersRef = useRef<(HTMLDivElement | null)[]>([])
  const menuCardsRef = useRef<(HTMLDivElement | null)[]>([])
  const aboutImgRef = useRef<HTMLDivElement>(null)
  const aboutTextRef = useRef<HTMLDivElement>(null)
  const testimonialsRef = useRef<(HTMLDivElement | null)[]>([])
  const navRef = useRef<HTMLElement>(null)
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const steamRef = useRef<(HTMLDivElement | null)[]>([])

  const [coords, setCoords] = useState({ x: 0, y: 0 })

    const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    // clientX/Y provide the position relative to the viewport
    setCoords({
      x: event.clientX,
      y: event.clientY
    });
  };

        // ── Hero title move with cursor ────────────────────────────────────
      // it is messing with the floating particles animation
      const titleX = gsap.quickTo(heroTitleRef.current, "x", { ease: "power3" });
      const titleY = gsap.quickTo(heroTitleRef.current, "y", { ease: "power3" });
      titleX(gsap.utils.interpolate(-15, 15, coords.x / window.innerWidth));
      titleY(gsap.utils.interpolate(-15, 15, coords.y / window.innerHeight));

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Nav fade in ──────────────────────────────────────────
      gsap.from(navRef.current, {
        y: -60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      // ── Hero text stagger ────────────────────────────────────
      // gsap.from(heroTitleRef.current, {
      //   y: 80,
      //   opacity: 0,
      //   duration: 1.1,
      //   ease: 'power4.out',
      //   delay: 0.3,
      // })

      gsap.from(heroSubRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.7,
      })

      gsap.from(heroCTARef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 1.0,
      })

      // ── Floating particles ───────────────────────────────────
      floatersRef.current.forEach((el, i) => {
        if (!el) return
        gsap.to(el, {
          y: `random(-30, 30)`,
          x: `random(-20, 20)`,
          rotation: `random(-15, 15)`,
          duration: `random(3, 6)`,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.4,
        })
      })

      // ── Steam animations ─────────────────────────────────────
      steamRef.current.forEach((el, i) => {
        if (!el) return
        gsap.to(el, {
          y: -40,
          opacity: 0,
          scaleX: 1.4,
          duration: 2,
          repeat: -1,
          ease: 'power1.out',
          delay: i * 0.5,
        })
      })

      // ── Menu cards scroll reveal ─────────────────────────────
      menuCardsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          y: 60,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          delay: (i % 3) * 0.12,
        })
      })

      // ── About section parallax ───────────────────────────────
      gsap.from(aboutImgRef.current, {
        scrollTrigger: {
          trigger: aboutImgRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        x: -80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })

      gsap.from(aboutTextRef.current, {
        scrollTrigger: {
          trigger: aboutTextRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        x: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })

      // ── Counter animation ────────────────────────────────────
      const targets = [
        { ref: counterRefs.current[0], end: 18 },
        { ref: counterRefs.current[1], end: 3200 },
        { ref: counterRefs.current[2], end: 47 },
      ]
      targets.forEach(({ ref, end }) => {
        if (!ref) return
        const obj = { val: 0 }
        gsap.to(obj, {
          scrollTrigger: {
            trigger: ref,
            start: 'top 85%',
          },
          val: end,
          duration: 2,
          ease: 'power1.inOut',
          onUpdate() {
            ref.textContent = Math.round(obj.val).toLocaleString()
          },
        })
      })

      // ── Testimonials stagger ─────────────────────────────────
      testimonialsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
          scale: 0.85,
          opacity: 0,
          duration: 0.7,
          ease: 'back.out(1.4)',
          delay: i * 0.15,
        })
      })

      // ── Horizontal scroll hint for hero ─────────────────────
      gsap.to('.scroll-indicator', {
        y: 12,
        repeat: -1,
        yoyo: true,
        duration: 0.9,
        ease: 'power1.inOut',
      })
    })

    return () => ctx.revert()
  }, [])

  // Card hover ripple
  const handleCardEnter = (el: HTMLDivElement | null) => {
    if (!el) return
    gsap.to(el, { scale: 1.04, y: -6, duration: 0.3, ease: 'power2.out' })
  }
  const handleCardLeave = (el: HTMLDivElement | null) => {
    if (!el) return
    gsap.to(el, { scale: 1, y: 0, duration: 0.3, ease: 'power2.inOut' })
  }

  return (
    <div className="min-h-screen">
      {/* ── NAV ──────────────────────────────────────────────── */}
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 backdrop-blur-md bg-cream-50/80 border-b border-cream-200"
      >
        <span className="font-serif text-xl font-bold text-brown-800 tracking-wide">
          La Maison Dorée
        </span>
        <ul className="hidden md:flex gap-8 text-sm font-medium text-brown-700">
          {['Menu', 'About', 'Reviews', 'Visit Us'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="hover:text-gold-500 transition-colors duration-200"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <button className="text-sm bg-brown-800 text-cream-50 px-5 py-2 rounded-full hover:bg-brown-700 transition-colors duration-200 font-medium">
          Order Online
        </button>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        onPointerMove={handlePointerMove}
        className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6"
        style={{
          backgroundImage: "url('/assets/conor-brown-unsplash.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        
      >
        {/* Floating decorative elements */}
        {/* {['🥐', '🍞', '🌸', '✨', '🧁', '☕', '🍓'].map((emoji, i) => (
          <div
            key={i}
            ref={(el) => { floatersRef.current[i] = el }}
            className="absolute text-3xl select-none pointer-events-none opacity-40"
            style={{
              top: `${10 + Math.random() * 75}%`,
              left: `${5 + Math.random() * 85}%`,
            }}
          >
            {emoji}
          </div>
        ))} */}

        <p className="text-brown-900 uppercase tracking-[0.3em] text-xs font-medium mb-4">
          Artisan Bakery · Est. 2006
        </p>
        <h1
          ref={heroTitleRef}
          className="font-serif text-6xl md:text-8xl font-bold text-brown-900 leading-tight text-shadow mb-6"
        >
          Baked with
          <br />
          <span className="italic text-cream-100">Love & Flour</span>
        </h1>
        <p
          ref={heroSubRef}
          className="text-cream-50 text-lg md:text-xl max-w-xl leading-relaxed mb-10"
        >
          Hand-crafted pastries and breads made fresh each morning from the
          finest local ingredients. Paris-trained. Neighbourhood-made.
        </p>
        <div ref={heroCTARef} className="flex gap-4 flex-wrap justify-center">
          <a
            href="#menu"
            className="bg-brown-800 text-cream-50 px-8 py-3.5 rounded-full font-medium hover:bg-brown-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Browse Menu
          </a>
          <a
            href="#about"
            className="border-2 border-brown-800 text-brown-800 px-8 py-3.5 rounded-full font-medium hover:bg-brown-800 hover:text-cream-50 transition-all duration-200"
          >
            Our Story
          </a>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="bg-brown-800 text-cream-50 py-16 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          {[
            { label: 'Years Baking', suffix: '' },
            { label: 'Happy Customers', suffix: '+' },
            { label: 'Recipes Mastered', suffix: '' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="font-serif text-5xl font-bold text-gold-400">
                <span ref={(el) => { counterRefs.current[i] = el }}>
                  {[18, 3200, 47][i]}
                </span>
                {stat.suffix}
              </p>
              <p className="text-cream-200 mt-2 text-sm tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MENU ─────────────────────────────────────────────── */}
      <section id="menu" className="py-24 px-6 bg-cream-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-gold-500 uppercase tracking-[0.3em] text-xs font-medium mb-3">
            Fresh Daily
          </p>
          <h2 className="font-serif text-5xl font-bold text-center text-brown-900 mb-16">
            Our Specialities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item, i) => (
              <div
                key={i}
                ref={(el) => { menuCardsRef.current[i] = el }}
                onMouseEnter={() => handleCardEnter(menuCardsRef.current[i])}
                onMouseLeave={() => handleCardLeave(menuCardsRef.current[i])}
                className="bg-white rounded-2xl p-6 shadow-md border border-cream-200 cursor-default"
                        style={{
          backgroundImage: `url(${item.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
              >                
                <h3 className="font-serif text-xl font-semibold text-cream-50 mb-1">
                  {item.name}
                </h3>
                <p className="text-cream-300 text-sm leading-relaxed mb-4">
                  {item.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gold-500 font-semibold text-lg">
                    {item.price}
                  </span>
                  <button className="text-xs bg-cream-100 text-brown-800 px-4 py-1.5 rounded-full hover:bg-brown-800 hover:text-cream-50 transition-all duration-200">
                    Add to order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────── */}
      <section
        id="about"
        className="py-24 px-6"
        style={{ background: 'linear-gradient(135deg, #faf3e0, #f5e6c0)' }}
      >
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Illustration / oven visual */}
          <div
            ref={aboutImgRef}
            className="relative flex items-center justify-center rounded-3xl overflow-hidden h-96"
            style={{ background: 'linear-gradient(135deg, #4e2d10, #6b3f1c)' }}
          >
            <div className="text-center text-cream-50">
              <div className="text-8xl mb-4">🥖</div>
              <p className="font-serif text-2xl italic opacity-80">
                "Fresh from the oven"
              </p>
              {/* Steam */}
              <div className="flex gap-3 justify-center mt-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    ref={(el) => { steamRef.current[i] = el }}
                    className="w-1 h-8 rounded-full bg-cream-100 opacity-60"
                  />
                ))}
              </div>
            </div>
          </div>

          <div ref={aboutTextRef}>
            <p className="text-gold-500 uppercase tracking-[0.3em] text-xs font-medium mb-3">
              Our Story
            </p>
            <h2 className="font-serif text-4xl font-bold text-brown-900 leading-tight mb-6">
              Tradition baked
              <br />
              <span className="italic text-gold-500">into every crumb</span>
            </h2>
            <p className="text-brown-700 leading-relaxed mb-4">
              La Maison Dorée was founded in 2006 by Marie-Claire Fontaine, who
              trained under three-starred pastry chefs in Lyon before bringing
              her craft home. We use only stone-ground flour, cultured butter,
              and seasonal fruit sourced within 50 miles.
            </p>
            <p className="text-brown-700 leading-relaxed mb-8">
              Every loaf begins the night before. Every pastry is laminated by
              hand. We believe the best things take time — and taste like it.
            </p>
            <div className="flex gap-6">
              <div className="border-l-2 border-gold-400 pl-4">
                <p className="font-serif text-3xl font-bold text-brown-900">4am</p>
                <p className="text-sm text-brown-700">First batch in the oven</p>
              </div>
              <div className="border-l-2 border-gold-400 pl-4">
                <p className="font-serif text-3xl font-bold text-brown-900">7am</p>
                <p className="text-sm text-brown-700">Doors open daily</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────── */}
      <section id="reviews" className="py-24 px-6 bg-cream-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-gold-500 uppercase tracking-[0.3em] text-xs font-medium mb-3">
            Kind Words
          </p>
          <h2 className="font-serif text-5xl font-bold text-center text-brown-900 mb-16">
            What Guests Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                ref={(el) => { testimonialsRef.current[i] = el }}
                className="bg-white rounded-2xl p-8 shadow-md border border-cream-200"
              >
                <div className="text-gold-400 text-3xl mb-4">"</div>
                <p className="text-brown-700 leading-relaxed italic mb-6">
                  {t.text}
                </p>
                <p className="font-semibold text-brown-900 text-sm">
                  — {t.author}
                </p>
                <div className="flex gap-1 mt-2">
                  {Array(5)
                    .fill(0)
                    .map((_, j) => (
                      <span key={j} className="text-gold-400 text-sm">
                        ★
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISIT ────────────────────────────────────────────── */}
      <section
        id="visit-us"
        className="py-24 px-6 bg-brown-900 text-cream-50 text-center"
      >
        <p className="text-gold-400 uppercase tracking-[0.3em] text-xs font-medium mb-3">
          Come See Us
        </p>
        <h2 className="font-serif text-5xl font-bold mb-6">
          Find Your Daily Bread
        </h2>
        <p className="text-cream-200 max-w-md mx-auto mb-10 leading-relaxed">
          We're tucked into the corner of Elm & 4th. Look for the golden
          awning and the smell of fresh croissants drifting down the block.
        </p>
        <div className="flex flex-wrap justify-center gap-12 mb-12">
          <div>
            <p className="text-gold-400 font-semibold mb-1">Hours</p>
            <p className="text-cream-200 text-sm">Mon–Fri: 7am – 6pm</p>
            <p className="text-cream-200 text-sm">Sat–Sun: 8am – 4pm</p>
          </div>
          <div>
            <p className="text-gold-400 font-semibold mb-1">Location</p>
            <p className="text-cream-200 text-sm">142 Elm Street</p>
            <p className="text-cream-200 text-sm">Portland, OR 97201</p>
          </div>
          <div>
            <p className="text-gold-400 font-semibold mb-1">Contact</p>
            <p className="text-cream-200 text-sm">hello@lamaisondoree.com</p>
            <p className="text-cream-200 text-sm">(503) 555-0192</p>
          </div>
        </div>
        <button className="bg-gold-400 text-brown-900 px-8 py-3.5 rounded-full font-semibold hover:bg-gold-500 transition-colors duration-200 shadow-lg">
          Get Directions
        </button>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="bg-brown-900 border-t border-brown-800 py-8 px-6 text-center">
        <p className="text-cream-200/50 text-sm">
          © 2024 La Maison Dorée · All rights reserved ·{' '}
          <span className="text-gold-400">Made with flour & love</span>
        </p>
      </footer>
    </div>
  )
}
