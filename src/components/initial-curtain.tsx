"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const VISIT_KEY = "binary-studio-first-visit-seen";
const CURTAIN_ENTER_MS = 650;
const CURTAIN_TOTAL_MS = 1100;

type CurtainStage = "blocking" | "revealing" | "hidden";

function shouldUseLiteMode() {
  const nav = navigator as Navigator & {
    connection?: {
      saveData?: boolean;
      effectiveType?: string;
    };
    deviceMemory?: number;
    hardwareConcurrency?: number;
  };

  const connection = nav.connection;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(connection?.saveData);
  const slowNetwork = connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g";
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const lowCpu = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;

  return reducedMotion || saveData || slowNetwork || lowMemory || lowCpu;
}

export function InitialCurtain() {
  const pathname = usePathname();
  const isHomeRoute = pathname === "/";
  const [stage, setStage] = useState<CurtainStage>("hidden");

  useEffect(() => {
    if (!isHomeRoute) {
      return undefined;
    }

    const liteMode = shouldUseLiteMode();
    const hasSeen = window.sessionStorage.getItem(VISIT_KEY) === "1";

    if (hasSeen || liteMode) {
      window.sessionStorage.setItem(VISIT_KEY, "1");
      return undefined;
    }

    const showTimeout = window.setTimeout(() => {
      setStage("blocking");
    }, 0);

    const revealTimeout = window.setTimeout(() => {
      setStage("revealing");
    }, CURTAIN_ENTER_MS);

    let doneTimeout = 0;

    const dismiss = () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(revealTimeout);
      window.clearTimeout(doneTimeout);

      setStage("hidden");
      window.sessionStorage.setItem(VISIT_KEY, "1");
    };

    doneTimeout = window.setTimeout(() => {
      dismiss();
    }, CURTAIN_TOTAL_MS);

    window.addEventListener("pointerdown", dismiss, { once: true });
    window.addEventListener("keydown", dismiss, { once: true });
    window.addEventListener("wheel", dismiss, { passive: true, once: true });

    return () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(revealTimeout);
      window.clearTimeout(doneTimeout);

      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("wheel", dismiss);
    };
  }, [isHomeRoute]);

  if (stage === "hidden") {
    return null;
  }

  if (!isHomeRoute) {
    return null;
  }

  const revealClass = stage === "revealing" ? " initial-curtain--revealing" : "";
  const firstLineStyle = {
    "--target-width": "22ch",
    "--delay": "90ms",
  } as CSSProperties;
  const secondLineStyle = {
    "--target-width": "20ch",
    "--delay": "260ms",
  } as CSSProperties;
  const thirdLineStyle = {
    "--target-width": "17ch",
    "--delay": "420ms",
  } as CSSProperties;

  return (
    <div
      className={`initial-curtain${revealClass}`}
      role="status"
      aria-label="Loading Binary Studio"
      aria-live="polite"
    >
      <div className="initial-curtain__wash" />
      <div className="initial-curtain__split initial-curtain__split--left">
        <div className="initial-curtain__panel initial-curtain__panel--terminal">
          <p className="initial-curtain__panel-label">Code Sync</p>
          <div className="initial-curtain__terminal" aria-hidden="true">
            <p className="initial-curtain__prompt">$ compiling home.experience.tsx</p>
            <p className="initial-curtain__line" style={firstLineStyle}>
              <span className="initial-curtain__code-text">{"const reveal = createPremiumReveal();"}</span>
            </p>
            <p className="initial-curtain__line" style={secondLineStyle}>
              <span className="initial-curtain__code-text">{'hydrate({ perf: "stable" });'}</span>
            </p>
            <p className="initial-curtain__line" style={thirdLineStyle}>
              <span className="initial-curtain__code-text">{'render("Binary Studio")'}</span>
              <span className="initial-curtain__cursor" />
            </p>
          </div>
        </div>
      </div>

      <div className="initial-curtain__split initial-curtain__split--right">
        <div className="initial-curtain__panel initial-curtain__panel--skeleton" aria-hidden="true">
          <p className="initial-curtain__panel-label">Interface Boot</p>
          <div className="initial-curtain__skeleton-stack">
            <div className="initial-curtain__skeleton initial-curtain__skeleton--title" />
            <div className="initial-curtain__skeleton initial-curtain__skeleton--line" />
            <div className="initial-curtain__skeleton initial-curtain__skeleton--line short" />
            <div className="initial-curtain__skeleton-grid">
              <div className="initial-curtain__skeleton initial-curtain__skeleton--card" />
              <div className="initial-curtain__skeleton initial-curtain__skeleton--card" />
              <div className="initial-curtain__skeleton initial-curtain__skeleton--card" />
            </div>
          </div>
        </div>
      </div>

      <div className="initial-curtain__seam" />

      <div className="initial-curtain__center">
        <p className="initial-curtain__title">Binary Studio</p>
        <p className="initial-curtain__tagline">Engineering elegant systems at speed.</p>
      </div>
    </div>
  );
}
