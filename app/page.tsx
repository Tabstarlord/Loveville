"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const pillarCards = [
  {
    image: "/image/Apartment1.png",
    title: "Connection",
    description: "Build real relationships in a joyful, safe environment.",
  },
  {
    image: "/image/Apartment2.png",
    title: "Culture",
    description: "Celebrate music, dance, and flavors from diverse communities.",
  },
  {
    image: "/image/Apartment3.png",
    title: "Play",
    description: "Outdoor games and activities for kids and adults.",
  },
  {
    image: "/image/Apartment4.png",
    title: "Opportunity",
    description: "Network with entrepreneurs and local brands in a curated space.",
  },
];

const audienceCards = [
  "/image/Card1.png",
  "/image/Card2.png",
  "/image/Card3.png",
  "/image/Card4.png",
  "/image/Card5.png",
  "/image/Card6.png",
  "/image/Card7.png",
];

const experienceCards = [
  {
    image: "/image/Experience1.png",
    title: "For families",
    description: "Stress-Free Fun for the Whole Family",
    href: "/families",
  },
  {
    image: "/image/Experience2.png",
    title: "For kids",
    description: "A Day Your Kids Will Talk About All Summer",
    href: "/kids",
  },
  {
    image: "/image/Experience3.png",
    title: "For adults",
    description: "Curated Moments to Relax, Connect, and Recharge",
    href: "/adults",
  },
  {
    image: "/image/Experience4.png",
    title: "For performances",
    description: "Live Entertainment, Magic, and Memorable Stage Moments",
    href: "/performance",
  },
  {
    image: "/image/Experience5.png",
    title: "For culture",
    description: "Discover Food, Music, and Stories from Every Corner",
    href: "/cultural",
  },
];

const desktopExperienceCards = [
  {
    image: "/image/Experience1.png",
    href: "/families",
    title: "For families",
    description: "Stress-Free Fun for the Whole Family",
    titleClassName: "normal-case",
    descriptionClassName: "max-w-[270px]",
  },
  {
    image: "/image/Experience2.png",
    href: "/kids",
    title: "For Kids",
    description: "A Day Your Kids Will Talk About All Summer.",
    titleClassName: "normal-case",
    descriptionClassName: "max-w-[270px]",
  },
  {
    image: "/image/Experience3.png",
    href: "/adults",
    title: "For Adults",
    description: "Bring Your Crew. Fun for Adults Too.",
    titleClassName: "normal-case",
    descriptionClassName: "max-w-[255px]",
  },
  {
    image: "/image/Experience4.png",
    href: "/performance",
    title: "PERFORMERS & ENTERTAINMENT",
    description: "Live Music, Magic, and Cultural Shows.",
    titleClassName: "uppercase max-w-[280px]",
    descriptionClassName: "max-w-[280px]",
  },
  {
    image: "/image/Experience5.png",
    href: "/cultural",
    title: "CULTURAL EXPERIENCE & FOOD ZONE",
    description: "Taste, Music & Fun From Around the World.",
    titleClassName: "uppercase max-w-[340px]",
    descriptionClassName: "max-w-[320px]",
  },
];

const characterGuides = [
  {
    image: "/image/Character1.png",
    alt: "Luma Love character illustration",
    name: "Luma Love",
    description: "Experience Reporter (shares fun & event updates)",
    titleColor: "text-[#E26983]",
    imageWidth: 150,
    imageHeight: 234,
    desktopImageWidth: 150,
    desktopImageHeight: 251,
    desktopImageClassName: "h-[350px] w-auto xl:h-[390px]",
    desktopDescription: "Experience Reporter (shares fun & event\nupdates)",
    desktopDescriptionClassName: "max-w-[560px]",
  },
  {
    image: "/image/Character2.png",
    alt: "Benny Benefit character illustration",
    name: "Benny Benefit",
    description: "Highlights perks, prizes & special opportunities",
    titleColor: "text-[#2892D2]",
    imageWidth: 150,
    imageHeight: 234,
    desktopImageWidth: 150,
    desktopImageHeight: 251,
    desktopImageClassName: "h-[350px] w-auto xl:h-[390px]",
    desktopDescription: "Highlights perks, prizes & special\nopportunities",
    desktopDescriptionClassName: "max-w-[560px]",
  },
  {
    image: "/image/Character3.png",
    alt: "Nora Network character illustration",
    name: "Nora Network",
    description: "Showcases networking & entrepreneur connections",
    titleColor: "text-[#7D498D]",
    imageWidth: 150,
    imageHeight: 234,
    desktopImageWidth: 150,
    desktopImageHeight: 251,
    desktopImageClassName: "h-[350px] w-auto xl:h-[390px]",
    desktopDescription:
      "Showcases networking & entrepreneur\nconnections",
    desktopDescriptionClassName: "max-w-[620px]",
  },
];


