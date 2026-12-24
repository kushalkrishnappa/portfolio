export default function Impact() {
  return (
    <section aria-labelledby="h-impact">
      <h2 id="h-impact" className="sr">Headline results</h2>
      <div className="figs">
        <div className="fig big">
          <p className="num">5 h+ → ~10 min</p>
          <p className="list"><b>Testbed recovery, 9,000+ VM fleet</b> <span>Pure Storage</span> <a href="#case-fleet">fleet reconciliation</a></p>
        </div>
        <div className="fig"><p className="num">9 of 12</p><p>engineers adopted the dev harness I co-built</p><a className="list" href="#case-harness"><span>RoonCyber.AI</span> <span>dev harness</span></a></div>
        <div className="fig"><p className="num">0 dupes</p><p>or dropped alerts, by design</p><a className="list" href="#case-alerts"><span>RoonCyber.AI</span> <span>alerting</span></a></div>
        <div className="fig"><p className="num">3 weeks</p><p>takeover to launch, on the board&apos;s date</p><a className="list" href="#case-identities"><span>RoonCyber.AI</span> <span>AI Identities launch</span></a></div>
        <div className="fig"><p className="num">~7×</p><p>fewer peak DB reads after the retry-storm fix</p><a className="list" href="#case-rollout"><span>Pure Storage</span> <span>rollout-safety gate</span></a></div>
      </div>
    </section>
  );
}
