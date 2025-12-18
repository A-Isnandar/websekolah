import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import {
  FaBarsStaggered,
  FaXmark,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaArrowRight,
  FaArrowLeft,
  FaArrowDown,
  FaQuoteLeft,
} from 'react-icons/fa6';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

gsap.registerPlugin(ScrollTrigger);

// --- COMPONENTS ---

const Navbar = ({ toggleMenu }) => (
  <nav className="fixed w-full top-0 z-50 px-6 py-4 mix-blend-difference text-white">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <a
        href="#"
        className="font-display font-bold text-2xl tracking-tighter hoverable"
      >
        YADIKA<span className="text-primary">.</span>
      </a>
      <div className="hidden md:flex gap-10 font-sans text-sm tracking-widest uppercase">
        {['Home', 'Filosofi', 'Profil', 'PPDB', 'Berita'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="nav-link relative hoverable"
          >
            {item}
          </a>
        ))}
      </div>
      <button className="md:hidden text-2xl hoverable" onClick={toggleMenu}>
        <FaBarsStaggered />
      </button>
    </div>
  </nav>
);

const MobileMenu = ({ isOpen, closeMenu }) => (
  <div
    className={`fixed inset-0 bg-dark z-40 transform transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] flex items-center justify-center ${
      isOpen ? 'translate-x-0' : 'translate-x-full'
    }`}
  >
    <div className="flex flex-col gap-6 text-center font-display text-4xl md:text-5xl font-bold">
      {['Home', 'Filosofi', 'Profil', 'PPDB'].map((item, idx) => (
        <a
          key={idx}
          href={`#${item.toLowerCase()}`}
          onClick={closeMenu}
          className="mobile-link overflow-hidden block"
        >
          <span
            className={`block transition-transform duration-500 ${
              isOpen ? 'translate-y-0' : 'translate-y-full'
            }`}
          >
            {item}
          </span>
        </a>
      ))}
    </div>
    <button className="absolute top-6 right-6 text-2xl" onClick={closeMenu}>
      <FaXmark />
    </button>
  </div>
);

const Hero = () => (
  <section
    id="home"
    className="relative h-screen flex items-center justify-center overflow-hidden"
  >
    <div className="absolute inset-0 z-0 scale-110" id="hero-bg">
      <img
        src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2686"
        alt="School"
        className="w-full h-full object-cover opacity-40 grayscale contrast-125"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
    </div>
    <div className="relative z-10 text-center px-4 max-w-5xl">
      <p className="font-sans text-primary tracking-[0.3em] uppercase mb-4 text-sm overflow-hidden">
        <span className="hero-anim block translate-y-full">
          Kabupaten Tangerang
        </span>
      </p>
      <h1 className="font-display text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-6">
        <div className="overflow-hidden">
          <span className="hero-anim block translate-y-full">SMA YADIKA</span>
        </div>
        <div className="overflow-hidden">
          <span className="hero-anim block translate-y-full text-outline hover:text-white transition-colors duration-500">
            SEPULUH
          </span>
        </div>
      </h1>
      <p className="font-sans text-gray-400 max-w-lg mx-auto overflow-hidden">
        <span className="hero-anim block translate-y-full delay-100">
          Membentuk Generasi Unggul, Berkarakter, dan Berdaya Saing Global.
        </span>
      </p>
    </div>
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
      <FaArrowDown className="text-white/50" />
    </div>
  </section>
);

const Philosophy = () => (
  <section
    id="filosofi"
    className="py-32 px-6 bg-dark relative overflow-hidden"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className="relative h-[60vh] overflow-hidden group">
        <div className="absolute inset-0 bg-primary mix-blend-color z-10 opacity-0 group-hover:opacity-20 transition-opacity"></div>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Tan_Malaka_from_Dari_Pendjara_ke_Pendjara_III.jpg/499px-Tan_Malaka_from_Dari_Pendjara_ke_Pendjara_III.jpg"
          alt="Tan Malaka"
          className="w-full h-full object-cover grayscale brightness-75 scale-110"
          id="tm-image"
        />
      </div>
      <div className="relative z-10">
        <FaQuoteLeft className="text-4xl text-primary mb-6 opacity-50" />
        <h2
          className="font-display text-3xl md:text-5xl font-bold leading-tight"
          id="tm-quote"
        >
          {/* Logic split text handled in useEffect */}
          "Tujuan pendidikan itu untuk mempertajam kecerdasan, memperkukuh
          kemauan serta memperhalus perasaan."
        </h2>
        <p className="mt-6 font-sans text-lg text-gray-400 font-light">
          — Tan Malaka
        </p>
      </div>
    </div>
  </section>
);

