import quoteData from '../data/quote.generated.json';

function QuoteCard() {
  return (
    <section className="section-shell">
      <article className="card quote-card accent-card">
        <div className="card-topline">
          <span className="card-badge">API Personalization</span>
        </div>
        <h2>Developer Inspiration</h2>
        <p className="quote-copy">“{quoteData.quote}”</p>
        <p className="quote-author">— {quoteData.author}</p>
        <p className="quote-meta">
          Loaded with Node.js and Axios from{' '}
          <a href={quoteData.attributionUrl} target="_blank" rel="noreferrer">
            {quoteData.attributionLabel}
          </a>
          .
        </p>
      </article>
    </section>
  );
}

export default QuoteCard;
