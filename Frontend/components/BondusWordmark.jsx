/* SHARED COMPONENT — The Bondus wordmark (logo text). */



/* The "bondus" wordmark (the owl in a graduation cap is the o), drawn from /logos/bondus-wordmark.png as a mask so it takes the text
   colour of the theme: dark ink in light mode, cream in dark mode, from the one white picture. `height` is in px; the width follows
   the picture's shape (5326 x 1023). */
const WORDMARK_RATIO = 5326 / 1023;

export function BondusWordmark({ height = 28 }) {
  return <span role="img" aria-label="Bondus" className="eai-wordmark" style={{ height, width: Math.round(height * WORDMARK_RATIO) }} />;
}
