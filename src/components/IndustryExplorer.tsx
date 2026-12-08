import { useEffect, useMemo, useState } from "react";
import { industries, type AiType } from "../data/industries";

const aiTypes: AiType[] = [
  "Text and chat",
  "Documents and data entry",
  "Images and video",
  "Voice and speech",
  "Prediction",
  "Search and Q&A",
  "Optimization",
  "Anomaly detection",
  "Agents with approval",
];

export default function IndustryExplorer() {
  const [industry, setIndustry] = useState("all");
  const [type, setType] = useState("all");

  useEffect(() => {
    function readHash() {
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const nextIndustry = hash.get("industry") ?? "all";
      const nextType = hash.get("type") ?? "all";
      setIndustry(industries.some((item) => item.slug === nextIndustry) ? nextIndustry : "all");
      setType(aiTypes.includes(nextType as AiType) ? nextType : "all");
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const filtered = useMemo(
    () => industries.filter((item) => industry === "all" || item.slug === industry)
      .map((item) => ({
        ...item,
        examples: item.examples.filter((example) => type === "all" || example.type === type),
      }))
      .filter((item) => item.examples.length > 0),
    [industry, type],
  );
  const exampleCount = filtered.reduce((total, item) => total + item.examples.length, 0);

  function updateFilters(nextIndustry: string, nextType: string) {
    setIndustry(nextIndustry);
    setType(nextType);
    const params = new URLSearchParams();
    if (nextIndustry !== "all") params.set("industry", nextIndustry);
    if (nextType !== "all") params.set("type", nextType);
    const hash = params.toString();
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash ? `#${hash}` : ""}`);
  }

  return (
    <div className="industry-explorer">
      <div className="filter-group">
        <h2 className="filter-label" id="industry-filter-label">Industry</h2>
        <div aria-labelledby="industry-filter-label" className="industry-scroller" role="group">
          <button aria-pressed={industry === "all"} className="filter-chip" onClick={() => updateFilters("all", type)} type="button">All industries</button>
          {industries.map((item) => (
            <button
              aria-pressed={industry === item.slug}
              className="filter-chip"
              key={item.slug}
              onClick={() => updateFilters(item.slug, type)}
              type="button"
            >{item.shortName}</button>
          ))}
        </div>
      </div>
      <div className="filter-group">
        <h2 className="filter-label" id="type-filter-label">AI type</h2>
        <div aria-labelledby="type-filter-label" className="industry-scroller" role="group">
          <button aria-pressed={type === "all"} className="filter-chip" onClick={() => updateFilters(industry, "all")} type="button">All types</button>
          {aiTypes.map((item) => (
            <button
              aria-pressed={type === item}
              className="filter-chip"
              key={item}
              onClick={() => updateFilters(industry, item)}
              type="button"
            >{item}</button>
          ))}
        </div>
      </div>
      <p aria-atomic="true" aria-live="polite" className="industry-results__summary">
        Showing <strong>{filtered.length} {filtered.length === 1 ? "industry" : "industries"}</strong>
        <span aria-hidden="true"> / </span>
        <strong>{exampleCount} {exampleCount === 1 ? "result" : "results"}</strong>
      </p>
      <div className="industry-results">
        {filtered.map((item) => (
          <section aria-labelledby={`industry-${item.slug}`} className="industry-result" key={item.slug}>
            <div className="industry-result__head">
              <div>
                <span className="eyebrow">{item.name}</span>
                <h2 id={`industry-${item.slug}`}>{item.name}</h2>
              </div>
              {item.linked && <a className="text-link" href={`/industries/${item.slug}/`}>Explore {item.shortName}<span aria-hidden="true">↗</span></a>}
            </div>
            <div className="use-case-grid">
              {item.examples.map((example, index) => (
                <article className="use-case-card" key={`${example.type}-${index}`}>
                  <span className="use-case-type">{example.type}</span>
                  <p>{example.text}</p>
                </article>
              ))}
            </div>
            <p className="academy-session"><strong>Academy session:</strong> {item.academy}</p>
          </section>
        ))}
        {filtered.length === 0 && <p>No results match these filters. Choose a different industry or AI type.</p>}
      </div>
    </div>
  );
}
