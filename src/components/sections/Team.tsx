import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import LinkedInIcon from '@/components/icons/LinkedInIcon'
import type { TeamMember } from '@/types'
import { localePath, type Locale } from '@/lib/i18n/config'
import { aboutPage } from '@/lib/i18n/dictionaries/about'

// Card palette taken from the supplied reference design.
const CARD_BG = '#F1F1F1'
const AVATAR_BG = '#E4E4E4'
const ACCENT = '#E08A1E'
const NAME_COLOR = '#141414'
const ROLE_COLOR = '#1A2B5E'
const BIO_COLOR = '#2E3A4E'

/** Non-text member data; role and bio come from the dictionary, in the same order. */
const team: Omit<TeamMember, 'role' | 'bio'>[] = [
  {
    initials: 'CO',
    name: 'Clinton Ochieng',
    image: '/team/clinton.jpg',
    profileHref: '/leadership',
    linkedin: 'https://www.linkedin.com/in/clinton-ochieng/',
  },
  {
    initials: 'RO',
    name: 'Robbins',
    image: '/team/robbins.jpg',
  },
]

/** Vertical orange tab that straddles a card edge, as in the reference. */
function AccentBar({ side }: { side: 'left' | 'right' }) {
  return (
    <span
      aria-hidden
      className="hidden sm:block absolute top-1/2 w-3 lg:w-3.5 h-20 lg:h-24"
      style={{
        background: ACCENT,
        left: side === 'left' ? 0 : undefined,
        right: side === 'right' ? 0 : undefined,
        transform: `translateY(-50%) translateX(${side === 'left' ? '-50%' : '50%'})`,
      }}
    />
  )
}

export default function Team({ lang }: { lang: Locale }) {
  const t = aboutPage[lang].team
  const members: TeamMember[] = team.map((m, i) => ({
    ...m,
    role: t.members[i].role,
    bio: t.members[i].bio,
    profileHref: m.profileHref && localePath(lang, m.profileHref),
  }))

  return (
    <section id="team" className="relative overflow-hidden py-12 sm:py-16 lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B45] via-[#1A3272] to-[#0B1F4B]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,174,239,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-[10px] sm:text-[11px] text-blue uppercase tracking-[3px]">{t.eyebrow}</p>
        <h2 className="font-sans font-black text-white mt-2 sm:mt-3" style={{ fontSize: 'clamp(26px, 4.5vw, 48px)' }}>
          {t.titleStart}<span className="text-blue">{t.titleAccent}</span>
        </h2>
        <p className="font-sans text-slate text-sm sm:text-base mt-3 sm:mt-4">
          {t.lead}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 mt-10 sm:mt-12 lg:mt-16">
          {members.map((member, i) => (
            <div
              key={member.name}
              className="relative flex flex-col items-center text-center px-6 sm:px-10 lg:px-12 py-10 sm:py-12 lg:py-14"
              style={{ background: CARD_BG }}
            >
              <AccentBar side="left" />
              {i === members.length - 1 && <AccentBar side="right" />}

              <div
                className="relative rounded-full overflow-hidden flex items-center justify-center shrink-0 w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44"
                style={{ background: AVATAR_BG }}
              >
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 176px, (min-width: 640px) 160px, 128px"
                    className="object-cover"
                  />
                ) : (
                  <span
                    className="font-sans font-black"
                    style={{ color: ROLE_COLOR, fontSize: 'clamp(30px, 5vw, 44px)' }}
                  >
                    {member.initials}
                  </span>
                )}
              </div>

              <h3
                className="font-sans font-black mt-6 sm:mt-7"
                style={{ color: NAME_COLOR, fontSize: 'clamp(19px, 2vw, 23px)' }}
              >
                {member.name}
              </h3>

              <p
                className="font-sans uppercase mt-2 text-[11px] sm:text-[13px] tracking-[0.18em] sm:tracking-[0.2em]"
                style={{ color: ROLE_COLOR }}
              >
                {member.role}
              </p>

              <p
                className="font-sans text-sm sm:text-[15px] leading-relaxed mt-5 sm:mt-6 max-w-md"
                style={{ color: BIO_COLOR }}
              >
                {member.bio}
              </p>

              {(member.profileHref || member.linkedin) && (
                <div className="flex items-center gap-3 mt-6 sm:mt-7">
                  {member.profileHref && (
                    <a
                      href={member.profileHref}
                      className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-sans text-[11px] sm:text-xs font-black tracking-widest uppercase transition-all duration-200 cursor-pointer hover:brightness-110"
                      style={{ background: ACCENT, color: '#FFFFFF' }}
                    >
                      {t.viewProfile}
                      <ArrowRight size={14} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.linkedinLabel.replace('{name}', member.name)}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 cursor-pointer hover:scale-105"
                      style={{ background: '#0A66C2', color: '#FFFFFF' }}
                    >
                      <LinkedInIcon size={17} />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
