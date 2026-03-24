import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    href: "#facebook",
    label: "Facebook",
    icon: "/image/Fb-Logo.svg",
  },
  {
    href: "#instagram",
    label: "Instagram",
    icon: "/image/Instagram-Logo.svg",
  },
  {
    href: "#tiktok",
    label: "TikTok",
    icon: "/image/Tiktok-Logo.svg",
  },
  {
    href: "#x",
    label: "X",
    icon: "/image/Twitter-Logo.svg",
  },
];

const desktopFooterColumns = [
  [
    { href: "#family", label: "Family" },
    { href: "#adult", label: "Adult" },
    { href: "#kids", label: "Kids" },
    {
      href: "#experience",
      label: "Experience & Entertainment",
    },
    {
      href: "#cultural",
      label: "Cultural Experience & Food Zone",
    },
  ],
  [
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact Us" },
    { href: "#tickets", label: "Get Tickets" },
    { href: "#vendors", label: "Become a Vendor" },
  ],
];

const mobileFooterLinks = [
  { href: "#family", label: "Family" },
  { href: "#faq", label: "FAQ" },
  { href: "#adult", label: "Adult" },
  { href: "#contact", label: "Contact Us" },
  { href: "#kids", label: "Kids" },
  { href: "#tickets", label: "Get Tickets" },
  { href: "#experience", label: "Experience & Entertainment" },
  { href: "#vendors", label: "Become a Vendor" },
  {
    href: "#cultural",
    label: "Cultural Experience & Food Zone",
    className: "col-span-2",
  },
];

export default function Footer() {
  return (
    <footer>
      <div className="relative isolate hidden min-h-[780px] overflow-hidden md:block">
        <Image
          src="/image/Footer-Bg.jpg"
          alt=""
          fill
          aria-hidden="true"
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: "center 52%",
            transform: "scale(1.08)",
          }}
        />
        <div className="absolute inset-0 " />

        <div className="relative z-10 mx-auto flex min-h-[780px] w-full max-w-[2048px] px-[clamp(3rem,4.5vw,5.75rem)] pb-[28px] pt-[340px] text-white">
          <div className="mt-auto w-full">
            <div className="flex items-start justify-between gap-50">
              <div className="flex flex-col items-center">
                <Image
                  src="/image/Hero-Logo.svg"
                  alt="Love Ville"
                  width={70}
                  height={60}
                  className="h-auto w-[70.4px]"
                />

                <p className="mt-5 text-[30px] leading-[0.95] [font-family:var(--font-caveat-brush)]">
                  LOVEVILLE 2026
                </p>

                <div className="mt-7 flex items-center gap-6">
                  <Image
                    src="/image/Rectangle.svg"
                    alt=""
                    width={45}
                    height={3}
                    aria-hidden="true"
                    className="h-auto w-[56px] shrink-0"
                  />
                  <p className="text-[14px] leading-[1.1] font-semibold [font-family:var(--font-geist-sans)] text-nowrap">
                    Manitoba&apos;s Largest Friends &amp; Family Gathering
                  </p>
                  <Image
                    src="/image/Rectangle.svg"
                    alt=""
                    width={45}
                    height={3}
                    aria-hidden="true"
                    className="h-auto w-[56px] shrink-0"
                  />
                </div>

                <p className="mt-5 text-[16px] leading-none [font-family:var(--font-geist-sans)]">
                  June 27, 2026 | The Forks, Winnipeg
                </p>

                <div className="mt-7 flex gap-5">
                  {socialLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      aria-label={link.label}
                      className="transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <Image
                        src={link.icon}
                        alt=""
                        width={32}
                        height={32}
                        aria-hidden="true"
                        className="h-auto w-[32px]"
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex gap-[60px] pt-2">
                {desktopFooterColumns.map((column, index) => (
                  <nav
                    key={`desktop-footer-column-${index}`}
                    className="flex min-w-[320px] flex-col gap-10 text-[16px] leading-none [font-family:var(--font-geist-sans)]"
                    aria-label={`Footer links column ${index + 1}`}
                  >
                    {column.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="whitespace-nowrap transition-opacity duration-200 hover:opacity-75"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                ))}
              </div>
            </div>

            <p className="mt-[58px] text-center text-[14px] leading-none [font-family:var(--font-geist-sans)]">
              Families Love Loveville
            </p>
          </div>
        </div>
      </div>

{/* Mobile Footer */}

      <div className="relative isolate overflow-hidden md:hidden">
        <Image
          src="/image/Footer-Bg.jpg"
          alt=""
          fill
          aria-hidden="true"
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: "center 70%",
            transform: "translateY(-13%) scale(1.28)",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(253,243,232,0.06)_0%,rgba(8,47,23,0.22)_38%,rgba(3,29,11,0.76)_62%,rgba(2,24,8,0.96)_100%)]" />

        <div className="relative z-10 mx-auto flex max-w-[390px] flex-col px-6 pb-12 pt-50 text-white">
          <div className="text-center">
            <Image
              src="/image/Hero-Logo.svg"
              alt="Love Ville"
              width={46}
              height={40}
              className="mx-auto h-auto w-[102px]"
            />

            <p className="mt-5 text-[24px] leading-[0.95] tracking-[0.02em] [font-family:var(--font-caveat-brush)]">
              LOVEVILLE 2026
            </p>

            <div className="mt-8 flex items-center justify-center gap-4">
              <Image
                src="/image/Rectangle.svg"
                alt=""
                width={45}
                height={3}
                aria-hidden="true"
                className="w-[70px]"
              />
              <p className="max-w-[250px] text-[16px] leading-[1.15] font-semibold [font-family:var(--font-geist-sans)]">
                Manitoba&apos;s Largest Friends &amp; Family Gathering
              </p>
              <Image
                src="/image/Rectangle.svg"
                alt=""
                width={45}
                height={3}
                aria-hidden="true"
                className="w-[70px]"
              />
            </div>

            <p className="mt-5 text-[16px] leading-tight [font-family:var(--font-geist-sans)]">
              June 27, 2026 | The Forks, Winnipeg
            </p>

            <div className="mt-8 flex justify-center gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                >
                  <Image
                    src={link.icon}
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden="true"
                    className="h-auto w-[24px]"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-8 grid w-fit grid-cols-[max-content_max-content] justify-items-start gap-x-8 gap-y-12 text-left text-[14px] leading-none [font-family:var(--font-geist-sans)]">
            {mobileFooterLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`whitespace-nowrap transition-opacity duration-200 hover:opacity-75 ${link.className ?? ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <p className="mt-auto pt-15 text-center text-[12px] leading-none [font-family:var(--font-geist-sans)]">
            Families Love Loveville
          </p>
        </div>
      </div>
    </footer>
  );
}
