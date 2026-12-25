import { useState, useEffect, useRef, lazy, Suspense } from "react";

import Aurora from "./bits/Aurora";
import ShapeBackground from "./theme/ShapeBackground.jsx";
import ShapeDefs from "./theme/ShapeDefs.jsx";
import useM3Theme from "./theme/useM3Theme.js";
import { useDesign } from "./theme/design.js";
import Cursor from "./components/cursor/Cursor.jsx";
import Flower from "./components/home/Flower.jsx";
import Dock from "./components/dock/Dock.jsx";
import Cards from "./components/cards/Cards.jsx";
import VideoPlayer from "./components/player/VideoPlayer.jsx";
import TextOverlay from "./components/text/Text.jsx";
import SiteIndex from "./components/text/SiteIndex.jsx";
import Gallery from "./components/gallery/Gallery.jsx";
const Phone = lazy(() => import("./components/phone/Phone.jsx"));
import Orbit from "./components/orbit/Orbit.jsx";
import Experience from "./components/experience/Experience.jsx";
import { picsLeft, picsRight } from "./data/Pictures.js";
import { colors } from "./data/Colors.js";
import { paths, tabFromPath, projectSlugFromPath, experiencePath } from "./data/Paths.js";
import { projects } from "./data/Cards.js";
import { applySeo, projectSeo } from "./data/Seo.js";
import "./App.css";

export default function App() {
  const design = useDesign();
  const initialPath = typeof window !== 'undefined' ? window.location.pathname : "/";
  const initialTab = tabFromPath(initialPath);
  const [currentTab, setCurrentTab] = useState(initialTab);
  const [cardSection, setCardSection] = useState(0);
  const [miscSection, setMiscSection] = useState("Gallery");
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeExperience, setActiveExperience] = useState(initialPath === experiencePath);
  let color = ["", "", ""];

  useEffect(() => {
    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;

    const isMacSafari =
      /Macintosh/.test(ua) &&
      /Safari/.test(ua) &&
      !/Chrome|Chromium|Edg/.test(ua);

    if (isIOS) document.body.classList.add("ios");
    if (isMacSafari) document.body.classList.add("mac");
  }, []);

  // Navigation and History API
  useEffect(() => {
    const newPath = paths[currentTab];
    // /projects/<slug> belongs to the Portfolios tab; Cards manages that URL.
    const onProjectPage =
      currentTab === "Portfolios" && projectSlugFromPath(window.location.pathname);
    const onExperience =
      currentTab === "Portfolios" && window.location.pathname === experiencePath;
    if (window.location.pathname !== newPath && !onProjectPage && !onExperience) {
      window.history.pushState({ tab: currentTab }, "", newPath);
    }
    
    // Per-route title, description, canonical and social tags
    // A project page keeps its own from the start: the card only opens after the
    // intro animation, and until then crawlers would see the Portfolios canonical.
    if (onProjectPage) applySeo(projectSeo(projects.find((p) => p.slug === onProjectPage)));
    else if (currentTab) applySeo(onExperience ? "Experience" : currentTab);
  }, [currentTab]);

  // Warm the phone chunk (three.js + model) once the user is on Misc, so
  // switching to Skills is instant without paying for it on Home.
  useEffect(() => {
    if (currentTab === "Misc") import("./components/phone/Phone.jsx");
  }, [currentTab]);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const tab = tabFromPath(path);
      setCurrentTab(tab);
      setActiveExperience(path === experiencePath);
    };

    window.addEventListener("popstate", handlePopState);
    handlePopState();

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Like project cards, the Experience overlay swaps the URL in place. Closing
  // it puts back whatever was underneath (the carousel or an open project).
  const pathUnderExperience = useRef(paths.Portfolios);
  const openExperience = () => {
    pathUnderExperience.current = window.location.pathname;
    window.history.replaceState(window.history.state, "", experiencePath);
    applySeo("Experience");
    setActiveExperience(true);
  };
  const closeExperience = () => {
    const path = pathUnderExperience.current;
    const slug = projectSlugFromPath(path);
    window.history.replaceState(window.history.state, "", path);
    applySeo(slug ? projectSeo(projects.find((p) => p.slug === slug)) : "Portfolios");
    setActiveExperience(false);
  };

  // Active Section calculation (For colors and text)
  let activeSectionKey = currentTab === "Portfolios" ? cardSection : currentTab;
  activeSectionKey = currentTab === "Misc" ? miscSection : activeSectionKey;
  // Material 3 design: the section's seed colour recolours the whole UI.
  useM3Theme(currentTab === "404" ? "404" : activeSectionKey, design === "m3");

  if (Object.prototype.hasOwnProperty.call(colors, activeSectionKey)) {
    color = colors[activeSectionKey];
  } else {
    color = ["#000", "#000", "#000"];
  }

  return (
    <div className=" w-screen h-screen overflow-hidden relative">
      <ShapeDefs />
      <Cursor />
      {(currentTab === "Home" || currentTab === "Portfolios") && <SiteIndex />}
      
      {/* Background stays completely static */}
      <div className="absolute inset-0 w-full h-full">
      {design === "m3" ? (
        <ShapeBackground />
      ) : (
        <Aurora colorStops={color} blend={1} amplitude={0.5} speed={1} />
      )}
      </div>
      
      {/* Only the UI contents lift up and out */}
      <main
        className={`absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.34,1.3,0.64,1)] origin-bottom ${
          (activeVideo || activeExperience)
            ? "translate-y-[-100vh] scale-90 opacity-0 pointer-events-none" 
            : "translate-y-0 scale-100 opacity-100"
        } ${currentTab === "Portfolios" ? "cards-page" : ""}`}
      >
        <div>
          <TextOverlay
            tab={currentTab}
            activeSectionKey={activeSectionKey}
            setMiscSection={setMiscSection}
            setActiveVideo={setActiveVideo}
            openExperience={openExperience}
          />

        {/* Show content based on active tab */}
        {currentTab === "Home" && <Flower />}
        {currentTab === "Portfolios" && (
          <Cards
            setCardSection={setCardSection}
            setActiveVideo={setActiveVideo}
            paused={Boolean(activeVideo || activeExperience)}
            isExperienceOpen={Boolean(activeExperience)}
          />
        )}
        {currentTab === "Misc" &&
          (miscSection === "Gallery" ? (
            <Gallery imagesLeft={picsLeft} imagesRight={picsRight} />
          ) : (
            <Suspense fallback={null}>
              <Phone />
            </Suspense>
          ))}
        {currentTab === "Contact" && <Orbit />}
        <div className="dock-background">
          <Dock selected={currentTab} setSelected={setCurrentTab} />
        </div>
      </div>
      </main>
      
      {activeVideo && (
        <VideoPlayer 
          media={activeVideo.media}
          initialIndex={activeVideo.startIndex}
          onClose={() => setActiveVideo(null)} 
        />
      )}

      {activeExperience && (
        <Experience onClose={closeExperience} />
      )}
    </div>
  );
}
