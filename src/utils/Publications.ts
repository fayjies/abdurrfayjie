// src/utils/publications.ts
import fs from 'node:fs';
import path from 'node:path';
import bibtexParse from 'bibtex-parse-js';

export type PubCategory = 'journal' | 'conf' | 'presentation' | 'preprint';

export interface Publication {
    id: string;
    category: PubCategory;
    title: string;
    author: string;
    journal: string;
    venue: string;       // alias of journal (your page reads this)
    year: string;
    doi?: string;
    url?: string;
    targetLink?: string; // alias of url (your page reads this)
    keywords: string[];
    abstract?: string;
}

const CATEGORIES: PubCategory[] = ['preprint', 'presentation', 'conf', 'journal'];

const clean = (s?: string) =>
    (s || '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();

export function getPublications() {
    const filePath = path.resolve('./src/data/publications.bib');
    const entries = bibtexParse.toJSON(fs.readFileSync(filePath, 'utf-8'));

    const pubs: Publication[] = entries.map((entry: any) => {
        // lowercase all field names so KEYWORDS / Keywords also work
        const f: Record<string, string> = {};
        for (const [k, v] of Object.entries(entry.entryTags || {})) {
            f[k.toLowerCase()] = String(v);
        }

        const keywords = clean(f.keywords || f.keyword)
            .toLowerCase()
            .split(/[,;]/)
            .map((k) => k.trim())
            .filter(Boolean);

        // Keyword decides the category. Entry type is ignored.
        const category = CATEGORIES.find((c) => keywords.includes(c));
        if (!category) {
            console.warn(`[publications] "${entry.citationKey}" has no journal/conf/presentation/preprint keyword, got:`, keywords);
        }

        let url = f.url;
        if (!url && f.doi) url = `https://doi.org/${f.doi}`;

        const journal = clean(f.journal || f.booktitle || f.school || f.howpublished);

        return {
            id: entry.citationKey || '',
            category: category ?? 'journal',
            title: clean(f.title),
            author: clean(f.author).replace(/\s+and\s+/g, '; '),
            journal,
            venue: journal,
            year: clean(f.year),
            doi: f.doi,
            url,
            targetLink: url,
            keywords,
            abstract: clean(f.abstract),
        };
    });

    pubs.sort((a, b) => (parseInt(b.year) || 0) - (parseInt(a.year) || 0));

    const by = (c: PubCategory) => pubs.filter((p) => p.category === c);
    console.log('[publications] v-keywords-only', {
        journals: by('journal').length,
        confs: by('conf').length,
        presentations: by('presentation').length,
        preprints: by('preprint').length,
    });

    return {
        journals: by('journal'),
        confs: by('conf'),
        presentations: by('presentation'),
        preprints: by('preprint'),
        all: pubs,
    };
}