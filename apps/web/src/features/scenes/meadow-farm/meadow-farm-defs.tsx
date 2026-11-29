/**
 * Centralized SVG gradients and atmospheric blur filters for MeadowFarmScene.
 * Referenced across sky, terrain, landmarks, flora, and animal sub-modules.
 */
export function MeadowFarmDefs() {
  return (
    <defs>
      {/* Sky & Atmospheric Sun Gradients */}
      <linearGradient id="farmSkyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#65C2F0" />
        <stop offset="38%" stopColor="#A6E0F9" />
        <stop offset="72%" stopColor="#DDF4FA" />
        <stop offset="100%" stopColor="#FFF7DE" />
      </linearGradient>

      <radialGradient id="sunAtmosphereGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFCE0" stopOpacity="0.96" />
        <stop offset="22%" stopColor="#FFEE9E" stopOpacity="0.62" />
        <stop offset="52%" stopColor="#FFE184" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#FFE184" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="farmSunCore" cx="42%" cy="40%" r="58%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="46%" stopColor="#FFF6C4" />
        <stop offset="82%" stopColor="#FFE072" />
        <stop offset="100%" stopColor="#FFC847" />
      </radialGradient>

      <linearGradient id="sunShaftGrad" x1="0.8" y1="0" x2="0.2" y2="1">
        <stop offset="0%" stopColor="#FFF9D6" stopOpacity="0.44" />
        <stop offset="55%" stopColor="#FFF5C2" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#FFF5C2" stopOpacity="0" />
      </linearGradient>

      {/* Volumetric Cloud Gradients */}
      <linearGradient id="cloudBodyGrad" x1="0.65" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="64%" stopColor="#F8FCFF" />
        <stop offset="100%" stopColor="#DFEFFB" />
      </linearGradient>

      <linearGradient id="cloudBackGrad" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#F6FBFF" />
        <stop offset="100%" stopColor="#D6E8F8" />
      </linearGradient>

      <linearGradient id="cloudBaseGrad" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#FAFDFE" />
        <stop offset="100%" stopColor="#D2E6F7" />
      </linearGradient>

      <linearGradient id="cloudShadowGrad" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#D5E9FA" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#AACCE8" stopOpacity="0.85" />
      </linearGradient>

      {/* Lush Multi-Tone Rolling Meadow Gradients */}
      <linearGradient id="hillFarGrad" x1="0.6" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#A8E25F" />
        <stop offset="55%" stopColor="#8BD050" />
        <stop offset="100%" stopColor="#6FB842" />
      </linearGradient>

      <linearGradient id="hillMidGrad" x1="0.65" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="#98DB55" />
        <stop offset="58%" stopColor="#77C346" />
        <stop offset="100%" stopColor="#5AA93B" />
      </linearGradient>

      <linearGradient id="hillFrontGrad" x1="0.55" y1="0" x2="0.45" y2="1">
        <stop offset="0%" stopColor="#8AD34E" />
        <stop offset="48%" stopColor="#69BA41" />
        <stop offset="100%" stopColor="#489834" />
      </linearGradient>

      <linearGradient id="meadowSunRibbonGrad" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C8F272" stopOpacity="0.52" />
        <stop offset="60%" stopColor="#A6E05C" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#82CA49" stopOpacity="0" />
      </linearGradient>

      <linearGradient id="dirtPathGrad" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#D9B88C" stopOpacity="0.65" />
        <stop offset="55%" stopColor="#CCA474" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#B88E5C" stopOpacity="0" />
      </linearGradient>

      {/* Flora & Animal Gradients */}
      <linearGradient id="oakTrunkGrad" x1="0" y1="0" x2="1" y2="0.2">
        <stop offset="0%" stopColor="#633920" />
        <stop offset="55%" stopColor="#7E4B2C" />
        <stop offset="100%" stopColor="#8F5937" />
      </linearGradient>

      <linearGradient id="oakCanopyMidGrad" x1="0.75" y1="0" x2="0.25" y2="1">
        <stop offset="0%" stopColor="#63C450" />
        <stop offset="100%" stopColor="#3F9438" />
      </linearGradient>

      <linearGradient id="oakCanopyLightGrad" x1="0.8" y1="0" x2="0.2" y2="1">
        <stop offset="0%" stopColor="#93E467" />
        <stop offset="100%" stopColor="#5FBB49" />
      </linearGradient>

      <radialGradient id="appleGlossGrad" cx="35%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#FF7A85" />
        <stop offset="55%" stopColor="#E63946" />
        <stop offset="100%" stopColor="#A41B28" />
      </radialGradient>

      <linearGradient id="cowCoatGrad" x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="68%" stopColor="#FAF6EE" />
        <stop offset="100%" stopColor="#E5DCD0" />
      </linearGradient>

      {/* Barn, Hay & Stream Gradients */}
      <linearGradient id="barnWallGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CC3535" />
        <stop offset="100%" stopColor="#A42225" />
      </linearGradient>

      <linearGradient id="hayGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE47A" />
        <stop offset="100%" stopColor="#E2A52E" />
      </linearGradient>

      <linearGradient id="streamWaterGrad" x1="0" y1="0" x2="1" y2="0.35">
        <stop offset="0%" stopColor="#56B7F0" />
        <stop offset="48%" stopColor="#88D8FF" />
        <stop offset="100%" stopColor="#4EAEE8" />
      </linearGradient>

      {/* Atmospheric Blur Filters */}
      <filter id="sunCoreBlur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8" />
      </filter>
      <filter id="cloudSoftBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <filter id="cloudHighlightBlur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3.5" />
      </filter>
      <filter id="cirrusBlur" x="-10%" y="-30%" width="120%" height="160%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>
  );
}
