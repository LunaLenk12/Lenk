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
  const [muted, setMuted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [playing, setPlaying] = useState(false);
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
        playerVars: { autoplay: 1, start: START, controls: 0, disablekb: 1, modestbranding: 1, playsinline: 1, rel: 0, fs: 0, iv_load_policy: 3 },
        events: {
          onError: () => setVideoError(true),
          onReady: (e: any) => { e.target.seekTo(START); e.target.unMute(); e.target.playVideo(); },
          onStateChange: (e: any) => { if (e.data === 1) setPlaying(true); if (e.data === 0) { e.target.seekTo(START); e.target.playVideo(); } },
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

  const toggleMute = () => {
    const pl = player.current;
    if (!pl) return;
    if (muted) { pl.unMute(); pl.playVideo(); } else pl.mute();
    setMuted(!muted);
  };

  return (
    <main className="stage">
      <div className={`bg ${playing ? "on" : ""}`}><div id="yt" /></div>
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
      {videoError && <p className="vidnote">video unavailable (embedding may be disabled)</p>}
      {entered && (
        <button className="mute" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
            {muted ? (
              <path d="m16 9 5 6M21 9l-5 6" />
            ) : (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            )}
          </svg>
        </button>
      )}
    </main>
  );
}
