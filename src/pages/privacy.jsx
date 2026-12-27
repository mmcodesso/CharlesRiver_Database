import React, {useEffect, useState} from "react";
import Layout from "@theme/Layout";
import {choose, preference} from "../components/usage";

export default function Privacy() {
  const [mode, setMode] = useState("");
  useEffect(() => {
    const refresh = () => setMode(preference());
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  return (
    <Layout title="Privacy" description="How Charles River uses statistics and how to turn them off.">
      <main className="container margin-vert--lg">
        <div className="row"><article className="col col--8 col--offset-2">
          <h1>Privacy</h1>
          <p>We use statistics to improve the Charles River teaching resources. All pages and downloads work with statistics turned off.</p>
          <h2>Usage statistics</h2>
          <p>On educational pages we count page views, visible active time and clicks on selected learning resources and dataset downloads. Each event contains a random, single-use code, a timestamp and a page code. We do not collect search terms, form contents, full URLs or visitor identifiers through this feature.</p>
          <p>Statistics start automatically unless you opt out, your browser sends Global Privacy Control or Do Not Track, or local storage is blocked. Turning statistics off saves only your choice in this browser for this site. Clearing site data can reset the choice.</p>
          <p role="status">{{
            on: "Usage statistics are on.",
            off: "Usage statistics are off.",
            signal: "Your browser privacy signal has turned usage statistics off.",
            unavailable: "Usage statistics are off because this browser blocks local storage."
          }[mode]}</p>
          {(mode === "on" || mode === "off") && (
            <button className="button button--primary" type="button" onClick={() => setMode(choose(mode === "on"))}>
              {mode === "on" ? "Turn off usage statistics" : "Turn on usage statistics"}
            </button>
          )}
          <noscript>With JavaScript disabled, browser usage statistics are off.</noscript>
          <h2>Hosting and storage</h2>
          <p>Cloudflare handles normal network requests and supplies separate traffic estimates by page, country and device. The browser preference above applies to usage events. It does not disable hosting or network security.</p>
          <p>We store usage events and monthly reports privately on Cloudflare, with two private copies of each monthly event archive. Access is restricted to the site owner. We review retention after 30 days. Records are not automatically deleted.</p>
        </article></div>
      </main>
    </Layout>
  );
}
