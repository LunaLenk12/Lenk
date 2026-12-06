"use client";
import { useEffect, useRef, useState } from "react";

// ✏️ Edit these
const NAME = "Lenk";
const HANDLE = "lunalenk12.mn";
const BIO = "Anyone can stand beside you in your failure, but only a real friend can stand beside you in your success without feeling smaller.";
const VIDEO_ID = "gcgKUcJKxIs";
const START = 47; // seconds
const LINKS = [
  { label: "TikTok", sub: "@lunalenk12", href: "https://www.tiktok.com/@lunalenk12" },
  { label: "Steam", sub: "profile", href: "https://steamcommunity.com/profiles/76561199550114114/" },
];

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Page() {
  const [entered, setEntered] = useState(false);
  const [typed, setTyped] = useState("");
  const player = useRef<any>(null);
  const apiReady = useRef(false);

  // load YouTube IFrame API
  useEffect(() => {
    const w = window as any;
    if (w.YT?.Player) { apiReady.current = true; return; }
    w.onYouTubeIframeAPIReady = () => { apiReady.current = true; };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(s);
  }, []);

  const enter = () => {
    if (entered) return;
    setEntered(true);
    const w = window as any;
    const make = () => {
      player.current = new w.YT.Player("yt", {
        videoId: VIDEO_ID,
        playerVars: { autoplay: 1, start: START, controls: 0, disablekb: 1, modestbranding: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: (e: any) => { e.target.seekTo(START); e.target.unMute(); e.target.playVideo(); },
          onStateChange: (e: any) => { if (e.data === 0) { e.target.seekTo(START); e.target.playVideo(); } },
        },
      });
    };
    if (w.YT?.Player) make();
    else {
      const t = setInterval(() => { if (w.YT?.Player) { clearInterval(t); make(); } }, 100);
    }
  };

  // click / tap / any key to enter
  useEffect(() => {
    if (entered) return;
    const h = () => enter();
    window.addEventListener("click", h);
    window.addEventListener("keydown", h);
    window.addEventListener("touchstart", h);
    return () => {
      window.removeEventListener("click", h);
      window.removeEventListener("keydown", h);
      window.removeEventListener("touchstart", h);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entered]);

  useEffect(() => {
    if (!entered) return;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(BIO.slice(0, i));
      if (i >= BIO.length) clearInterval(t);
    }, 35);
    return () => clearInterval(t);
  }, [entered]);

  return (
    <main className="stage">
      <div className="bg">{entered && <div id="yt" />}</div>
      <div className="shade" />

      {!entered ? (
        <p className="enter">click anywhere to enter</p>
      ) : (
        <section className="card">
          <img className="avatar" src="/avatar.jpg" alt={`${NAME} avatar`} />
          <h1>{NAME}</h1>
          <p className="handle">{HANDLE}</p>
          <p className="bio">
            {typed}
            <span className="caret">|</span>
            <span className="ghost">{BIO.slice(typed.length)}</span>
          </p>
          <ul>
            {LINKS.map((l, idx) => (
              <li key={l.href} style={{ ["--i" as string]: idx } as React.CSSProperties}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  <b>{l.label}</b>
                  <span>{l.sub}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