export default function Home() {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [activeAudienceCardIndex, setActiveAudienceCardIndex] = useState(0);
  const [activeDesktopAudienceCardIndex, setActiveDesktopAudienceCardIndex] =
    useState(0);
  const [activeExperienceCardIndex, setActiveExperienceCardIndex] = useState(0);
  const desktopAudiencePageCount = Math.max(1, audienceCards.length - 2);
  const touchStateRef = useRef({
    isSwiping: false,
    startX: 0,
    currentX: 0,
  });
  const audienceTouchStateRef = useRef({
    isSwiping: false,
    startX: 0,
    currentX: 0,
  });
  const experienceTouchStateRef = useRef({
    isSwiping: false,
    startX: 0,
    currentX: 0,
  });

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touchX = event.touches[0]?.clientX ?? 0;
    touchStateRef.current = {
      isSwiping: true,
      startX: touchX,
      currentX: touchX,
    };
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStateRef.current.isSwiping) {
      return;
    }

    touchStateRef.current.currentX = event.touches[0]?.clientX ?? 0;
  };

  const handleTouchEnd = () => {
    const { isSwiping, startX, currentX } = touchStateRef.current;

    if (!isSwiping) {
      return;
    }

    const swipeDistance = startX - currentX;
    const minimumSwipeDistance = 50;

    if (
      swipeDistance > minimumSwipeDistance &&
      activeCardIndex < pillarCards.length - 1
    ) {
      setActiveCardIndex((currentIndex) => currentIndex + 1);
    } else if (swipeDistance < -minimumSwipeDistance && activeCardIndex > 0) {
      setActiveCardIndex((currentIndex) => currentIndex - 1);
    }

    touchStateRef.current.isSwiping = false;
  };

  const handleAudienceTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touchX = event.touches[0]?.clientX ?? 0;
    audienceTouchStateRef.current = {
      isSwiping: true,
      startX: touchX,
      currentX: touchX,
    };
  };

  const handleAudienceTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!audienceTouchStateRef.current.isSwiping) {
      return;
    }

    audienceTouchStateRef.current.currentX = event.touches[0]?.clientX ?? 0;
  };

  const handleAudienceTouchEnd = () => {
    const { isSwiping, startX, currentX } = audienceTouchStateRef.current;

    if (!isSwiping) {
      return;
    }

    const swipeDistance = startX - currentX;
    const minimumSwipeDistance = 50;

    if (
      swipeDistance > minimumSwipeDistance &&
      activeAudienceCardIndex < audienceCards.length - 1
    ) {
      setActiveAudienceCardIndex((currentIndex) => currentIndex + 1);
    } else if (
      swipeDistance < -minimumSwipeDistance &&
      activeAudienceCardIndex > 0
    ) {
      setActiveAudienceCardIndex((currentIndex) => currentIndex - 1);
    }

    audienceTouchStateRef.current.isSwiping = false;
  };

  const goToPreviousAudienceCard = () => {
    setActiveAudienceCardIndex((currentIndex) => Math.max(0, currentIndex - 1));
  };

  const goToNextAudienceCard = () => {
    setActiveAudienceCardIndex((currentIndex) =>
      Math.min(audienceCards.length - 1, currentIndex + 1),
    );
  };

  const goToPreviousDesktopAudienceCard = () => {
    setActiveDesktopAudienceCardIndex((currentIndex) =>
      Math.max(0, currentIndex - 1),
    );
  };

  const goToNextDesktopAudienceCard = () => {
    setActiveDesktopAudienceCardIndex((currentIndex) =>
      Math.min(desktopAudiencePageCount - 1, currentIndex + 1),
    );
  };

  const handleExperienceTouchStart = (
    event: React.TouchEvent<HTMLDivElement>,
  ) => {
    const touchX = event.touches[0]?.clientX ?? 0;
    experienceTouchStateRef.current = {
      isSwiping: true,
      startX: touchX,
      currentX: touchX,
    };
  };

  const handleExperienceTouchMove = (
    event: React.TouchEvent<HTMLDivElement>,
  ) => {
    if (!experienceTouchStateRef.current.isSwiping) {
      return;
    }

    experienceTouchStateRef.current.currentX = event.touches[0]?.clientX ?? 0;
  };

  const handleExperienceTouchEnd = () => {
    const { isSwiping, startX, currentX } = experienceTouchStateRef.current;

    if (!isSwiping) {
      return;
    }

    const swipeDistance = startX - currentX;
    const minimumSwipeDistance = 50;

    if (
      swipeDistance > minimumSwipeDistance &&
      activeExperienceCardIndex < experienceCards.length - 1
    ) {
      setActiveExperienceCardIndex((currentIndex) => currentIndex + 1);
    } else if (
      swipeDistance < -minimumSwipeDistance &&
      activeExperienceCardIndex > 0
    ) {
      setActiveExperienceCardIndex((currentIndex) => currentIndex - 1);
    }

    experienceTouchStateRef.current.isSwiping = false;
  };

  return (
    <>
      <Navbar />

      <main>
        {/* Desktop Hero Section */}
        <section className="relative isolate hidden overflow-hidden md:block">
          <div className="relative min-h-[calc(100svh-88px)]">
            <Image
              src="/image/Hero-Background.png"
              alt="Families gathered outdoors at Loveville"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.48)_0%,rgba(0,0,0,0.45)_38%,rgba(0,0,0,0.56)_100%)]" />

            <div className="relative z-10 flex min-h-[calc(100svh-88px)] flex-col px-10 pb-12 pt-10 text-center text-white lg:px-14">
              <div className="flex flex-1 items-center justify-center">
                <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center">
                  <Image
                    src="/image/Hero-Logo.svg"
                    alt="Love Ville"
                    width={70}
                    height={60}
                    className="h-auto mt-20 w-[70px] xl:w-[84px]"
                  />

                  <h1 className="mt-6 text-[100px] leading-[0.92]  text-white [font-family:var(--font-caveat-brush)]">
                    LOVEVILLE 2026
                  </h1>

                  <div className="mt-8 flex w-full max-w-[1280px] items-center justify-center gap-6 xl:gap-8">
                    <Image
                      src="/image/Rectangle.svg"
                      alt=""
                      width={45}
                      height={3}
                      aria-hidden="true"
                      className="h-auto w-[110px] shrink-0 xl:w-[132px]"
                    />
                    <p className="text-[28px] leading-[1.06] font-semibold [font-family:var(--font-geist-sans)]">
                      Manitoba&apos;s Largest Friends &amp; Family Gathering
                    </p>
                    <Image
                      src="/image/Rectangle.svg"
                      alt=""
                      width={45}
                      height={3}
                      aria-hidden="true"
                      className="h-auto w-[110px] shrink-0 xl:w-[132px]"
                    />
                  </div>

                  <p className="mt-7 text-[28px] leading-none font-normal [font-family:var(--font-geist-sans)]">
                    June 27, 2026 | The Forks, Winnipeg
                  </p>

                  <p className="mt-7 max-w-[1320px] text-[24px] leading-[1.18] font-normal [font-family:var(--font-geist-sans)]">
                    Together. Eat. Play. Laugh. Unite. Create unforgettable
                    connections
                  </p>
                </div>
              </div>

              <a
                href="#what-is-loveville-desktop"
                aria-label="Scroll down"
                className="mx-auto mt-30 flex h-[86px] w-[86px] items-center justify-center rounded-full bg-white shadow-[0_24px_48px_rgba(0,0,0,0.3)]"
              >
                <Image
                  src="/image/Arrow-Down.svg"
                  alt=""
                  width={34}
                  height={34}
                  aria-hidden="true"
                  className="hero-float h-auto w-[34px]"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Desktop What is Loveville */}
        <section
          id="what-is-loveville-desktop"
          className="hidden py-[40px] px-[60px] text-[#1F3D2B] md:block"
        >
          <div className="mx-auto max-w-[1440px]">
            <h2 className="text-center text-[40px] leading-[0.95] font-black [font-family:var(--font-league-spartan)]">
              What is Loveville?
            </h2>

            <p className="mx-auto mt-5 text-justify text-[20px] leading-[1.38]  [font-family:var(--font-geist-sans)]">
              A full day of laughter, games, music, magic, food, and
              unforgettable connections. Loveville 2026 is a carefully curated
              experience for families, friends, and entrepreneurs: Create
              memories with your kids and friends. Meet people from diverse
              backgrounds. Enjoy live performances, magic shows, and cultural
              entertainment. Sample cuisines from around the world. Connect
              with local entrepreneurs and brands. It&apos;s where
              Manitoba&apos;s comes together to eat, play, laugh, unite, and
              repeat.
            </p>

            <h3 className="mt-10 text-center text-[24px] leading-[0.95] font-bold [font-family:var(--font-league-spartan)]">
              The 4 Pillars of Loveville
            </h3>

            <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {pillarCards.map((card) => (
                <article
                  key={card.title}
                  className="overflow-hidden rounded-[20px] border border-white/80 bg-[#F3F4F7] shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
                >
                  <div className="overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={720}
                      height={880}
                      sizes="(max-width: 1279px) 50vw, 25vw"
                      draggable={false}
                      className="h-[300px] w-full object-cover transition-transform duration-500 ease-out hover:scale-105 xl:h-[360px]"
                    />
                  </div>

                  <div className="space-y-3 px-4 py-5 text-left xl:px-5">
                    <h4 className="text-[16px] leading-none font-medium [font-family:var(--font-geist-sans)] text-[#101010]">
                      {card.title}
                    </h4>
                    <p className="text-[14px] leading-[1.2] font-normal [font-family:var(--font-geist-sans)] text-[#8F8F8F]">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-14 flex justify-center">
              <a href="#tickets" className="relative inline-flex">
                <Image src="/image/Get-Ticket-Button.svg" alt="" width={144} height={47} />
              </a>
            </div>
          </div>
        </section>

        {/* Mobile Hero Section */}
        <section className="relative isolate overflow-hidden md:hidden">
          <div className="relative min-h-[calc(100svh-80px)]">
            <Image
              src="/image/Hero-Background.png"
              alt="Families gathered outdoors at Loveville"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0" />

            <div className="relative z-10 flex min-h-[calc(100svh-80px)] flex-col items-center px-6 pb-12 pt-20 text-center text-white">
              <Image
                src="/image/Hero-Logo.svg"
                alt="Love Ville"
                width={46}
                height={40}
                className="h-auto w-[46.94px]"
              />

              <h1
                className="mt-5 text-[40px] leading-[0.95] text-white [font-family:var(--font-caveat-brush)]"
              >
                LOVEVILLE 2026
              </h1>

              <div className="mt-5 flex w-full items-center justify-center gap-5">
                <Image
                  src="/image/Rectangle.svg"
                  alt=""
                  width={45}
                  height={3}
                  aria-hidden="true"
                  className="w-[84px]"
                />
                <p className="max-w-[238px] text-[18px] leading-[1.08] font-semibold">
                  Manitoba&apos;s Largest Friends &amp; Family Gathering
                </p>
                <Image
                  src="/image/Rectangle.svg"
                  alt=""
                  width={45}
                  height={3}
                  aria-hidden="true"
                  className="w-[84px]"
                />
              </div>

              <p className="mt-5 text-[16px] leading-tight font-normal">
                June 27, 2026 | The Forks, Winnipeg
              </p>

              <p className="mt-5 max-w-[218px] text-[14px] leading-[1.25] font-normal">
                Together. Eat. Play. Laugh. Unite. Create unforgettable
                connections
              </p>

              <a
                href="#next-section"
                aria-label="Scroll down"
                className="mt-auto flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
              >
                <Image
                  src="/image/Arrow-Down.svg"
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden="true"
                  className="hero-float h-auto w-[26px]"
                />
              </a>
            </div>
          </div>
        </section>


{/* What is Loveville */}
        <section
          id="next-section"
          className="bg-white px-6 pb-20 pt-14 text-[#183c2a] md:hidden"
        >
          <div className="text-center">
            <h2 className="text-[24px] text-[#1F3D2B] leading-[0.95] font-black [font-family:var(--font-league-spartan)]">
              What is Loveville?
            </h2>

            <div className="mt-5 space-y-3 text-justify text-[16px] leading-[1.48] [font-family:var(--font-geist-sans)]">
              <p>
                A full day of laughter, games, music, magic, food, and
                unforgettable connections. Loveville 2026 is a carefully
                curated experience for families, friends, and entrepreneurs:
                Create memories with your kids and friends.
              </p>
              <p>
                Meet people from diverse backgrounds. Enjoy live performances,
                magic shows, and cultural entertainment. Sample cuisines from
                around the world. Connect with local entrepreneurs and brands.
              </p>
              <p>
                It&apos;s where Manitoba&apos;s comes together to eat, play,
                laugh, unite, and repeat.
              </p>
            </div>

            <h3 className="mt-10 text-[20px] leading-[0.95] font-bold [font-family:var(--font-geist-sans)]">
              The 4 Pillars of Loveville
            </h3>
          </div>

          <div
            className="mt-9 overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex gap-5 transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(calc(-${activeCardIndex} * (88% + 20px)))`,
              }}
            >
              {pillarCards.map((card) => (
                <article
                  key={card.title}
                  className="w-[88%] shrink-0 overflow-hidden rounded-[12px] border-[0.91px] border-[#EEE8E8] bg-[#F2F3F799] shadow-[0_10px_24px_rgba(12,37,24,0.08)]"
                >
                  <div className="overflow-hidden rounded-t-[26px]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={720}
                      height={880}
                      draggable={false}
                      className="h-[430px] w-full object-cover transition-transform duration-500 ease-out hover:scale-110"
                    />
                  </div>

                  <div className="space-y-3 px-6 py-7 text-left">
                    <h4 className="text-[16px] leading-none font-medium [font-family:var(--font-geist-sans)] text-[#101010]">
                      {card.title}
                    </h4>
                    <p className="text-[14px] [font-family:var(--font-geist-sans)] leading-[1.18] font-normal text-[#939393]">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <a
              href="#tickets"
            >
              <Image src="/image/Get-Ticket-Button.svg" alt="" width={100} height={41} />
            </a>
          </div>
        </section>

        {/* Desktop Tap In Section */}
        <section className="hidden  py-[40px] md:block">
          <div className="mx-auto max-w-[2048px]">
            <h3 className="text-[24px] leading-[0.95] font-bold text-[#1F3D2B [font-family:var(--font-geist-sans)] px-4">
              Tap In. There&apos;s Something for Everyone
            </h3>

            <div
              className="mt-5 overflow-hidden"
              style={
                {
                  "--desktop-audience-card-width":
                    "calc((100% - 84px) / 3.55)",
                } as React.CSSProperties
              }
            >
              <div
                className="flex gap-7 transition-transform duration-300 ease-out pl-4"
                style={{
                  transform: `translateX(calc(-${activeDesktopAudienceCardIndex} * (var(--desktop-audience-card-width) + 28px)))`,
                }}
              >
                {audienceCards.map((card, index) => (
                  <article
                    key={card}
                    className="shrink-0"
                    style={{ width: "var(--desktop-audience-card-width)" }}
                  >
                    <Image
                      src={card}
                      alt={`Loveville audience card ${index + 1}`}
                      width={1480}
                      height={1840}
                      sizes="(max-width: 1279px) 30vw, 27vw"
                      draggable={false}
                      className="h-auto w-full object-contain"
                    />
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-5 mx-8 flex items-center justify-between">
              <div className="flex gap-3">
                {Array.from({ length: desktopAudiencePageCount }).map(
                  (_, index) => (
                    <span
                      key={`desktop-audience-indicator-${index}`}
                      className={`h-[14px] w-[14px] border border-[#173C2B] ${
                        activeDesktopAudienceCardIndex === index
                          ? "bg-[#173C2B]"
                          : "bg-transparent"
                      }`}
                    />
                  ),
                )}
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label="Previous desktop audience card"
                  onClick={goToPreviousDesktopAudienceCard}
                  disabled={activeDesktopAudienceCardIndex === 0}
                  className="disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Image
                    src="/image/Arrow-Left.svg"
                    alt=""
                    width={34}
                    height={34}
                    aria-hidden="true"
                    className="h-auto w-[34px]"
                  />
                </button>

                <button
                  type="button"
                  aria-label="Next desktop audience card"
                  onClick={goToNextDesktopAudienceCard}
                  disabled={
                    activeDesktopAudienceCardIndex ===
                    desktopAudiencePageCount - 1
                  }
                  className="disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Image
                    src="/image/Arrow-Right.svg"
                    alt=""
                    width={34}
                    height={34}
                    aria-hidden="true"
                    className="h-auto w-[34px]"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

{/* Tap In Section */}

        <section className="bg-white px-6 pb-20 md:hidden">
          <div className="text-center">
            <h3 className="text-[18px] leading-[0.95] font-bold text-[#1F3D2B] [font-family:var(--font-geist-sans)]">
              Tap In. There&apos;s Something for Everyone
            </h3>
          </div>

          <div
            className="mt-5 min-h-[560px] overflow-hidden"
            onTouchStart={handleAudienceTouchStart}
            onTouchMove={handleAudienceTouchMove}
            onTouchEnd={handleAudienceTouchEnd}
          >
            <div
              className="flex gap-5 transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(calc(-${activeAudienceCardIndex} * (86% + 20px)))`,
              }}
            >
              {audienceCards.map((card, index) => (
                <article
                  key={card}
                  className="flex h-[560px] w-[86%] shrink-0 items-start overflow-hidden"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={card}
                      alt={`Loveville audience card ${index + 1}`}
                      fill
                      draggable={false}
                      className="object-contain object-top"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-[-65px] relative z-50 flex items-center justify-between">
            <div className="flex gap-3">
              {audienceCards.slice(0, 7).map((card, index) => (
                <span
                  key={card}
                  className={`h-[14px] w-[14px] border border-[#1F3D2B] ${
                    activeAudienceCardIndex === index ? "bg-[#1F3D2B]" : "bg-transparent"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous card"
                onClick={goToPreviousAudienceCard}
                disabled={activeAudienceCardIndex === 0}
                className="disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Image
                  src="/image/Arrow-Left.svg"
                  alt=""
                  width={34}
                  height={34}
                  aria-hidden="true"
                  className="h-auto w-[34px]"
                />
              </button>

              <button
                type="button"
                aria-label="Next card"
                onClick={goToNextAudienceCard}
                disabled={activeAudienceCardIndex === audienceCards.length - 1}
                className="disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Image
                  src="/image/Arrow-Right.svg"
                  alt=""
                  width={34}
                  height={34}
                  aria-hidden="true"
                  className="h-auto w-[34px]"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Desktop Loveville Experience */}
        <section className="hidden px-4 py-[40px] text-[#1F3D2B] md:block">
          <div className="mx-auto max-w-[1440px]">
            <div className="text-center">
              <h3 className="text-[40px] leading-[0.95] font-black [font-family:var(--font-league-spartan)]">
                Loveville Experience
              </h3>

              <p className="mx-auto mt-5 text-[20px] leading-[1.32] [font-family:var(--font-geist-sans)]">
                Life moves fast. Loveville is your pause moment.
                <br />
                One day. One blanket. One unforgettable memory.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-5 gap-[clamp(1rem,1.25vw,2rem)]">
              {desktopExperienceCards.map((card, index) => (
                <article key={card.image} className="group">
                  <Link
                    href={card.href}
                    className="flex h-full flex-col items-center text-center text-[#173C2B]"
                  >
                    <Image
                      src={card.image}
                      alt={`Loveville experience card ${index + 1}`}
                      width={250}
                      height={250}
                      sizes="(max-width: 1279px) 18vw, 320px"
                      unoptimized
                      draggable={false}
                      className="h-auto w-full max-w-[320px] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    <h4
                      className={`mt-5 text-[20px] leading-[1.08] font-semibold [font-family:var(--font-geist-sans)] decoration-[#FF6600] underline-offset-4 transition-colors duration-300 group-hover:text-[#FF6600] group-hover:underline ${card.titleClassName}`}
                    >
                      {card.title}
                    </h4>

                    <p
                      className={`mt-4 text-[16px] leading-[1.2] [font-family:var(--font-geist-sans)] ${card.descriptionClassName}`}
                    >
                      {card.description}
                    </p>

                    <div className="mt-auto pt-10">
                      <div className="relative h-[24px] w-[24px]">
                        <Image
                          src="/image/Experience-Arrow.svg"
                          alt=""
                          fill
                          aria-hidden="true"
                          className="object-contain transition-opacity duration-300 group-hover:opacity-0"
                        />
                        <Image
                          src="/image/Experience-Arrow-Hover.svg"
                          alt=""
                          fill
                          aria-hidden="true"
                          className="object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-16 flex justify-center">
              <a href="#tickets" className="relative inline-flex">
                <Image src="/image/Get-Ticket-Button.svg" alt="" width={144} height={47} />
              </a>
            </div>
          </div>
        </section>

{/* Loveville Experience */}

        <section className="bg-white px-6 pb-20 md:hidden">
          <div className="text-center text-[#1F3D2B]">
            <h3 className="text-[24px] leading-[0.95] font-black [font-family:var(--font-league-spartan)]">
              Loveville Experience
            </h3>

            <p className="mx-auto mt-5 text-center text-[16px] leading-[1.5] [font-family:var(--font-geist-sans)]">
              Life moves fast. Loveville is your pause moment. One day. One
              blanket. One unforgettable memory.
            </p>
          </div>

          <div
            className="mt-8 overflow-hidden"
            onTouchStart={handleExperienceTouchStart}
            onTouchMove={handleExperienceTouchMove}
            onTouchEnd={handleExperienceTouchEnd}
          >
            <div
              className="flex gap-5 transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(calc(-${activeExperienceCardIndex} * (88% + 20px)))`,
              }}
            >
              {experienceCards.map((card, index) => (
                <article key={card.image} className="group w-[78%] shrink-0">
                  <Link
                    href={card.href}
                    className="flex min-h-[560px] flex-col items-center text-center text-[#1F3D2B]"
                  >
                    <div className="rounded-full">
                      <Image
                        src={card.image}
                        alt={`Loveville experience card ${index + 1}`}
                        width={250}
                        height={250}
                        unoptimized
                        draggable={false}
                        className="h-[250px] w-[250px] object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    </div>

                    <div className="mx-auto mt-5 max-w-[250px]">
                      <h4 className="text-[20px] text-[#1F3D2B] leading-tight font-semibold [font-family:var(--font-league-geist-sans)] decoration-[#FF6600] underline-offset-4 transition-colors duration-300 group-hover:text-[#FF6600] group-hover:underline">
                        {card.title}
                      </h4>
                      <p className="mt-4 text-[16px] text-[#1F3D2B] leading-[1.35] [font-family:var(--font-geist-sans)]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-4 flex justify-center">
                      <div className="relative h-[30px] w-[30px]">
                        <Image
                          src="/image/Experience-Arrow.svg"
                          alt=""
                          fill
                          aria-hidden="true"
                          className="object-contain transition-opacity duration-300 group-hover:opacity-0"
                        />
                        <Image
                          src="/image/Experience-Arrow-Hover.svg"
                          alt=""
                          fill
                          aria-hidden="true"
                          className="object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div className="-mt-10 flex justify-center">
            <a href="#tickets">
              <Image
                src="/image/Get-Ticket-Button.svg"
                alt="Get Tickets"
                width={100}
                height={41}
              />
            </a>
          </div>
        </section>

{/* Desktop Loveville Characters */}
        <section className="hidden bg-[#FB76371A] px-[60px] py-[40px] text-[#1F3D2B] md:block">
          <div className="mx-auto max-w-[1440px]">
            <div className="text-center">
              <h3 className="text-[40px] leading-[0.92] font-black [font-family:var(--font-league-spartan)]">
                Loveville Characters
              </h3>

              <p className="mt-5 text-[20px] leading-none [font-family:var(--font-geist-sans)]">
                Your Festival Guides
              </p>
            </div>

            <div className="mt-8 flex items-start justify-between gap-[clamp(1.5rem,3vw,4rem)] text-center">
              {characterGuides.map((guide) => (
                <article
                  key={guide.name}
                  className="flex w-full max-w-[580px] flex-col items-center"
                >
                  <div className="flex h-[390px] items-end justify-center xl:h-[430px]">
                    <Image
                      src={guide.image}
                      alt={guide.alt}
                      width={guide.desktopImageWidth}
                      height={guide.desktopImageHeight}
                      sizes="(max-width: 1279px) 28vw, 22vw"
                      draggable={false}
                      className={guide.desktopImageClassName}
                    />
                  </div>

                  <h4
                    className={`mt-8 text-[24px] leading-[0.95] font-semibold [font-family:var(--font-league-spartan)] ${guide.titleColor}`}
                  >
                    {guide.name}
                  </h4>

                  <p
                    className={`mt-3 whitespace-pre-line text-[20px] leading-[1.2] [font-family:var(--font-geist-sans)] ${guide.desktopDescriptionClassName}`}
                  >
                    {guide.desktopDescription}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

{/* Loveville Characters */}
        <section className="bg-[#FB76371A] px-6 py-[40px] md:hidden">
          <div className="mx-auto max-w-[390px] text-center">
            <h3 className="text-[20px] leading-[0.95] font-black [font-family:var(--font-league-spartan)] text-[#1F3D2B]">
              Loveville Characters
            </h3>

            <p className="mt-5 text-[20px] leading-none [font-family:var(--font-geist-sans)]">
              Your Festival Guides
            </p>
          </div>

          <div className="mt-10 space-y-16 text-center text-[#0F4A3A]">
            {characterGuides.map((guide) => (
              <article key={guide.name}>
                <div className="flex justify-center">
                  <Image
                    src={guide.image}
                    alt={guide.alt}
                    width={guide.imageWidth}
                    height={guide.imageHeight}
                    sizes="(max-width: 768px) 250px, 250px"
                    draggable={false}
                    className="h-auto max-w-full"
                  />
                </div>

                <h4
                  className={`mt-3 text-[24px] leading-[0.95] font-semibold tracking-[-0.04em] [font-family:var(--font-league-spartan)] ${guide.titleColor}`}
                >
                  {guide.name}
                </h4>

                <p className="mx-auto mt-1 max-w-[320px] text-[20px] leading-[1.35] [font-family:var(--font-geist-sans)]">
                  {guide.description}
                </p>
              </article>
            ))}
          </div>
        </section>

{/* Desktop 2025 Recap */}
        <section className="hidden px-20 py-[50px] md:block">
          <div className="mx-auto max-w-[1640px] text-center">
            <h3 className="text-[39px] leading-[0.92] font-semibold [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              2025 RECAP
            </h3>

            <div className="mx-auto mt-5 max-w-[1536px] rounded-[30px] ">
              <div className="relative aspect-[1400/815] overflow-hidden rounded-[28px]">
                <Image
                  src="/image/Recap.png"
                  alt="Preview image for the Loveville 2025 recap"
                  fill
                  sizes="(max-width: 1279px) 90vw, 1536px"
                  unoptimized
                  draggable={false}
                  className="object-cover"
                />

                
              </div>
            </div>

            <p className="mt-12 text-[39px] leading-[0.95] font-semibold [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              More to see in 2026!{" "}
              <span className="bg-linear-to-r from-[#F97316] to-[#EF4444] bg-clip-text text-transparent">Be There!!!</span>
            </p>
          </div>
        </section>

{/* 2025 Recap */}
        <section className="bg-white py-20 md:hidden">
          <div className="mx-auto max-w-[390px] text-center space-y-[20px]">
            <h3 className="text-[20px] leading-[0.9] font-semibold [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              2025 RECAP
            </h3>

            <div className="relative overflow-hidden">
              <Image
                src="/image/Recap.png"
                alt="Preview image for the Loveville 2025 recap"
                width={339}
                height={193}
                sizes="(max-width: 768px) 100vw, 390px"
                unoptimized
                draggable={false}
                className="h-auto w-full object-cover"
              />
            </div>

            <p className="mx-auto max-w-[330px] text-[20px] leading-[0.95] font-semibold [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              More to see in 2026!{" "}
              <span className="inline-block bg-linear-to-r from-[#F97316] to-[#EF4444] bg-clip-text text-transparent">
                Be There!!!
              </span>
            </p>
          </div>
        </section>

{/* Desktop For Loveville CTA */}
        <section className="hidden px-[60px] py-[40px] md:block">
          <div className="mx-auto max-w-[1320px] rounded-[40px] bg-[linear-gradient(135deg,#F6EAE8_0%,#FCF7F7_48%,#F4E9E9_100%)] px-[331px] py-[50px] text-center">
            <p className="text-[16px] leading-none font-medium [font-family:var(--font-geist-sans)] uppercase bg-linear-to-r from-[#F97316] to-[#EF4444] bg-clip-text text-transparent">
              For Loveville
            </p>

            <h3 className="mx-auto mt-5 max-w-[980px] text-[50px] leading-[1.04] font-medium tracking-[-0.06em] [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              Come together this
              <br />
              summer.
            </h3>

            <p className="mx-auto mt-5 max-w-[980px] text-[31px] leading-[1.08] font-normal tracking-[-0.04em] [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              Eat. Play. Laugh. Unite. Repeat.
            </p>

            <div className="mt-12 flex justify-center">
              <a
                href="#tickets"
              >
                <Image src="/image/Get-Ticket-Button.svg" alt="" width={144} height={47} />
              </a>
            </div>
          </div>
        </section>

{/* For Loveville CTA */}
        <section className="px-4 py-10 md:hidden">
          <div className="mx-auto rounded-[10px] bg-[linear-gradient(135deg,#FDEDEC_0%,#FFF1F2_52%,#fff7f6_100%)] px-6 py-15 text-center">
            <p className="text-[12px] leading-none font-medium [font-family:var(--font-geist-sans)]  bg-linear-to-r from-[#F97316] to-[#EF4444] bg-clip-text text-transparent uppercase">
              For Loveville
            </p>

            <h3 className="mx-auto mt-5 max-w-[320px] text-[20px] leading-[0.97] font-medium [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              Come together this summer.
            </h3>

            <p className="mx-auto mt-5 max-w-[320px] text-[18px] leading-[1.06] font-normal [font-family:var(--font-geist-sans)] text-[#1F3D2B]">
              Eat. Play. Laugh. Unite. Repeat.
            </p>

            <div className="mt-5 flex justify-center">
              <a
                href="#tickets"
                className="group relative inline-flex"
              >
                <Image src="/image/Get-Ticket-Button.svg" alt="" width={100} height={41} />
              </a>
            </div>
          </div>
        </section>

        <Footer />


      </main>
    </>
  );
}
