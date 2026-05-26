"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Menu,
  Phone,
  Quote,
  Scissors,
  Sparkles,
  Star,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const services = [
  {
    title: "Classic Cut",
    desc: "Klasyczne strzyżenie dopasowane do kształtu twarzy i stylu klienta.",
    price: "80 zł",
  },
  {
    title: "Skin Fade",
    desc: "Czyste przejście, mocny kontur i wykończenie na najwyższym poziomie.",
    price: "100 zł",
  },
  {
    title: "Beard Ritual",
    desc: "Modelowanie brody, kontur, pielęgnacja i gorący ręcznik.",
    price: "70 zł",
  },
  {
    title: "Hair & Beard",
    desc: "Pełny pakiet dla włosów i brody z końcową stylizacją.",
    price: "150 zł",
  },
];

const haircuts = [
  {
    name: "Textured Crop",
    image:
      "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Low Fade",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Classic Pompadour",
    image:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Beard Shape",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
  },
];

const barbers = [
  {
    name: "Adam",
    role: "Fade Specialist",
    image:
      "https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Maks",
    role: "Beard Master",
    image:
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=700&q=80",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f3eadf] text-[#231914]">
      {/* NAV */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-[#231914]/10 bg-[#f3eadf]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="text-xl font-black tracking-tight sm:text-2xl">
            OLD TOWN BARBER
          </a>

          <div className="hidden items-center gap-8 text-xs font-black uppercase tracking-[0.2em] text-[#231914]/70 lg:flex">
            <a href="#uslugi" className="hover:text-[#8b4f2f]">
              Usługi
            </a>
            <a href="#fryzury" className="hover:text-[#8b4f2f]">
              Fryzury
            </a>
            <a href="#team" className="hover:text-[#8b4f2f]">
              Team
            </a>
            <a href="#kontakt" className="hover:text-[#8b4f2f]">
              Kontakt
            </a>
          </div>

          <a
            href="#kontakt"
            className="hidden rounded-full bg-[#8b4f2f] px-5 py-3 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-[#8b4f2f]/20 transition hover:-translate-y-0.5 hover:bg-[#6f3d22] sm:block"
          >
            Rezerwacja
          </a>

          <Menu className="block lg:hidden" />
        </div>
      </nav>

      {/* HERO */}
      <section className="relative px-4 pb-16 pt-28 sm:px-6 lg:pb-24 lg:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,#d7a86e66,transparent_34%),radial-gradient(circle_at_90%_20%,#8b4f2f33,transparent_28%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8b4f2f]/20 bg-white/45 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-[#8b4f2f]">
              <Sparkles className="h-4 w-4" />
              Barber studio
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.92] tracking-[-0.08em] sm:text-7xl lg:text-8xl">
              Męski styl w klasycznym wydaniu.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#60483b] sm:text-lg">
              Klimatyczny szablon strony dla barbera z galerią fryzur,
              usługami, opiniami, zespołem i wygodnym kontaktem pod rezerwację.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#kontakt"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#231914] px-7 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:-translate-y-1"
              >
                Umów wizytę
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>

              <a
                href="#fryzury"
                className="inline-flex items-center justify-center rounded-full border border-[#231914]/20 bg-white/35 px-7 py-4 text-sm font-black uppercase tracking-widest transition hover:bg-white"
              >
                Zobacz fryzury
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["4.9", "ocena"],
                ["12k+", "klientów"],
                ["9 lat", "praktyki"],
              ].map(([num, label]) => (
                <div
                  key={label}
                  className="rounded-3xl border border-[#231914]/10 bg-white/40 p-4 text-center"
                >
                  <p className="text-2xl font-black">{num}</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#60483b]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -left-6 -top-6 hidden rounded-full bg-[#d7a86e] px-5 py-3 text-sm font-black uppercase tracking-widest text-[#231914] shadow-xl md:block">
              Since 2017
            </div>

            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1100&q=85"
              alt="Barber podczas strzyżenia klienta"
              className="h-[480px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[620px]"
            />

            <div className="absolute bottom-4 left-4 right-4 rounded-[1.5rem] bg-[#231914]/85 p-5 text-white backdrop-blur-lg">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#d7a86e]">
                Premium care
              </p>
              <p className="mt-2 text-2xl font-black">
                Strzyżenie, broda, stylizacja.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="uslugi" className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#8b4f2f]">
              Usługi
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
              Wszystko, czego potrzebuje nowoczesny gentleman.
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -8 }}
                className="rounded-[2rem] border border-[#231914]/10 bg-[#fffaf3] p-6 shadow-sm"
              >
                <Scissors className="mb-8 h-9 w-9 text-[#8b4f2f]" />
                <h3 className="text-2xl font-black">{service.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-7 text-[#60483b]">
                  {service.desc}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[#231914]/10 pt-5">
                  <span className="text-xs font-black uppercase tracking-widest text-[#60483b]">
                    Od
                  </span>
                  <span className="text-2xl font-black text-[#8b4f2f]">
                    {service.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HAIRCUTS */}
      <section id="fryzury" className="bg-[#231914] px-4 py-16 text-white sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-[#d7a86e]">
                Galeria fryzur
              </p>
              <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-[-0.06em] sm:text-6xl">
                Inspiracje, które klient może wybrać przed wizytą.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/60">
              Sekcja idealna pod portfolio barbera, zdjęcia realizacji i
              pokazanie stylu salonu.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {haircuts.map((cut, index) => (
              <motion.div
                key={cut.name}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08 }}
                className="group overflow-hidden rounded-[2rem] bg-white/10"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={cut.image}
                    alt={cut.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-2xl font-black">{cut.name}</p>
                    <p className="mt-1 text-sm text-white/65">
                      Popularny wybór klientów
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.img
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=85"
            alt="Wnętrze barber shopu"
            className="h-[420px] w-full rounded-[2rem] object-cover shadow-xl lg:h-[560px]"
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-[2rem] bg-[#fffaf3] p-7 shadow-sm sm:p-10"
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#8b4f2f]">
              Atmosfera
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
              Nie tylko fryzura. Cały rytuał.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#60483b]">
              Strona sprzedaje klimat salonu: zapach kosmetyków, dokładność,
              komfort i poczucie, że klient trafia do miejsca z charakterem.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Gorący ręcznik",
                "Profesjonalne kosmetyki",
                "Indywidualna konsultacja",
                "Finalna stylizacja",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#8b4f2f]" />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#8b4f2f]">
            Team
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
            Barberzy z charakterem.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {barbers.map((barber) => (
              <motion.div
                key={barber.name}
                whileHover={{ y: -8 }}
                className="grid overflow-hidden rounded-[2rem] bg-[#fffaf3] shadow-sm sm:grid-cols-[0.9fr_1.1fr]"
              >
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="h-80 w-full object-cover sm:h-full"
                />
                <div className="flex flex-col justify-center p-7">
                  <p className="text-sm font-black uppercase tracking-[0.25em] text-[#8b4f2f]">
                    {barber.role}
                  </p>
                  <h3 className="mt-2 text-4xl font-black">{barber.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#60483b]">
                    Specjalista od dopasowania fryzury do stylu życia klienta.
                    Łączy technikę z luźną atmosferą przy fotelu.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEW */}
      <section className="bg-[#efe0cf] px-4 py-16 sm:px-6 lg:py-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto max-w-4xl text-center"
        >
          <Quote className="mx-auto mb-6 h-12 w-12 text-[#8b4f2f]" />
          <p className="text-3xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
            „Najlepszy barber w mieście. Świetny klimat, dokładne cięcie i
            efekt, który trzyma się przez tygodnie.”
          </p>
          <div className="mt-6 flex justify-center gap-1 text-[#8b4f2f]">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star key={item} className="h-6 w-6 fill-current" />
            ))}
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#231914] text-white shadow-2xl lg:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-14">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#d7a86e]">
              Rezerwacja
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
              Zarezerwuj swój termin.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
              Podmień numer telefonu, adres, godziny i social media pod klienta.
              Sekcja jest gotowa pod kontakt albo formularz rezerwacyjny.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                [Phone, "+48 000 000 000"],
                [MapPin, "Łódź, ul. Barber Street 12"],
                [Clock3, "Pon-Sob: 9:00 - 20:00"],
                [CalendarDays, "Rezerwacja online dostępna 24/7"],
              ].map(([Icon, text]: any) => (
                <div
                  key={text}
                  className="flex items-center gap-4 rounded-2xl bg-white/10 p-4"
                >
                  <Icon className="h-6 w-6 text-[#d7a86e]" />
                  <span className="font-bold">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=1000&q=85"
            alt="Narzędzia barbera"
            className="h-96 w-full object-cover lg:h-full"
          />
        </div>
      </section>

      <footer className="border-t border-[#231914]/10 px-4 py-8 text-center text-xs font-black uppercase tracking-[0.25em] text-[#60483b]">
        © 2026 Old Town Barber — szablon strony dla barbera
      </footer>
    </main>
  );
}
