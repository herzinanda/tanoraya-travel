import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Users, Compass, Star, Award, Globe, Heart, ShieldCheck, Trophy, Medal, CheckCircle2, type LucideIcon } from 'lucide-react'
import type { AchievementProps } from '@/types'

const ICON_MAP: Record<string, LucideIcon> = {
  users: Users,
  compass: Compass,
  star: Star,
  award: Award,
  globe: Globe,
  heart: Heart,
  shield: ShieldCheck,
  trophy: Trophy,
  medal: Medal,
  'check-circle': CheckCircle2,
}

const DEFAULT_ICON_KEYS = ['users', 'compass', 'star', 'award'] as const

const FALLBACK_ITEMS = [
  { id: 1, iconName: 'users', count: 7684, suffix: '', label: 'Happy Traveller' },
  { id: 2, iconName: 'compass', count: 269, suffix: '+', label: 'Tour Completed' },
  { id: 3, iconName: 'star', count: 99, suffix: '%', label: 'Total Reviews' },
  { id: 4, iconName: 'award', count: 2368, suffix: '', label: 'Awards & Honors' },
]

const AchievementSection = ({
  title,
  subtitle,
  achievementCTAButton,
  achievementItems,
}: Readonly<Partial<AchievementProps>>) => {
  const items = achievementItems && achievementItems.length > 0 ? achievementItems : FALLBACK_ITEMS

  return (
    <section className="achievement-section section-padding fix pb-0">
      <div className="container">
        <div className="section-title-area">
          <div className="section-title mb-0">
            <span className="sub-title wow fadeInUp text-white">{subtitle || 'Achievement'}</span>
            <h2 className="text-white wow fadeInUp" data-wow-delay=".3s">
              {title || 'Ready To Adventure And Enjoy Natural'}
            </h2>
          </div>
          <div className="achievement-button wow fadeInUp" data-wow-delay=".7s">
            {achievementCTAButton?.text ? (
              <Link href={achievementCTAButton.url || '#'} className="theme-btn">
                {achievementCTAButton.text}
                {achievementCTAButton.withArrow && (
                  <Image src="/img/icon/white-arrow.svg" alt="img" width={22} height={16} />
                )}
              </Link>
            ) : (
              <Link href="/tour-packages" className="theme-btn">
                Read More
                <Image src="/img/icon/white-arrow.svg" alt="img" width={22} height={16} />
              </Link>
            )}
          </div>
        </div>
        <div className="achievement-wrapper">
          <div className="row">
            {items.map((item, index) => {
              const iconKey = item.iconName?.toLowerCase() ?? DEFAULT_ICON_KEYS[index % DEFAULT_ICON_KEYS.length]
              const IconComponent = ICON_MAP[iconKey] ?? Award

              return (
                <div
                  key={item.id ?? index}
                  className="col-lg-3 col-md-6 wow fadeInUp"
                  data-wow-delay={`${(index + 1) * 0.2}s`}
                >
                  <div className="achievement-items">
                    <div className="content">
                      <div className="icon">
                        <IconComponent size={36} color="#1a3272" />
                      </div>
                      <h3 className="number">
                        <span className="count">{item.count}</span>
                        {item.suffix || ''}
                      </h3>
                      <h5>{item.label}</h5>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AchievementSection
