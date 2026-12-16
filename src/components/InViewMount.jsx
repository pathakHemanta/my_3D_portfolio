import { Component, Suspense, useEffect, useRef, useState } from "react";

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Keep the poster visible while the module and model load, or if WebGL fails.
function Scene({ children, poster }) {
  const [ready, setReady] = useState(false);
  return (
    <>
      {!ready && poster}
      <Suspense fallback={null}>{children(setReady)}</Suspense>
    </>
  );
}

function InViewMount({ children, className, poster, eager = false }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver || navigator.connection?.saveData) return;
    const media = window.matchMedia(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let visible = false;
    const update = () => setActive(visible && media.matches);
    // Unmount offscreen canvases to stop their frame loops. useGLTF caches the models.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);

  const image = poster && (
    <img
      src={poster}
      alt=""
      loading={eager ? "eager" : "lazy"}
      className="absolute inset-0 h-full w-full object-contain"
    />
  );

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <SceneBoundary fallback={image}>
        {active ? <Scene poster={image}>{children}</Scene> : image}
      </SceneBoundary>
    </div>
  );
}

export default InViewMount;
