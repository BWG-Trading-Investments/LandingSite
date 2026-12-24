import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { BWG_LOCKUP, LEADERS, type Leader } from '../../../../data/leaders.data';
import { Icon } from '../../../../shared/ui/icon/icon';

/** The section's own copy, as the Executive Team reference sets it. */
const COPY = {
  /** The heading, in three parts: the middle word is set in gold. */
  heading: ['Our', 'Executive', 'Team'],
  kicker: 'The Leaders Behind BWG',
  lead: 'Experienced. Visionary. Committed to generating value.',
  /** The closing line, in three parts: the middle one is set in gold. */
  tagline: ['One Team.', 'One Vision.', 'Endless Opportunities.'],
} as const;

/**
 * The order and the photographs of this section, by slug.
 *
 * Names, titles and summaries still come from data/leaders.data.ts, the same
 * record each profile page reads, so the card and the profile cannot disagree.
 * Only the photo is the section's own: these are the framed studio portraits of
 * the Executive Team reference, while the profile pages keep their cut-outs.
 */
const ROSTER: readonly { readonly slug: string; readonly photo: string }[] = [
  { slug: 'dr-ahmed-bayoumy-elgabry', photo: '/assets/images/team-ahmed.jpg' },
  { slug: 'sarah-hassan', photo: '/assets/images/team-sarah.jpg' },
  { slug: 'adel-eskander', photo: '/assets/images/team-adel.jpg' },
  { slug: 'eng-saleh-hashaad', photo: '/assets/images/team-saleh.jpg' },
];

/** Every team portrait is cropped to the same size, so the frames line up. */
const PHOTO = { width: 296, height: 388 } as const;

interface TeamCard {
  readonly leader: Leader;
  readonly photo: string;
}

const TEAM: readonly TeamCard[] = ROSTER.flatMap(({ slug, photo }) => {
  const leader = LEADERS.find((l) => l.slug === slug);
  return leader ? [{ leader, photo }] : [];
});

/**
 * Our Executive Team.
 *
 * A roster of four framed portraits, each card a link to that person's profile
 * page. Order and photos are set by ROSTER above; everything written about a
 * person comes from data/leaders.data.ts.
 */
@Component({
  selector: 'bwg-leaders',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './leaders.html',
  styleUrl: './leaders.scss',
})
export class Leaders {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly copy = COPY;
  protected readonly team = TEAM;
  protected readonly photo = PHOTO;
  protected readonly lockup = BWG_LOCKUP;

  /**
   * Plays the entrance. Fails open — the finished state is the CSS default and
   * this only adds a class that animates it in, so if the observer never runs
   * the section is still fully visible.
   */
  protected readonly revealed = signal(false);

  constructor() {
    afterNextRender(() => this.watchReveal());
  }

  private watchReveal(): void {
    if (!this.isBrowser) {
      return;
    }

    const view = this.host.nativeElement.ownerDocument?.defaultView;
    if (view?.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Nothing to play, and the default state is already the finished one.
      return;
    }

    this.zone.runOutsideAngular(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            return;
          }
          // An entrance, not a state: it should not replay on every scroll past.
          observer.disconnect();
          this.zone.run(() => this.revealed.set(true));
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0 },
      );

      observer.observe(this.host.nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
