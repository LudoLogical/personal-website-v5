/**
 * A pattern matching any contiguous group of alphanumeric characters joined
 * by hyphens (e.g., "step-by-step"), excluding any adjacent punctuation.
 *
 * @remarks
 *
 * Trailing punctuation must be excluded b/c `text-wrap: balance` won't
 * break after a `<span>` with `whitespace-nowrap` that ends in punctuation
 * (e.g., a comma) in (at least) Chrome
 */
const HYPHENATED_TOKEN = /([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/u;

export type HyphenSafeProps = {
  /**
   * The text to be rendered by this {@link HyphenSafe}.
   */
  children: string;
};

/**
 * Renders the specified `children` such that every hyphenated word sequence
 * (e.g., "step-by-step") stays on a single line, while the rest of the text
 * wraps as usual.
 *
 * Exists b/c Mulish has no glyph for the non-breaking hyphen (U+2011), and
 * apps keep a word joiner (U+2060) when it is copied and pasted.
 */
const HyphenSafe = ({ children }: HyphenSafeProps) =>
  children.split(HYPHENATED_TOKEN).map((part, i) =>
    // Splitting on a capturing group puts the matches at odd indices
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );

export default HyphenSafe;
