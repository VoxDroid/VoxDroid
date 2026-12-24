/**
 * GitHub renders $\color{…}{\sf{\text{Title}}}$ as coloured text, and some READMEs use it to tint
 * their headings. This site has no math renderer, so keep the words and drop the markup.
 */
export function plainMathText(markdown: string): string {
  return markdown.replace(
    /\$\\color\{[^{}$]*\}\{(?:\\[a-z]+\{)*\\text\{([^{}$]*)\}+\$/g,
    "$1",
  );
}
