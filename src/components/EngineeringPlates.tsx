import { useEffect, useState } from 'react';
import { ProjectPlateType } from '../data/portfolio';

interface ProjectPlateProps {
  type: ProjectPlateType;
  className?: string;
}

/**
 * Architectural & technical monograph SVG plates tailored to each real project
 * in Manan Patel's portfolio. Used when no external photograph is configured.
 */
export function ProjectPlate({ type, className = '' }: ProjectPlateProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#10243A] drafting-grid-dark select-none ${className}`}
      aria-hidden="true"
    >
      {type === 'metro-twin' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="metroGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B69A70" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#B69A70" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {/* Reference axes */}
          <line x1="48" y1="312" x2="592" y2="312" stroke="#F8F8F5" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="48" y1="60" x2="48" y2="312" stroke="#F8F8F5" strokeOpacity="0.22" strokeWidth="1" />
          {/* Horizontal grid lines */}
          {[110, 160, 210, 260].map((y) => (
            <line key={y} x1="48" y1={y} x2="592" y2={y} stroke="#F8F8F5" strokeOpacity="0.07" strokeDasharray="4 6" />
          ))}
          {/* Stochastic CIR simulation paths */}
          <path d="M48 265 Q120 250 180 220 T310 175 T450 140 T590 105" fill="none" stroke="#F8F8F5" strokeOpacity="0.18" strokeWidth="1" />
          <path d="M48 272 Q130 265 200 245 T340 205 T470 188 T590 158" fill="none" stroke="#F8F8F5" strokeOpacity="0.16" strokeWidth="1" />
          <path d="M48 258 Q115 230 190 196 T330 145 T460 112 T590 88" fill="none" stroke="#F8F8F5" strokeOpacity="0.14" strokeWidth="1" />
          <path d="M48 275 Q140 270 220 260 T360 232 T490 218 T590 198" fill="none" stroke="#F8F8F5" strokeOpacity="0.12" strokeWidth="1" />
          {/* Primary exposure envelope */}
          <path
            d="M48 268 C150 248, 220 198, 320 165 C420 132, 500 120, 590 96 L590 312 L48 312 Z"
            fill="url(#metroGrad)"
          />
          <path
            d="M48 268 C150 248, 220 198, 320 165 C420 132, 500 120, 590 96"
            fill="none"
            stroke="#B69A70"
            strokeWidth="2.2"
          />
          {/* Milestone verticals */}
          {[
            { x: 185, y: 215, label: 'Tunnel-West', pct: '46.2%' },
            { x: 350, y: 155, label: 'Viaduct-South', pct: '22.1%' },
            { x: 495, y: 118, label: 'Station-Core', pct: '18.9%' }
          ].map((m) => (
            <g key={m.label}>
              <line x1={m.x} y1={m.y} x2={m.x} y2="312" stroke="#B69A70" strokeOpacity="0.55" strokeDasharray="3 4" />
              <circle cx={m.x} cy={m.y} r="4.5" fill="#10243A" stroke="#B69A70" strokeWidth="2" />
              <text x={m.x} y={m.y - 22} textAnchor="middle" fill="#F8F8F5" fontSize="11" fontFamily="IBM Plex Mono, monospace" opacity="0.88">
                {m.pct}
              </text>
              <text x={m.x} y="330" textAnchor="middle" fill="#F8F8F5" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.65">
                {m.label}
              </text>
            </g>
          ))}
          {/* Top-left annotation */}
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 01 - CIR DELAY &amp; NASH BARGAINING (3,000 PATHS / 0.36 s)
          </text>
        </svg>
      )}

      {type === 'convective' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Concentric isobars */}
          <g fill="none" stroke="#F8F8F5" strokeOpacity="0.16" strokeWidth="1">
            <ellipse cx="320" cy="200" rx="235" ry="125" transform="rotate(-8 320 200)" />
            <ellipse cx="320" cy="200" rx="185" ry="96" transform="rotate(-8 320 200)" />
            <ellipse cx="320" cy="200" rx="135" ry="68" transform="rotate(-8 320 200)" stroke="#B69A70" strokeOpacity="0.55" />
            <ellipse cx="320" cy="200" rx="85" ry="42" transform="rotate(-8 320 200)" stroke="#B69A70" strokeOpacity="0.8" strokeWidth="1.5" />
            <ellipse cx="320" cy="200" rx="38" ry="18" transform="rotate(-8 320 200)" fill="#B69A70" fillOpacity="0.18" stroke="#B69A70" />
          </g>
          {/* Wind vector field arrows */}
          <g stroke="#F8F8F5" strokeOpacity="0.38" strokeWidth="1.2">
            {[
              [120, 120, 165, 136],
              [155, 275, 202, 256],
              [485, 118, 444, 140],
              [510, 268, 466, 246],
              [290, 92, 312, 125],
              [348, 305, 330, 270]
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
            ))}
          </g>
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 02 - ISOBARIC PHASE SPACE (ΔP −3 hPa/MO · +0.3σ WIND)
          </text>
          <text x="48" y="346" fill="#F8F8F5" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.62">
            ERA5-LAND REANALYSIS · 2000-2024 · MEAN INDEX 0.56
          </text>
        </svg>
      )}

      {type === 'boiler-twin' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Vessel schematic */}
          <rect x="140" y="95" width="360" height="175" rx="84" fill="none" stroke="#F8F8F5" strokeOpacity="0.45" strokeWidth="1.6" />
          <rect x="160" y="115" width="320" height="135" rx="64" fill="none" stroke="#B69A70" strokeOpacity="0.45" strokeDasharray="5 5" strokeWidth="1.2" />
          {/* Internal heat exchange tubes */}
          {[148, 174, 200, 226].map((y) => (
            <line key={y} x1="178" y1={y} x2="462" y2={y} stroke="#F8F8F5" strokeOpacity="0.18" strokeWidth="1.2" />
          ))}
          {/* Sensor nodes */}
          {[
            [225, 148],
            [320, 174],
            [415, 200],
            [270, 226],
            [375, 148]
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="7" fill="#10243A" stroke="#B69A70" strokeWidth="1.8" />
              <circle cx={cx} cy={cy} r="2" fill="#B69A70" />
            </g>
          ))}
          {/* Feedback loop connector */}
          <path d="M500 182 H555 V310 H95 V182 H140" fill="none" stroke="#B69A70" strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="320" y="328" textAnchor="middle" fill="#F8F8F5" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.72">
            PINN + LSTM + BAYESIAN-XGBOOST ADAPTATION LOOP
          </text>
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 03 - ASME-CONSTRAINED TWIN (94.2% · &lt;100 ms)
          </text>
        </svg>
      )}

      {type === 'uhi' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Spatiotemporal thermal matrix */}
          {Array.from({ length: 12 }).map((_, col) =>
            Array.from({ length: 6 }).map((__, row) => {
              const dx = col - 5.5;
              const dy = row - 2.6;
              const dist = Math.sqrt(dx * dx + dy * dy);
              const intensity = Math.max(0.08, 1 - dist / 6.2);
              const isCore = dist < 2.2;
              return (
                <rect
                  key={`${col}-${row}`}
                  x={92 + col * 38}
                  y={76 + row * 38}
                  width="32"
                  height="32"
                  fill={isCore ? '#B69A70' : '#F8F8F5'}
                  fillOpacity={isCore ? intensity * 0.65 : intensity * 0.18}
                  stroke="#F8F8F5"
                  strokeOpacity="0.08"
                />
              );
            })
          )}
          {/* Core isotherm ring */}
          <circle cx="320" cy="184" r="76" fill="none" stroke="#F8F8F5" strokeOpacity="0.5" strokeDasharray="4 4" strokeWidth="1" />
          <text x="320" y="188" textAnchor="middle" fill="#10243A" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            45°C LST
          </text>
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 04 - UHI &amp; UTCI MATRIX (2018-2024 · +2.5°C UHI)
          </text>
          <text x="48" y="346" fill="#F8F8F5" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.62">
            MODIS · SENTINEL-5P (NO₂ / HCHO) · ERA5
          </text>
        </svg>
      )}

      {type === 'carbon' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Floodplain contour bands */}
          <path d="M40 245 Q150 180 280 215 T520 175 L600 160" fill="none" stroke="#B69A70" strokeWidth="2.2" />
          <path d="M40 272 Q150 210 280 242 T520 205 L600 192" fill="none" stroke="#B69A70" strokeOpacity="0.45" strokeWidth="1.2" />
          <path d="M40 218 Q150 150 280 186 T520 144 L600 130" fill="none" stroke="#F8F8F5" strokeOpacity="0.32" strokeWidth="1.1" />
          <path d="M40 190 Q150 122 280 158 T520 116 L600 100" fill="none" stroke="#F8F8F5" strokeOpacity="0.18" strokeWidth="1" />
          <path d="M40 298 Q150 240 280 268 T520 232 L600 220" fill="none" stroke="#F8F8F5" strokeOpacity="0.16" strokeWidth="1" />
          {/* Study year markers */}
          {[
            { x: 110, y: 150, year: '1996' },
            { x: 265, y: 120, year: '2010' },
            { x: 420, y: 100, year: '2020' },
            { x: 545, y: 84, year: '2030' }
          ].map((pt) => (
            <g key={pt.year}>
              <line x1={pt.x} y1={pt.y} x2={pt.x} y2="305" stroke="#F8F8F5" strokeOpacity="0.12" strokeDasharray="3 4" />
              <circle cx={pt.x} cy={pt.y + 42} r="3.5" fill="#B69A70" />
              <text x={pt.x} y="325" textAnchor="middle" fill="#F8F8F5" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.72">
                {pt.year}
              </text>
            </g>
          ))}
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 05 - KAZIRANGA LULC &amp; CARBON (−2.73 Mt BY 2030)
          </text>
        </svg>
      )}

      {type === 'water-quality' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Stratigraphic cross-section */}
          <rect x="70" y="96" width="500" height="44" fill="#B69A70" fillOpacity="0.18" stroke="#F8F8F5" strokeOpacity="0.24" />
          <rect x="70" y="140" width="500" height="58" fill="#F8F8F5" fillOpacity="0.06" stroke="#F8F8F5" strokeOpacity="0.2" />
          <rect x="70" y="198" width="500" height="72" fill="#B69A70" fillOpacity="0.09" stroke="#B69A70" strokeOpacity="0.45" />
          <rect x="70" y="270" width="500" height="42" fill="#F8F8F5" fillOpacity="0.03" stroke="#F8F8F5" strokeOpacity="0.15" />
          {/* Piezometric line */}
          <path d="M70 156 Q210 172 340 165 T570 182" fill="none" stroke="#B69A70" strokeWidth="2" strokeDasharray="6 4" />
          {/* Sampling boreholes */}
          {[180, 320, 460].map((x) => (
            <g key={x}>
              <line x1={x} y1="84" x2={x} y2="260" stroke="#F8F8F5" strokeOpacity="0.55" strokeWidth="1.4" />
              <circle cx={x} cy="228" r="4" fill="#B69A70" />
            </g>
          ))}
          <text x="86" y="122" fill="#F8F8F5" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.72">
            SURFACE RUNOFF HORIZON
          </text>
          <text x="86" y="236" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" opacity="0.9">
            SUB-SURFACE AQUIFER STRATUM
          </text>
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 06 - HYDROLOGIC REVIEW (15 PEER-REVIEWED STUDIES)
          </text>
        </svg>
      )}

      {type === 'traffic-yolo' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Perspective highway lanes */}
          <line x1="250" y1="90" x2="60" y2="330" stroke="#F8F8F5" strokeOpacity="0.28" strokeWidth="1.4" />
          <line x1="390" y1="90" x2="580" y2="330" stroke="#F8F8F5" strokeOpacity="0.28" strokeWidth="1.4" />
          <line x1="320" y1="90" x2="320" y2="330" stroke="#B69A70" strokeOpacity="0.45" strokeDasharray="10 10" strokeWidth="1.4" />
          {/* Detection bounding boxes */}
          {[
            { x: 185, y: 205, w: 92, h: 64, label: 'CAR' },
            { x: 350, y: 162, w: 72, h: 98, label: 'TRUCK' },
            { x: 255, y: 128, w: 46, h: 42, label: '2W' },
            { x: 418, y: 224, w: 68, h: 52, label: 'AUTO' }
          ].map((box) => (
            <g key={box.label}>
              <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="#B69A70" fillOpacity="0.08" stroke="#B69A70" strokeWidth="1.6" />
              <text x={box.x + 4} y={box.y - 6} fill="#F8F8F5" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" opacity="0.88">
                {box.label}
              </text>
            </g>
          ))}
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 07 - YOLOv8 CORRIDOR DETECTION (S.G. HIGHWAY · 54%)
          </text>
        </svg>
      )}

      {type === 'rusle-basin' && (
        <svg viewBox="0 0 640 380" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path d="M120 90 C210 120 265 180 340 205 C420 230 480 270 530 315" fill="none" stroke="#B69A70" strokeWidth="2.4" />
          <path d="M215 70 C245 120 265 155 290 185" fill="none" stroke="#F8F8F5" strokeOpacity="0.45" strokeWidth="1.3" />
          <path d="M405 95 C380 140 365 170 335 202" fill="none" stroke="#F8F8F5" strokeOpacity="0.45" strokeWidth="1.3" />
          <ellipse cx="325" cy="195" rx="195" ry="112" fill="none" stroke="#F8F8F5" strokeOpacity="0.2" strokeDasharray="5 5" />
          <text x="48" y="42" fill="#B69A70" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
            PLATE 08 - SABARMATI BASIN RUSLE &amp; GEE
          </text>
        </svg>
      )}
    </div>
  );
}

interface SmartMediaProps {
  src?: string;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
  fit?: 'cover' | 'contain';
}

/**
 * Displays a real photograph when `src` is provided and loads cleanly;
 * automatically falls back to a styled architectural plate on error or empty src.
 */
export function SmartMedia({
  src,
  alt,
  fallback,
  className = '',
  fit = 'cover'
}: SmartMediaProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return <div className={`w-full h-full ${className}`}>{fallback}</div>;
  }

  if (fit === 'contain') {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center p-2">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-contain ${className}`}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
