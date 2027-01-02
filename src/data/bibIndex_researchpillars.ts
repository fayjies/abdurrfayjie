import fs from "node:fs";
import path from "node:path";
import bibtexParse from "bibtex-parse-js";

export interface BibRecord {
    id: string;
    title: string;
    authorsText: string;
    year: string;
    month: string;
    venue: string;
    issue: string;
    targetLink: string;
}

const cleanBibText = (text: string = "") =>
    text
        .replace(/[\{\}]/g, "")
        .replace(/\\&/g, "&")
        .replace(/\\'/g, "'")
        .replace(/\s+/g, " ")
        .trim();

const getField = (tags: Record<string, string>, name: string) => {
    const key = Object.keys(tags).find((k) => k.toLowerCase() === name);
    return key ? tags[key] : "";
};

const formatAuthors = (authors: string) =>
    authors
        .split(/\s*;\s*/)
        .filter(Boolean)
        .map((a) => {
            if (a.includes(",")) {
                const [last, ...rest] = a.split(",").map((s) => s.trim());
                return `${rest.join(" ")} ${last}`.trim();
            }
            return a.trim();
        })
        .join(", ");

export function getBibById(): Record<string, BibRecord> {
    const bibPath = path.join(process.cwd(), "src/data/publications.bib");
    if (!fs.existsSync(bibPath)) return {};

    const bibContent = fs.readFileSync(bibPath, "utf-8");
    const parsedEntries = bibtexParse.toJSON(bibContent) as Array<{
        citationKey?: string;
        entryTags?: Record<string, string>;
    }>;

    const map: Record<string, BibRecord> = {};

    for (const entry of parsedEntries) {
        const id = entry.citationKey?.trim();
        if (!id) continue;

        const tags = entry.entryTags || {};
        const title = cleanBibText(getField(tags, "title"));
        const rawAuthors = cleanBibText(getField(tags, "author")).replace(
            /\s+and\s+/g,
            "; ",
        );
        const year = cleanBibText(getField(tags, "year"));
        const month = cleanBibText(getField(tags, "month"));
        const venue = cleanBibText(
            getField(tags, "journal") ||
            getField(tags, "booktitle") ||
            getField(tags, "howpublished"),
        );

        const doi = getField(tags, "doi");
        const url = getField(tags, "url");
        const doiUrl = doi
            ? doi.startsWith("http")
                ? doi
                : `https://doi.org/${doi}`
            : "";
        const targetLink = doiUrl || url;

        const volume = cleanBibText(getField(tags, "volume"));
        const number = cleanBibText(getField(tags, "number"));
        const pages = cleanBibText(getField(tags, "pages")).replace(/--/g, "–");
        const issue = volume
            ? `${volume}${number ? `(${number})` : ""}${pages ? `:${pages}` : ""}`
            : pages;

        map[id] = {
            id,
            title,
            authorsText: formatAuthors(rawAuthors),
            year,
            month,
            venue,
            issue,
            targetLink,
        };
    }

    return map;
}