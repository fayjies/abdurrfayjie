interface Window {
  updateNavTabs?: () => void;
}

declare module "bibtex-parse-js" {
  export interface BibtexEntry {
    citationKey?: string;
    entryType: string;
    entry?: string;
    entryTags?: Record<string, string>;
  }

  export function toJSON(bibtex: string): BibtexEntry[];
  export function toBibtex(json: BibtexEntry[]): string;

  const bibtexParse: {
    toJSON: typeof toJSON;
    toBibtex: typeof toBibtex;
  };
  export default bibtexParse;
}

