import { readFileSync } from "node:fs";
import path from "node:path";

type StaticHtmlPageProps = {
  filePath: string;
};

function extractBody(html: string) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return bodyMatch?.[1] ?? html;
}

function normalizeHtml(html: string) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/\s(?:src|href)="script\.js[^"]*"/gi, "")
    .replace(/(src|href)="\.\.\/assets\//g, '$1="/assets/')
    .replace(/(src|href)="assets\//g, '$1="/assets/')
    .replace(/href="\.\.\/index\.html#/g, 'href="/#')
    .replace(/href="index\.html#/g, 'href="/#')
    .replace(/href="\.\.\/index\.html"/g, 'href="/"')
    .replace(/href="index\.html"/g, 'href="/"')
    .replace(/href="\.\.\/team\.html"/g, 'href="/team"')
    .replace(/href="team\.html"/g, 'href="/team"')
    .replace(/href="\.\.\/companies\/([^"]+)\.html"/g, 'href="/companies/$1"')
    .replace(/href="companies\/([^"]+)\.html"/g, 'href="/companies/$1"');
}

export default function StaticHtmlPage({ filePath }: StaticHtmlPageProps) {
  const absolutePath = path.join(process.cwd(), filePath);
  const html = readFileSync(absolutePath, "utf8");
  const body = normalizeHtml(extractBody(html));

  return <div dangerouslySetInnerHTML={{ __html: body }} />;
}
