import { useEffect, useRef, useState } from "react";
import { Pause, Play, Film, AlertCircle } from "lucide-react";

function isVideoMedia(url = "") {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.trim());
}

/**
 * Biomechanical sequential motion SVG renderer (Priority #3)
 * Renders Start posture (dashed guide) + Peak/Active moving limb articulation +
 * target muscle highlight (#FF6B35) + force vector arrow, with CSS animation pause support.
 */
function SequentialBiomechanicsSvg({
  pattern = "press_horizontal",
  paused = false,
  compact = false,
}) {
  const animClass = paused ? "exlib-svg-paused" : "exlib-svg-playing";

  const renderDiagram = () => {
    switch (pattern) {
      case "press_horizontal":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            {/* Flat Bench */}
            <rect x="46" y="132" width="148" height="11" rx="4" fill="#cbd5e1" />
            <rect x="64" y="143" width="10" height="24" rx="3" fill="#94a3b8" />
            <rect x="166" y="143" width="10" height="24" rx="3" fill="#94a3b8" />
            {/* Torso on bench */}
            <rect x="76" y="114" width="84" height="18" rx="9" fill="#475569" />
            <circle cx="64" cy="118" r="11" fill="#475569" />
            {/* Highlighted Pectorals (#FF6B35) */}
            <ellipse cx="102" cy="116" rx="16" ry="7" fill="#FF6B35" opacity="0.88" />
            {/* Ghost Start Position (low elbow/bar) */}
            <g opacity="0.28" stroke="#64748b" strokeDasharray="4 3" fill="none" strokeWidth="2.5">
              <line x1="70" y1="96" x2="142" y2="96" />
              <line x1="94" y1="114" x2="88" y2="98" />
              <line x1="118" y1="114" x2="124" y2="98" />
            </g>
            {/* Animated Pressing Limbs + Weight */}
            <g className="exlib-anim-press-up">
              <line x1="95" y1="112" x2="95" y2="72" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
              <line x1="119" y1="112" x2="119" y2="72" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
              {/* Barbell/Dumbbell bar */}
              <rect x="68" y="65" width="78" height="6" rx="3" fill="#0f172a" />
              <rect x="60" y="54" width="10" height="28" rx="3" fill="#FF6B35" />
              <rect x="144" y="54" width="10" height="28" rx="3" fill="#FF6B35" />
            </g>
            {/* Force vector arrow */}
            <path d="M188 106 L188 58 M182 66 L188 58 L194 66" stroke="#FF6B35" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="196" y="64" fontSize="10" fontWeight="700" fill="#FF6B35">UP</text>
          </g>
        );

      case "pull_vertical":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            {/* Frame top */}
            <rect x="44" y="24" width="152" height="7" rx="3.5" fill="#94a3b8" />
            {/* Athlete Torso */}
            <rect x="104" y="96" width="32" height="48" rx="10" fill="#475569" />
            <circle cx="120" cy="81" r="11" fill="#475569" />
            {/* Highlighted Lats */}
            <path d="M104 102 L120 128 L136 102 Z" fill="#FF6B35" opacity="0.88" />
            {/* Animated Pull Bar + Arms */}
            <g className="exlib-anim-pull-down">
              <rect x="74" y="42" width="92" height="5" rx="2.5" fill="#0f172a" />
              <circle cx="74" cy="44.5" r="5" fill="#FF6B35" />
              <circle cx="166" cy="44.5" r="5" fill="#FF6B35" />
              <path d="M106 100 L82 68 L80 45" stroke="#1e293b" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M134 100 L158 68 L160 45" stroke="#1e293b" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <path d="M192 48 L192 94 M186 86 L192 94 L198 86" stroke="#FF6B35" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      case "pull_horizontal":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            {/* Cable tower */}
            <rect x="34" y="34" width="12" height="128" rx="4" fill="#94a3b8" />
            {/* Seat */}
            <rect x="112" y="138" width="56" height="10" rx="4" fill="#cbd5e1" />
            {/* Seated Torso */}
            <rect x="132" y="84" width="22" height="54" rx="9" fill="#475569" />
            <circle cx="143" cy="70" r="10.5" fill="#475569" />
            {/* Legs */}
            <path d="M132 132 L78 132 L54 144" stroke="#475569" strokeWidth="9" fill="none" strokeLinecap="round" />
            {/* Highlighted Mid-Back */}
            <ellipse cx="146" cy="102" rx="9" ry="15" fill="#FF6B35" opacity="0.88" />
            {/* Animated Row Cable + Arm */}
            <g className="exlib-anim-pull-back">
              <line x1="46" y1="104" x2="108" y2="104" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 2" />
              <rect x="103" y="96" width="8" height="16" rx="3" fill="#FF6B35" />
              <path d="M138 92 L120 112 L109 104" stroke="#1e293b" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <path d="M98 66 L142 66 M134 60 L142 66 L134 72" stroke="#FF6B35" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      case "press_vertical":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            {/* Body */}
            <rect x="106" y="88" width="28" height="62" rx="10" fill="#475569" />
            <circle cx="120" cy="73" r="10.5" fill="#475569" />
            {/* Deltoids Highlight */}
            <circle cx="104" cy="92" r="8" fill="#FF6B35" />
            <circle cx="136" cy="92" r="8" fill="#FF6B35" />
            {/* Animated Overhead Push */}
            <g className="exlib-anim-press-up">
              <path d="M104 92 L88 68 L88 46" stroke="#1e293b" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M136 92 L152 68 L152 46" stroke="#1e293b" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="78" y="38" width="20" height="8" rx="3" fill="#0f172a" />
              <rect x="142" y="38" width="20" height="8" rx="3" fill="#0f172a" />
            </g>
            <path d="M188 92 L188 44 M182 52 L188 44 L194 52" stroke="#FF6B35" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      case "arm_curl":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            <rect x="102" y="76" width="30" height="72" rx="10" fill="#475569" />
            <circle cx="117" cy="60" r="11" fill="#475569" />
            {/* Fixed upper arm */}
            <line x1="128" y1="84" x2="128" y2="122" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
            {/* Highlighted Biceps */}
            <ellipse cx="130" cy="103" rx="6.5" ry="12" fill="#FF6B35" />
            {/* Rotating Forearm */}
            <g className="exlib-anim-curl-arc" style={{ transformOrigin: "128px 122px" }}>
              <line x1="128" y1="122" x2="162" y2="122" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
              <rect x="157" y="112" width="12" height="20" rx="4" fill="#FF6B35" />
            </g>
            <path d="M174 114 A 34 34 0 0 0 154 78" stroke="#FF6B35" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="4 2" />
          </g>
        );

      case "arm_extension":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            {/* Cable pole */}
            <rect x="44" y="24" width="10" height="140" rx="3" fill="#94a3b8" />
            <rect x="128" y="72" width="28" height="76" rx="10" fill="#475569" />
            <circle cx="140" cy="56" r="10.5" fill="#475569" />
            {/* Fixed upper arm */}
            <line x1="132" y1="82" x2="124" y2="112" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
            {/* Highlighted Triceps */}
            <ellipse cx="134" cy="98" rx="6" ry="12" fill="#FF6B35" />
            {/* Extending Forearm */}
            <g className="exlib-anim-ext-arc" style={{ transformOrigin: "124px 112px" }}>
              <line x1="124" y1="112" x2="90" y2="104" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
              <line x1="54" y1="28" x2="90" y2="104" stroke="#64748b" strokeWidth="2" />
              <circle cx="90" cy="104" r="6" fill="#FF6B35" />
            </g>
          </g>
        );

      case "squat_lunge":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            {/* Floor */}
            <line x1="36" y1="162" x2="204" y2="162" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            {/* Lower Feet */}
            <rect x="108" y="153" width="22" height="9" rx="4" fill="#1e293b" />
            {/* Ghost bottom line */}
            <line x1="56" y1="112" x2="184" y2="112" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
            {/* Animated Squat Cycle */}
            <g className="exlib-anim-squat-cycle">
              <circle cx="116" cy="44" r="10.5" fill="#475569" />
              <rect x="104" y="57" width="24" height="44" rx="9" fill="#475569" />
              {/* Barbell across traps */}
              <rect x="74" y="54" width="84" height="5" rx="2.5" fill="#0f172a" />
              <rect x="68" y="45" width="9" height="23" rx="3" fill="#FF6B35" />
              <rect x="155" y="45" width="9" height="23" rx="3" fill="#FF6B35" />
              {/* Quads/Glutes highlight */}
              <ellipse cx="118" cy="114" rx="14" ry="12" fill="#FF6B35" opacity="0.88" />
              <path d="M116 100 L138 126 L116 156" stroke="#1e293b" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <path d="M190 68 L190 124 M184 116 L190 124 L196 116" stroke="#FF6B35" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      case "hip_hinge":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            <line x1="36" y1="162" x2="204" y2="162" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            {/* Fixed legs */}
            <path d="M114 158 L112 126 L104 96" stroke="#1e293b" strokeWidth="8.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {/* Highlighted Glutes/Hamstrings */}
            <circle cx="102" cy="96" r="11" fill="#FF6B35" opacity="0.9" />
            {/* Hinged Torso rotating from hip */}
            <g className="exlib-anim-hinge" style={{ transformOrigin: "104px 96px" }}>
              <line x1="104" y1="96" x2="146" y2="70" stroke="#475569" strokeWidth="15" strokeLinecap="round" />
              <circle cx="158" cy="62" r="9.5" fill="#475569" />
              <line x1="138" y1="78" x2="132" y2="128" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
              <circle cx="132" cy="133" r="10" fill="#FF6B35" />
              <circle cx="132" cy="133" r="4" fill="#0f172a" />
            </g>
          </g>
        );

      case "core_hold_flex":
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            <line x1="34" y1="148" x2="206" y2="148" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            {/* Supine legs */}
            <path d="M126 138 L156 106 L184 138" stroke="#475569" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {/* Highlighted Core */}
            <ellipse cx="114" cy="130" rx="16" ry="7" fill="#FF6B35" opacity="0.9" />
            {/* Animated Torso Crunch Curl */}
            <g className="exlib-anim-crunch" style={{ transformOrigin: "124px 138px" }}>
              <line x1="124" y1="138" x2="72" y2="134" stroke="#475569" strokeWidth="14" strokeLinecap="round" />
              <circle cx="58" cy="128" r="10" fill="#475569" />
              <path d="M74 128 L64 114" stroke="#FF6B35" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        );

      case "fullbody_dynamic":
      default:
        return (
          <g className={`exlib-seq-scene ${animClass}`}>
            <line x1="34" y1="158" x2="206" y2="158" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
            {/* Dynamic athlete */}
            <g className="exlib-anim-squat-cycle">
              <circle cx="120" cy="46" r="10.5" fill="#475569" />
              <rect x="108" y="60" width="24" height="42" rx="10" fill="#FF6B35" opacity="0.92" />
              <path d="M108 66 L80 42" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M132 66 L160 42" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M114 102 L98 148" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
              <path d="M126 102 L144 134 L128 148" stroke="#1e293b" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <path d="M188 134 L188 52 M182 60 L188 52 L194 60" stroke="#FF6B35" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 240 180"
      className={`exlib-biomech-svg ${compact ? "compact" : ""}`}
      role="img"
      aria-label="Anatomical Exercise Motion Sequence"
    >
      <defs>
        <pattern id="exlibGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148, 163, 184, 0.16)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="240" height="180" fill="url(#exlibGrid)" />
      {renderDiagram()}
    </svg>
  );
}