const LifeAtYadika = () => {
  return (
    <section id="profil" className="py-24 bg-dark border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-end">
        <div>
          <h2 className="font-display text-5xl font-bold mb-4">
            Life at <span className="text-primary">Yadika</span>
          </h2>
          <p className="text-gray-400 max-w-md">
            Sebuah lingkungan yang mendukung kreativitas, kedisiplinan, dan
            prestasi.
          </p>
        </div>
        <div className="flex gap-4 mt-6 md:mt-0">
          <button className="swiper-prev hoverable w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <FaArrowLeft />
          </button>
          <button className="swiper-next hoverable w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <FaArrowRight />
          </button>
        </div>
      </div>
      <div className="pl-6 md:pl-32 pb-12">
        <Swiper
          modules={[Navigation]}
          slidesPerView={'auto'}
          spaceBetween={30}
          navigation={{ nextEl: '.swiper-next', prevEl: '.swiper-prev' }}
          className="mySwiper"
        >
          {[
            {
              img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2670',
              title: 'Kegiatan Belajar',
            },
            {
              img: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=2574',
              title: 'Lab Komputer',
            },
            {
              img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2690',
              title: 'Basket & Futsal',
            },
            {
              img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2732',
              title: 'Pramuka',
            },
          ].map((item, idx) => (
            <SwiperSlide
              key={idx}
              style={{ width: '300px' }}
              className="md:w-[400px]"
            >
              <div className="relative aspect-[3/4] overflow-hidden group">
                <img
                  src={item.img}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black to-transparent w-full">
                  <h3 className="font-display text-xl">{item.title}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

const Majors = () => {
  const [activeImg, setActiveImg] = useState('');
  const [isHovering, setIsHovering] = useState(false);

  return (
    <section className="py-32 relative bg-dark z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <p className="text-primary tracking-widest uppercase mb-8">
          Program Keahlian
        </p>
        <div className="majors-container flex flex-col border-t border-gray-800">
          {[
            {
              name: 'IPA',
              sub: 'Science',
              img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2670',
            },
            {
              name: 'IPS',
              sub: 'Social',
              img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2670',
            },
            {
              name: 'TKJ',
              sub: 'Network Eng.',
              img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670',
            },
            {
              name: 'Akuntansi',
              sub: 'Accounting',
              img: 'https://images.unsplash.com/photo-1554224154-260327c00c4b?q=80&w=2670',
            },
          ].map((major) => (
            <div
              key={major.name}
              className="major-item hoverable group py-12 border-b border-gray-800 flex justify-between items-center cursor-pointer relative"
              onMouseEnter={() => {
                setActiveImg(major.img);
                setIsHovering(true);
              }}
              onMouseLeave={() => setIsHovering(false)}
            >
              <h3 className="font-display text-4xl md:text-7xl font-bold group-hover:translate-x-4 transition-transform duration-300">
                {major.name}
              </h3>
              <span className="text-gray-500 font-mono">{major.sub}</span>
            </div>
          ))}
        </div>
      </div>
      <img
        src={activeImg}
        alt=""
        className={`major-reveal-img ${isHovering ? 'active' : ''}`}
      />
    </section>
  );
};

const Timeline = () => (
  <section id="ppdb" className="py-32 bg-dark relative">
    <div className="max-w-4xl mx-auto px-6 text-center mb-20">
      <h2 className="font-display text-5xl font-bold mb-6">
        Alur <span className="text-outline text-white">Pendaftaran</span>
      </h2>
      <p className="text-gray-400">
        Bergabunglah bersama kami untuk masa depan yang gemilang.
      </p>
    </div>
    <div className="relative max-w-5xl mx-auto px-6">
      <div className="hidden md:block timeline-line" id="timelineLine"></div>
      <div className="space-y-24 relative">
        {/* Item 1 */}
        <div className="grid md:grid-cols-2 gap-8 items-center timeline-item opacity-0 translate-y-10">
          <div className="md:text-right">
            <h3 className="font-display text-3xl font-bold text-primary">
              01.
            </h3>
            <h4 className="text-xl font-bold mt-2">Registrasi Online</h4>
            <p className="text-gray-400 mt-2">
              Isi formulir pendaftaran melalui website.
            </p>
          </div>
          <div className="hidden md:block w-4 h-4 bg-primary rounded-full absolute left-1/2 -translate-x-1/2"></div>
          <div></div>
        </div>
        {/* Item 2 */}
        <div className="grid md:grid-cols-2 gap-8 items-center timeline-item opacity-0 translate-y-10">
          <div></div>
          <div className="hidden md:block w-4 h-4 bg-white rounded-full absolute left-1/2 -translate-x-1/2 border-4 border-dark"></div>
          <div className="md:text-left">
            <h3 className="font-display text-3xl font-bold text-white">02.</h3>
            <h4 className="text-xl font-bold mt-2">Verifikasi Berkas</h4>
            <p className="text-gray-400 mt-2">
              Membawa berkas fisik ke sekolah.
            </p>
          </div>
        </div>
        {/* Item 3 */}
        <div className="grid md:grid-cols-2 gap-8 items-center timeline-item opacity-0 translate-y-10">
          <div className="md:text-right">
            <h3 className="font-display text-3xl font-bold text-white">03.</h3>
            <h4 className="text-xl font-bold mt-2">Tes Seleksi</h4>
            <p className="text-gray-400 mt-2">
              Mengikuti tes potensi akademik.
            </p>
          </div>
          <div className="hidden md:block w-4 h-4 bg-white rounded-full absolute left-1/2 -translate-x-1/2 border-4 border-dark"></div>
          <div></div>
        </div>
      </div>
      <div className="mt-24 text-center">
        <a
          href="#"
          className="hoverable inline-block px-10 py-4 border border-primary text-primary font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300 text-lg"
        >
          Daftar Sekarang
        </a>
      </div>
    </div>
  </section>
);

const News = () => (
  <section id="berita" className="py-32 px-6 bg-[#0c0c0c]">
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16">
        <h2 className="font-display text-4xl md:text-6xl font-bold">
          Berita <br />
          <span className="text-gray-600">Terbaru</span>
        </h2>
        <a
          href="#"
          className="hidden md:block text-primary hover:text-white transition-colors"
        >
          Lihat Semua Arsip <FaArrowRight className="inline ml-2" />
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            cat: 'Akademik',
            date: '12 Des 2024',
            title: 'Yadika 10 Raih Juara Umum Olimpiade Sains',
            img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b955?q=80&w=2670',
          },
          {
            cat: 'Event',
            date: '10 Nov 2024',
            title: 'Pentas Seni Galaxy Memukau',
            img: 'https://images.unsplash.com/photo-1511632765486-a01980968a0c?q=80&w=2670',
          },
          {
            cat: 'Alumni',
            date: '05 Okt 2024',
            title: 'Alumni Berbagi: Sukses di Startup',
            img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2670',
          },
        ].map((news, i) => (
          <div
            key={i}
            className={`news-card group cursor-pointer ${
              i === 1 ? 'md:mt-12' : ''
            }`}
          >
            <div className="overflow-hidden aspect-video mb-6">
              <img
                src={news.img}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <span className="text-xs text-primary font-bold uppercase tracking-widest">
              {news.cat} • {news.date}
            </span>
            <h3 className="text-2xl font-bold mt-2 group-hover:text-primary transition-colors">
              {news.title}
            </h3>
            <div className="mt-4 w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <FaArrowRight className="-rotate-45 group-hover:rotate-0 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black py-20 px-6 border-t border-gray-900">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
      <div className="mb-10 md:mb-0">
        <h2 className="font-display text-4xl font-bold">SMA YADIKA 10</h2>
        <p className="text-gray-500 mt-2">Kabupaten Tangerang</p>
      </div>
      <div className="flex gap-8 text-2xl">
        <a href="#" className="hover:text-primary transition-colors hoverable">
          <FaInstagram />
        </a>
        <a href="#" className="hover:text-primary transition-colors hoverable">
          <FaYoutube />
        </a>
        <a href="#" className="hover:text-primary transition-colors hoverable">
          <FaTiktok />
        </a>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between text-gray-600 text-sm">
      <p>&copy; 2025 SMA Yadika 10. All Rights Reserved.</p>
      <p>Designed by AI Creative Dev.</p>
    </div>
  </footer>
);

// --- MAIN APP ---

function App() {
  const cursorRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // 1. Loader & Global Logic
  useEffect(() => {
    // Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Initial Animation Sequence
    const tl = gsap.timeline({
      onComplete: () => setLoading(false),
    });

    tl.to('.loader-bar', { width: '100%', duration: 1.5, ease: 'power2.inOut' })
      .to(
        '.loader-text',
        { y: 0, duration: 1, stagger: 0.1, ease: 'power4.out' },
        '-=1'
      )
      .to('.loader', {
        y: '-100%',
        duration: 1,
        ease: 'power4.inOut',
        delay: 0.5,
      })
      .to('.hero-anim', {
        y: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: 'power4.out',
      });
  }, []);

  // 2. ScrollTrigger Logic (Executes after loading done)
  useEffect(() => {
    if (loading) return; // Wait until loader finishes

    // Refresh ScrollTrigger to ensure positions are correct
    ScrollTrigger.refresh();

    // Hero Parallax
    gsap.to('#hero-bg', {
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      y: 200,
      scale: 1.2,
    });

    // Tan Malaka Quote Split & Animate
    const quoteElement = document.getElementById('tm-quote');
    if (quoteElement) {
      // Simple manual split text for React (to avoid extra library)
      const text = quoteElement.innerText;
      quoteElement.innerHTML = text
        .split(' ')
        .map(
          (word) =>
            `<span class='inline-block opacity-0 translate-y-4 quote-word'>${word}&nbsp;</span>`
        )
        .join('');

      gsap.to('.quote-word', {
        scrollTrigger: { trigger: '#filosofi', start: 'top 70%' },
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 1,
        ease: 'power3.out',
      });
    }

    // Tan Malaka Image
    gsap.to('#tm-image', {
      scrollTrigger: {
        trigger: '#filosofi',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
      y: -50,
    });

    // Timeline Line
    gsap.to('#timelineLine', {
      scrollTrigger: {
        trigger: '#ppdb',
        start: 'top 60%',
        end: 'bottom 80%',
        scrub: 1,
      },
      height: '100%',
      ease: 'none',
    });

    // Timeline Items
    gsap.utils.toArray('.timeline-item').forEach((item) => {
      gsap.to(item, {
        scrollTrigger: { trigger: item, start: 'top 80%' },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      });
    });

    // News Stagger
    gsap.from('.news-card', {
      scrollTrigger: { trigger: '#berita', start: 'top 70%' },
      y: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: 'power4.out',
    });
  }, [loading]);

  // 3. Cursor Logic
  useEffect(() => {
    const cursor = cursorRef.current;
    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', moveCursor);

    // Add hover logic using event delegation for dynamic elements
    const handleMouseOver = (e) => {
      if (e.target.closest('.hoverable')) cursor?.classList.add('hovered');
    };
    const handleMouseOut = (e) => {
      if (e.target.closest('.hoverable')) cursor?.classList.remove('hovered');
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div className="noise-overlay"></div>
      <div ref={cursorRef} className="cursor hidden md:block"></div>

      {/* LOADER */}
      <div className="loader" style={{ display: loading ? 'flex' : 'none' }}>
        {' '}
        {/* Keep in DOM for anim */}
        <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tighter text-white overflow-hidden">
          <span className="inline-block translate-y-full loader-text">
            YADIKA
          </span>
          <span className="inline-block translate-y-full loader-text text-primary">
            10
          </span>
        </h1>
        <div className="w-48 h-[1px] bg-gray-800 mt-4 overflow-hidden">
          <div className="h-full bg-white w-0 loader-bar"></div>
        </div>
      </div>

      <Navbar toggleMenu={() => setMenuOpen(true)} />
      <MobileMenu isOpen={menuOpen} closeMenu={() => setMenuOpen(false)} />

      <main>
        <Hero />
        <Philosophy />
        <LifeAtYadika />
        <Majors />
        <Timeline />
        <News />
        <Footer />
      </main>
    </>
  );
}

export default App;
