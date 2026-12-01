import React from "react";
import "../css/News.css";
import { newsItems } from "../siteConfig";

function NewsSegment({ segment }) {
  if (segment.href) {
    return <a className="news-ref" href={segment.href} target="_blank" rel="noreferrer">{segment.text}</a>;
  }
  if (segment.strong) return <strong className="news-ref">{segment.text}</strong>;
  return segment.text;
}

export default function News() {
  return (
    <section className="News" id="news" aria-labelledby="news-heading">
      <h2 className="card-title" id="news-heading">News</h2>
      <ul className="news-list">
        {newsItems.map(({ date, segments, highlighted }) => (
          <li key={`${date}-${segments.map(segment => segment.text).join("")}`} className={highlighted ? "news-highlighted" : undefined}>
            <time className="news-time" dateTime={date.replace(".", "-")}>{date}</time>
            <div className="news-content">
              {segments.map((segment, index) => <NewsSegment segment={segment} key={index} />)}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
