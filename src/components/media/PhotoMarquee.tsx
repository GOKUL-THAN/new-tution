import Image from 'next/image';

const ROWS = [
  [
    ['classroom', 'Interactive classroom'], ['writing', 'Daily practice'], ['lab', 'Science lab'],
    ['hands-up', 'Ask every doubt'], ['library-walk', 'Library time'], ['math-board', 'Concept clarity'],
    ['graduation', 'Goals achieved'],
  ],
  [
    ['students-class', 'Focused batches'], ['physics', 'Physics and maths'], ['online', 'Online revision'],
    ['kids-writing', 'Strong foundations'], ['open-books', 'Reading habits'], ['medical', 'Medical dreams'],
    ['lecture', 'Guided sessions'],
  ],
] as const;

/** Two rows of photos running in opposite directions. Pauses on hover. */
export default function PhotoMarquee() {
  return (
    <div className="marquee space-y-4 py-8">
      {ROWS.map((row, r) => (
        <div key={r} className="overflow-hidden">
          <div className={`marquee-track ${r ? 'marquee-reverse' : ''}`}>
            {/* The list is doubled so the loop has no gap. */}
            {[...row, ...row].map(([file, label], i) => (
              <figure key={i} className="marquee-card" aria-hidden={i >= row.length || undefined}>
                <Image src={`/media/photos/${file}.jpg`} alt={label} fill sizes="320px" className="object-cover" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
