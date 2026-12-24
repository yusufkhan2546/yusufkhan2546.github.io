import { useEffect, useState } from "react";
import { ArrowUpRight, Camera, BriefcaseBusiness, RefreshCw } from "lucide-react";

const instagram = "https://www.instagram.com/yusufkhan_patanmayana/";
const linkedin = "https://www.linkedin.com/in/yusufkhan2546";

export function Social() {
  const [feed, setFeed] = useState({ loading: true, live: false, posts: [] });

  async function refresh() {
    setFeed((old) => ({ ...old, loading: true }));
    try {
      const response = await fetch("/api/instagram");
      if (!response.ok) throw Error("Feed unavailable");
      const data = await response.json();
      setFeed({ loading: false, live: !!data.live, posts: data.posts || [], updatedAt: data.updatedAt });
    } catch {
      setFeed({ loading: false, live: false, posts: [] });
    }
  }

  useEffect(() => { refresh(); }, []);

  return (
    <section className="addon-section social-page">
      <p className="section-intro">Recent moments and ideas from beyond the portfolio.</p>
      <div className="social-feed-head">
        <div>
          <span className="social-feed-kicker"><Camera aria-hidden="true" /> Instagram</span>
          <h2>From my feed</h2>
          {feed.live && feed.updatedAt && <small>Updated {new Date(feed.updatedAt).toLocaleDateString()}</small>}
        </div>
        <button className="chip" onClick={refresh} disabled={feed.loading}>
          <RefreshCw aria-hidden="true" /> {feed.loading ? "Loading…" : "Refresh"}
        </button>
      </div>
      {feed.posts.length ? (
        <div className="social-post-grid">
          {feed.posts.map((post) => (
            <a className="social-post" href={post.permalink} target="_blank" rel="noopener noreferrer" key={post.id}>
              <img src={post.image} alt={post.caption || "Instagram post by Yusuf Khan"} loading="lazy" />
              <span>{post.caption || "View this post on Instagram"}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : (
        <div className="social-feed-empty" role="status">
          <p>{feed.loading ? "Loading Instagram posts…" : "Instagram posts are unavailable right now."}</p>
          <a href={instagram} target="_blank" rel="noopener noreferrer">Visit Instagram <ArrowUpRight aria-hidden="true" /></a>
        </div>
      )}
      <a className="social-linkedin" href={linkedin} target="_blank" rel="noopener noreferrer">
        <BriefcaseBusiness aria-hidden="true" /> Follow my LinkedIn updates <ArrowUpRight aria-hidden="true" />
      </a>
    </section>
  );
}
