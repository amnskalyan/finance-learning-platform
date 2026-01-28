const ModulesPage = () => {
  const videos = {
    basics: [
      { id: 1, title: 'Complete Stock Market Guide for Beginners', duration: '45:20', thumb: 'https://i.ytimg.com/vi/efdvCJmzf9k/hqdefault.jpg', url: 'https://youtu.be/efdvCJmzf9k?si=wTdHBI1qWzPjrIEF' },
      { id: 2, title: 'Technical Analysis Explained', duration: '38:15', thumb: 'https://i.ytimg.com/vi/SO0R7XANb20/hqdefault.jpg', url: 'https://youtu.be/SO0R7XANb20?si=VF0CBsFCC0inekQG' },
      { id: 3, title: 'Trading Psychology Masterclass', duration: '42:30', thumb: 'https://i.ytimg.com/vi/_YVQN6_nkfs/hqdefault.jpg', url: 'https://youtu.be/_YVQN6_nkfs?si=L214Bvf7Xuvt-zy0' },
      { id: 4, title: 'How the Economic Machine Works', duration: '30:00', thumb: 'https://i.ytimg.com/vi/PHe0bXAIuk0/hqdefault.jpg', url: 'https://www.youtube.com/watch?v=PHe0bXAIuk0' }
    ],
    funds: [
      { id: 1, title: 'Mutual Funds Complete Guide for Beginners', duration: '35:45', thumb: 'https://i.ytimg.com/vi/gJy06IaqEjs/hqdefault.jpg', url: 'https://youtu.be/gJy06IaqEjs?si=ybEL_novh_ir2ehT' },
      { id: 2, title: 'ETFs vs Mutual Funds - Which is Better?', duration: '28:20', thumb: 'https://i.ytimg.com/vi/Yt4SLOLpYBA/hqdefault.jpg', url: 'https://youtu.be/Yt4SLOLpYBA?si=kzbOQev4T0q_odwl' },
      { id: 3, title: 'Index Funds Explained - The Smart Way to Invest', duration: '32:15', thumb: 'https://i.ytimg.com/vi/0V1yd-Trxlg/hqdefault.jpg', url: 'https://youtu.be/0V1yd-Trxlg?si=b77OrgqbLqi4IOUY' }
    ]
  };

  const newsCards = [
    { title: 'Market Volatility', type: 'Insight', text: "VIX is down 5%. Markets are stabilizing after yesterday's tech sell-off." },
    { title: 'Crypto Regulation', type: 'News', text: 'New framework proposed for stablecoins in the EU region.' },
    { title: 'Earnings Week', type: 'Alert', text: 'Big tech earnings scheduled for Thursday. Expect gap openings.' },
    { title: 'Fed Rate Decision', type: 'Macro', text: 'Federal Reserve likely to hold rates steady this month. DXY weakening.' },
    { title: 'Oil Prices Surge', type: 'Commodities', text: 'Brent Crude breaks $85 resistance on supply concerns.' },
    { title: 'Sector Rotation', type: 'Insight', text: 'Money flowing from Tech into Healthcare and Utilities this week.' }
  ];

  const VideoCard = ({ v }) => (
    <a
      href={v.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card hover-card"
      style={{
        minWidth: '280px',
        display: 'block',
        padding: '0',
        overflow: 'hidden',
        cursor: 'pointer',
        textDecoration: 'none',
        color: 'inherit',
        border: '1px solid #E2E8F0',
        scrollSnapAlign: 'start',
        transition: 'transform 0.2s, box-shadow 0.2s'
      }}
    >
      <div style={{ position: 'relative', height: '160px' }}>
        <img src={v.thumb} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div className="flex-center" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)', transition: 'background 0.2s' }}>
          <i className="fas fa-play-circle" style={{ fontSize: 48, color: 'white', opacity: 0.9, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}></i>
        </div>
        <span style={{ position: 'absolute', bottom: '8px', right: '8px', background: 'rgba(0,0,0,0.7)', color: 'white', fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', fontWeight: '600' }}>
          {v.duration}
        </span>
      </div>
      <div style={{ padding: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', lineHeight: '1.4' }}>{v.title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: '500' }}>
          <span>Watch Video</span>
          <i className="fas fa-external-link-alt" style={{ fontSize: 14 }}></i>
        </div>
      </div>
    </a>
  );

  const NewsCard = ({ n, i }) => (
    <div
      className="card"
      style={{
        minWidth: '280px',
        background: i === 0 ? 'var(--color-primary-soft)' : 'white',
        border: '1px solid #E2E8F0',
        display: 'flex',
        flexDirection: 'column',
        scrollSnapAlign: 'start'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>{n.type}</span>
      </div>
      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem' }}>{n.title}</h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.5', flex: 1 }}>{n.text}</p>
    </div>
  );

  const ScrollableSection = ({ title, iconClass, children }) => (
    <section>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--color-text-primary)' }}>
        <div style={{ padding: '8px', background: '#EEF2FF', borderRadius: '8px', color: 'var(--color-primary)' }}>
          <i className={iconClass} style={{ fontSize: 24 }}></i>
        </div>
        {title}
      </h2>
      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          overflowX: 'auto',
          padding: '4px 4px 16px 4px',
          scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth',
          overscrollBehaviorX: 'contain',
          scrollbarWidth: 'thin'
        }}
      >
        {children}
      </div>
    </section>
  );

  return (
    <div className="animate-fade-in" style={{ padding: '0 1rem 4rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '0.5rem', letterSpacing: '-0.5px' }}>Learning Path</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>Master the market with curated knowledge and educational content.</p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        <ScrollableSection title="Trading Basics" iconClass="fas fa-book">
          {videos.basics.map((v) => (
            <div key={v.id} style={{ scrollSnapAlign: 'start' }}>
              <VideoCard v={v} />
            </div>
          ))}
        </ScrollableSection>

        <ScrollableSection title="Mutual Funds & ETFs" iconClass="fas fa-bolt">
          {videos.funds.map((v) => (
            <div key={v.id} style={{ scrollSnapAlign: 'start' }}>
              <VideoCard v={v} />
            </div>
          ))}
        </ScrollableSection>

        <ScrollableSection title="Daily News Snaps" iconClass="fas fa-newspaper">
          {newsCards.map((n, i) => (
            <div key={i} style={{ scrollSnapAlign: 'start' }}>
              <NewsCard n={n} i={i} />
            </div>
          ))}
        </ScrollableSection>
      </div>
    </div>
  );
};

export default ModulesPage;
