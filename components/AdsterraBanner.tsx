"use client";

import { useEffect, useRef, useState } from "react";

type BannerSize =
  | "728x90"
  | "468x60"
  | "320x50"
  | "160x300"
  | "160x600"
  | "300x250";

type AdsterraBannerSize = BannerSize | "responsive";

interface BannerConfig {
  key: string;
  width: number;
  height: number;
}

interface AdsterraOptions {
  key: string;
  format: "iframe";
  height: number;
  width: number;
  params: Record<string, never>;
}

declare global {
  interface Window {
    atOptions?: AdsterraOptions;
  }
}

const bannerConfigs: Record<BannerSize, BannerConfig> = {
  "728x90": { key: "0f2c6c3caf688ed668e1134c69e45b9c", width: 728, height: 90 },
  "468x60": { key: "db3ff1246a0081ce4ffa0c5168763039", width: 468, height: 60 },
  "320x50": { key: "b3b405a1a77ac3fbfd650ef557d3e866", width: 320, height: 50 },
  "160x300": { key: "7ce607bfc764dc7d4f0513aa96778448", width: 160, height: 300 },
  "160x600": { key: "f627d64a0e84504a213f60f9b5b55c9a", width: 160, height: 600 },
  "300x250": { key: "ef0bdaae8dfe5b1fcce5a9327bf34adc", width: 300, height: 250 },
};

let adScriptQueue: Promise<void> = Promise.resolve();

function enqueueBannerScript(container: HTMLDivElement, size: BannerSize) {
  let cancelled = false;
  let script: HTMLScriptElement | null = null;
  let finishCurrentLoad: (() => void) | undefined;

  const pendingLoad = adScriptQueue.then(
    () =>
      new Promise<void>((resolve) => {
        if (cancelled || !container.isConnected) {
          resolve();
          return;
        }

        const config = bannerConfigs[size];
        const options: AdsterraOptions = {
          key: config.key,
          format: "iframe",
          height: config.height,
          width: config.width,
          params: {},
        };
        window.atOptions = options;

        let settled = false;
        let timeoutId: number;
        const finish = (error?: Error) => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timeoutId);
          if (window.atOptions === options) delete window.atOptions;
          if (error && !cancelled) {
            console.error(`Adsterra ${size} banner failed to load.`, error);
          }
          resolve();
        };

        script = document.createElement("script");
        script.src = `https://bauval.org/22/${config.key}`;
        script.async = false;
        script.setAttribute("data-cfasync", "false");
        script.addEventListener("load", () => finish());
        script.addEventListener("error", () =>
          finish(new Error(`Unable to load ${script?.src ?? "the ad script"}.`)),
        );
        timeoutId = window.setTimeout(() => {
          script?.remove();
          finish(new Error(`Timed out loading the ${size} banner.`));
        }, 20000);
        finishCurrentLoad = () => finish();
        container.appendChild(script);
      }),
  );

  adScriptQueue = pendingLoad.catch((error: unknown) => {
    if (!cancelled) {
      console.error(`Unable to initialize the Adsterra ${size} banner.`, error);
    }
  });

  return () => {
    cancelled = true;
    if (script) {
      script.remove();
      finishCurrentLoad?.();
    }
    container.replaceChildren();
  };
}

function getResponsiveSize(width: number): BannerSize {
  if (width >= 768) return "728x90";
  if (width >= 640) return "468x60";
  return "320x50";
}

export default function AdsterraBanner({
  size,
  className = "",
}: {
  size: AdsterraBannerSize;
  className?: string;
}) {
  const [resolvedSize, setResolvedSize] = useState<BannerSize | null>(
    size === "responsive" ? null : size,
  );
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (size !== "responsive") {
      setResolvedSize(size);
      return;
    }

    const updateSize = () => setResolvedSize(getResponsiveSize(window.innerWidth));
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, [size]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !resolvedSize) return;

    let cancelLoad = () => {};
    let started = false;
    const startLoading = () => {
      if (started) return;
      started = true;
      cancelLoad = enqueueBannerScript(container, resolvedSize);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            startLoading();
          }
        },
        { rootMargin: "250px 0px" },
      );
      observer.observe(container);
      return () => {
        observer.disconnect();
        cancelLoad();
      };
    }

    startLoading();
    return () => cancelLoad();
  }, [resolvedSize]);

  const config = resolvedSize ? bannerConfigs[resolvedSize] : null;

  return (
    <aside
      aria-label="Advertisement"
      className={`mx-auto flex flex-col items-center gap-1.5 ${className}`}
      style={{ width: config ? `min(${config.width}px, 100vw)` : undefined }}
    >
      <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Advertisement
      </span>
      <div
        ref={containerRef}
        className={`w-full ${size === "responsive" ? "min-h-[50px] sm:min-h-[60px] md:min-h-[90px]" : ""}`}
        style={{ minHeight: config ? `${config.height}px` : undefined }}
      />
    </aside>
  );
}
