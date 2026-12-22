import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import './OrbitalGraphic.css';

export function OrbitalGraphic() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 60]);
  const parallaxRotate = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 18]);

  return (
    <motion.div
      className="orbital-stage"
      aria-hidden="true"
      style={{ y: parallaxY }}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="orbital-glow" />

      <motion.div className="orbital-rotator" style={{ rotate: parallaxRotate }}>
        <svg
          className="orbital-svg"
          viewBox="0 0 420 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B6FF4A" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#B6FF4A" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#B6FF4A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="arcSweep" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B6FF4A" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#B6FF4A" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#B6FF4A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Ambient center glow */}
          <circle cx="210" cy="210" r="145" fill="url(#coreGlow)" />

          {/* Outer precision ring with ticks */}
          <g className="orbital-ring orbital-ring--slow">
            <circle
              cx="210"
              cy="210"
              r="192"
              stroke="rgba(182, 255, 74, 0.22)"
              strokeWidth="1"
              strokeDasharray="3 9"
            />
            <circle
              cx="210"
              cy="210"
              r="182"
              stroke="rgba(242, 246, 243, 0.08)"
              strokeWidth="1"
            />
            <path
              d="M210 14V26 M210 394V406 M14 210H26 M394 210H406"
              stroke="#B6FF4A"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
          </g>

          {/* Mid-outer radar sweep arc */}
          <g className="orbital-ring orbital-ring--reverse">
            <circle
              cx="210"
              cy="210"
              r="152"
              stroke="url(#arcSweep)"
              strokeWidth="1.75"
              strokeDasharray="175 110 42 85"
              strokeLinecap="round"
            />
            <circle cx="362" cy="210" r="3.5" fill="#B6FF4A" />
            <circle cx="58" cy="210" r="2.5" fill="#B6FF4A" fillOpacity="0.55" />
          </g>

          {/* Middle segmented telemetry ring */}
          <g className="orbital-ring orbital-ring--medium">
            <circle
              cx="210"
              cy="210"
              r="116"
              stroke="rgba(182, 255, 74, 0.34)"
              strokeWidth="1.25"
              strokeDasharray="12 10 48 10"
            />
            <path
              d="M210 86 L214 94 L206 94 Z"
              fill="#B6FF4A"
              fillOpacity="0.85"
            />
          </g>

          {/* Inner octagon / shield geometry */}
          <g className="orbital-ring orbital-ring--inner">
            <polygon
              points="210,132 265,155 288,210 265,265 210,288 155,265 132,210 155,155"
              stroke="rgba(182, 255, 74, 0.42)"
              strokeWidth="1.2"
              fill="rgba(182, 255, 74, 0.03)"
            />
            <circle
              cx="210"
              cy="210"
              r="54"
              stroke="rgba(242, 246, 243, 0.14)"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
          </g>

          {/* Crosshair axes */}
          <line
            x1="210"
            y1="52"
            x2="210"
            y2="368"
            stroke="rgba(182, 255, 74, 0.09)"
            strokeWidth="1"
          />
          <line
            x1="52"
            y1="210"
            x2="368"
            y2="210"
            stroke="rgba(182, 255, 74, 0.09)"
            strokeWidth="1"
          />

          {/* Core lock node */}
          <circle
            cx="210"
            cy="210"
            r="16"
            stroke="#B6FF4A"
            strokeWidth="1.5"
            fill="rgba(8, 10, 9, 0.9)"
          />
          <circle className="orbital-core-dot" cx="210" cy="210" r="5" fill="#B6FF4A" />
        </svg>
      </motion.div>

      <div className="orbital-readout orbital-readout--top">
        <span>NODE // KPRIET</span>
        <span>STATUS: ACTIVE</span>
      </div>
      <div className="orbital-readout orbital-readout--bottom">
        <span>11.0168° N</span>
        <span>76.9558° E</span>
      </div>
    </motion.div>
  );
}
