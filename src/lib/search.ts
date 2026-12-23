interface Searchable {
  title: string;
  blurb: string;
  period: string;
  tech: string[];
  game?: string;
  theme?: string;
  award?: string;
}

/** Everything the search box (EntryFilter.astro) looks through for one entry. */
export const searchText = (data: Searchable, label: string): string =>
  [label, data.title, data.blurb, data.game, data.theme, data.award, data.period, ...data.tech]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
