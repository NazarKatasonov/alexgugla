import { useState } from "react";
import { NavLink, Link, Outlet } from "react-router-dom";
import Modal from "./Modal";
import ThemeToggle from "../ThemeToggle";
const references = [
  { text: "Alex G. (n.d.). Bio.", url: "https://www.alexgtour.org/bio" },
  { text: "Alex G. (n.d.). In Wikipedia. Retrieved December 10, 2026, from", url: "https://en.wikipedia.org/wiki/Alex_G" },
  { text: "Alex G. (2012). Trick. Bandcamp.", url: "https://sandy.bandcamp.com/album/trick" },
  { text: "Alex G. (2025, September 7). November Magazine.", url: "https://www.novembermag.com/content/alex-g" },
  { text: "Davis, T. (2022, April 12). The 10 best Alex G songs, ranked. Paste Magazine.", url: "https://pastemagazine.com/music/alex-g/best-songs-2" },
  { text: "Donelson, M. (n.d.). Alex G. AllMusic.", url: "https://www.allmusic.com/artist/mn0003292911" },
  { text: "Gill, P. (2025, July 28). Alex G confounds and amazes on ‘Headlights’. PopMatters.", url: "https://www.popmatters.com/alex-g-headlights-review" },
  { text: "Jones, A. (2025, July 14). Premature evaluation: Alex G Headlights. Stereogum.", url: "https://stereogum.com/2315239/premature-evaluation-alex-g-headlights/reviews/premature-evaluation" },
  { text: "McCarthy, N. (2025, July). Alex G – Headlights. Dork.", url: "https://readdork.com/reviews/alex-g-headlights" },
  { text: "Vozick-Levinson, S. (2025, July 16). Alex G’s ‘Headlights’ is a low-key gem in a catalog full of ’em. Rolling Stone.", url: "https://www.rollingstone.com/music/music-album-reviews/alex-g-headlights-review-1235382725/" },
  { text: "WRVU Nashville. (2020, January 20). An introduction to the vast world of unreleased (Sandy) Alex G.", url: "https://wrvu.org/?p=60578" },
];
export default function Layout() {
  const [refsOpen, setRefsOpen] = useState(false);

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          Alex G.
        </Link>
        <nav className="nav">
          <NavLink to="/who">Who is he</NavLink>
          <NavLink to="/where">Where is he from</NavLink>
          <NavLink to="/facts">Facts</NavLink>
          <NavLink to="/bio">Biography</NavLink>
          <NavLink to="/songs">Discography</NavLink>
          <ThemeToggle />
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <button className="btn" onClick={() => setRefsOpen(true)}>
          References
        </button>
      </footer>

      <Modal open={refsOpen} onClose={() => setRefsOpen(false)} title="References" wide>
        <ul className="refs">
          {references.map((ref) => (
            <li key={ref.url} className="ref-item">
              {ref.text}{" "}
              <a href={ref.url} target="_blank" rel="noopener noreferrer">
                {ref.url}
              </a>
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}