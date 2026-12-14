/**
 * Product guides.
 *
 * The public URL is always `/guides/<slug>/`. It serves `versions[0]`
 * inside the site frame. To publish a new release:
 *
 * 1. Add `public/guides/<slug>/<version>.pdf` (never overwrite an old file).
 * 2. Insert a new entry at the start of that guide's `versions` list.
 *
 * Leave the slug alone. The permanent URL does not change.
 * `/guides/<slug>/<version>/` keeps a framed copy of that exact file.
 * The latest version's archive path redirects to the permanent URL.
 */

export type GuideVersion = {
  /** Semantic version. Also the archive path segment. */
  version: string;
  /** ISO date this file was published on the site. */
  published: string;
  /** Site path of the PDF. Do not reuse a path for a different file. */
  file: string;
};

export type Guide = {
  slug: string;
  title: string;
  /** Short label, e.g. "Assembly manual". */
  kind: string;
  summary: string;
  cover: string;
  versions: GuideVersion[];
};

export const guides: Guide[] = [
  {
    slug: 'goal-racers',
    title: 'Goal Racers',
    kind: 'Assembly manual',
    summary:
      'Build the modular hexagonal RC car soccer field — snap-in or screw-in — then set up goals, cars, and storage.',
    cover: '/images/guides/goal-racers-cover.jpg',
    versions: [
      {
        version: '1.0.1',
        published: '2026-12-14',
        file: '/guides/goal-racers/1.0.1.pdf',
      },
    ],
  },
];

export function latestVersion(guide: Guide): GuideVersion {
  const latest = guide.versions[0];
  if (!latest) {
    throw new Error(`Guide "${guide.slug}" has no versions`);
  }
  return latest;
}

export function findVersion(guide: Guide, version: string): GuideVersion | undefined {
  return guide.versions.find((entry) => entry.version === version);
}

export function guideHref(slug: string): string {
  return `/guides/${slug}/`;
}

export function guideVersionHref(slug: string, version: string): string {
  return `/guides/${slug}/${version}/`;
}

function fileSlug(value: string): string {
  return value
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('-');
}

export function guideDownloadName(guide: Guide, version: string): string {
  return `${fileSlug(guide.title)}-${fileSlug(guide.kind)}-${version}.pdf`;
}

export function formatPublished(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
