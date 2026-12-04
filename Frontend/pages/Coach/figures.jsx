/* PAGE — Draws GeoGebra figures and thermodynamics (P-V) diagrams inside coach answers. */

import { useState, useRef, useEffect } from "react";
import { GGB_SCRIPT, GGB_MAX_REPORTED, geogebraCommands, isSpatial, buildFigure } from "../../geogebra.js";
import { parseThermo, thermoFigure } from "../../visuals.js";

/* ── GeoGebra figures: ```geogebra / ```geogebra-3d blocks (see prompts.py rule 7; logic in geogebra.js) ── */
let ggbLoader = null;

let ggbCounter = 0;

function loadGeoGebra() {
  if (window.GGBApplet) return Promise.resolve();
  ggbLoader ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = GGB_SCRIPT;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => { ggbLoader = null; script.remove(); reject(new Error("GeoGebra could not be loaded")); };
    document.head.appendChild(script);
  });
  return ggbLoader;
}

export function GeoGebraFigure({ code, is3d }) {
  const [ids] = useState(() => { ggbCounter += 1; return { container: `ggb-box-${ggbCounter}`, applet: `ggbApplet${ggbCounter}` }; });
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  const [unbuilt, setUnbuilt] = useState([]);

  useEffect(() => {
    let cancelled = false;
    setUnbuilt([]);
    loadGeoGebra().then(() => {
      if (cancelled || !ref.current) return;
      const commands = geogebraCommands(code);
      const applet = new window.GGBApplet({
        id: ids.applet,
        // A figure in space needs the 3D app whichever fence the model wrote it in.
        appName: is3d || isSpatial(commands) ? "3d" : "graphing",
        width: Math.max(260, ref.current.clientWidth), height: 340,
        showToolBar: false, showAlgebraInput: false, showMenuBar: false,
        showResetIcon: true, enableShiftDragZoom: true, showZoomButtons: true, enableRightClick: false,
        appletOnLoad: (api) => {
          const skipped = buildFigure(api, commands);
          if (!cancelled && skipped.length) setUnbuilt(skipped);
        },
      }, true);
      applet.inject(ref.current);
    }).catch(() => { if (!cancelled) setFailed(true); });
    const node = ref.current;
    return () => { cancelled = true; if (node) node.innerHTML = ""; };
  }, [code, is3d, ids]);

  if (failed) {
    return (
      <div>
        <p className="text-xs eai-muted">Couldn't load the interactive graph (GeoGebra is unreachable). Commands:</p>
        <pre><code>{code}</code></pre>
      </div>
    );
  }
  return (
    <div>
      <div id={ids.container} ref={ref} style={{ width: 520, maxWidth: "100%", height: 340, borderRadius: 12, overflow: "hidden", background: "#fff" }} />
      {/* Whatever did build is still worth looking at, so the figure stays and the rest is
          reported quietly underneath. */}
      {unbuilt.length > 0 && (
        <p className="text-xs eai-muted" style={{ marginTop: 6 }}>
          Part of this figure couldn't be drawn: {unbuilt.slice(0, GGB_MAX_REPORTED).join("; ")}
          {unbuilt.length > GGB_MAX_REPORTED ? ` (and ${unbuilt.length - GGB_MAX_REPORTED} more)` : ""}
        </p>
      )}
    </div>
  );
}

/* A P-V diagram computed in visuals.js (Carnot cycle or one process), drawn by GeoGebra. */
export function ThermoFigure({ code }) {
  const process = parseThermo(code);
  if (!process) return <div><p className="text-xs eai-muted">This diagram could not be drawn:</p><pre><code>{code}</code></pre></div>;
  const figure = thermoFigure(process);
  return (
    <div>
      <GeoGebraFigure code={figure.code} is3d={false} />
      <table style={{ marginTop: 6, fontSize: 13 }}><tbody>
        {figure.facts.map(([label, value]) => <tr key={label}><td>{label}</td><td style={{ paddingLeft: 12 }}><strong>{value}</strong></td></tr>)}
      </tbody></table>
      <p className="text-xs eai-muted">{figure.axes}. Computed from the values in the exercise.</p>
    </div>
  );
}