export default function ExerciseMotionViewer({
  exercise,
  isRtl = false,
  compact = false,
  large = false,
  showControls = true,
}) {
  const [paused, setPaused] = useState(false);
  const [mediaError, setMediaError] = useState(false);
  const videoRef = useRef(null);

  const animUrl = (exercise?.animationUrl || "").trim();
  const thumbUrl = (exercise?.thumbnailUrl || "").trim();
  const altText = isRtl
    ? `${exercise?.nameFa || "حرکت ورزشی"} — نمایش اجرای حرکت`
    : `${exercise?.nameEn || "Exercise"} — motion demonstration`;

  useEffect(() => {
    setMediaError(false);
    setPaused(false);
  }, [exercise?.id, animUrl, thumbUrl]);

  const togglePlay = (event) => {
    event?.stopPropagation();
    const nextPaused = !paused;
    setPaused(nextPaused);
    if (videoRef.current) {
      if (nextPaused) videoRef.current.pause();
      else videoRef.current.play().catch(() => {});
    }
  };

  // Determine active rendering priority:
  // 1. GIF / image animationUrl
  // 2. MP4 / WebM video animationUrl
  // 3. Sequential SVG educational animation
  // 4. Static thumbnailUrl fallback (or clean fallback card on error)
  const hasRealMedia = Boolean(animUrl) && !mediaError;
  const isVideo = hasRealMedia && isVideoMedia(animUrl);
  const hasFallbackImage = Boolean(thumbUrl) && (!hasRealMedia || mediaError);

  return (
    <div
      className={`exlib-motion-frame ${compact ? "is-compact" : ""} ${
        large ? "is-large" : ""
      }`}
    >
      {hasRealMedia ? (
        isVideo ? (
          <video
            ref={videoRef}
            className="exlib-media-el"
            src={animUrl}
            poster={thumbUrl || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            onError={() => setMediaError(true)}
            aria-label={altText}
          />
        ) : (
          <img
            src={animUrl}
            alt={altText}
            loading="lazy"
            className={`exlib-media-el ${paused ? "is-frozen" : ""}`}
            onError={() => setMediaError(true)}
          />
        )
      ) : hasFallbackImage && mediaError ? (
        <img
          src={thumbUrl}
          alt={altText}
          loading="lazy"
          className="exlib-media-el"
        />
      ) : (
        <SequentialBiomechanicsSvg
          pattern={exercise?.motionPattern || "press_horizontal"}
          paused={paused}
          compact={compact}
        />
      )}

      {showControls && (
        <div className="exlib-motion-overlay">
          <span className="exlib-motion-badge">
            <Film size={12} />
            <span>
              {hasRealMedia
                ? isVideo
                  ? isRtl
                    ? "ویدئو"
                    : "Video"
                  : "GIF"
                : paused
                ? isRtl
                  ? "متوقف"
                  : "Paused"
                : isRtl
                ? "نمایش متوالی"
                : "Motion Loop"}
            </span>
          </span>

          <button
            type="button"
            className="exlib-play-toggle"
            onClick={togglePlay}
            aria-label={
              paused
                ? isRtl
                  ? "پخش حرکت"
                  : "Play demonstration"
                : isRtl
                ? "توقف حرکت"
                : "Pause demonstration"
            }
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      )}

      {mediaError && (
        <div className="exlib-media-fallback-note">
          <AlertCircle size={12} />
          <span>
            {isRtl
              ? "رسانه خارجی بارگذاری نشد؛ نمایش آموزشی فعال است."
              : "Media unavailable; showing educational motion guide."}
          </span>
        </div>
      )}
    </div>
  );
}
