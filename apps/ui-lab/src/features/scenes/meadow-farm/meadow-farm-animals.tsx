import styles from './meadow-farm-scene.module.css';

/**
 * Richly sculpted storybook dairy cow with contoured back/belly, jointed legs,
 * cloven hooves, blinking eyes, ear flick, tail wag, and chewing/grazing motion.
 */
export function StorybookDairyCow({
  x,
  y,
  scale = 1,
  facing = 'right',
  variant = 'hero',
}: {
  x: number;
  y: number;
  scale?: number;
  facing?: 'left' | 'right';
  variant?: 'hero' | 'mid' | 'stream';
}) {
  const headClass =
    variant === 'hero'
      ? styles.cowHeadGrazeRightA
      : variant === 'mid'
        ? styles.cowHeadGrazeRightB
        : styles.cowHeadGrazeLeftC;

  const tailClass = variant === 'mid' ? styles.cowTailWagSlow : styles.cowTailWag;
  const blinkClass = variant === 'hero' ? styles.cowEyeBlink : styles.cowEyeBlinkDelayed;

  // Mirror horizontally when facing left so anatomy & shading remain sculpted
  const flipTransform = facing === 'left' ? 'scale(-1 1)' : undefined;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Ground contact shadow */}
      <ellipse cx="0" cy="40" rx="64" ry="11" fill="#2A6F2B" fillOpacity="0.3" />

      {/* Pulled fresh grass tuft right in front of the hero cow's mouth */}
      {variant === 'hero' && (
        <g transform="translate(76 34)">
          <path d="M-8 6 Q-12 -8 -18 -12 Q-6 -4 -4 6 Z" fill="#46A23F" />
          <path d="M-2 6 Q0 -12 4 -18 Q4 -6 3 6 Z" fill="#5CC450" />
          <path d="M3 6 Q10 -10 16 -13 Q9 -3 7 6 Z" fill="#46A23F" />
        </g>
      )}

      <g transform={flipTransform}>
        {/* Far-side legs (slightly shaded for depth) */}
        <path d="M-34 8 L-24 8 L-21 24 L-23 36 L-31 36 L-32 24 Z" fill="#DFD6C7" />
        <path d="M-31 34 L-22 34 L-21 39 L-32 39 Z" fill="#3B3345" />

        <path d="M16 8 L26 8 L28 24 L26 36 L18 36 L17 24 Z" fill="#DFD6C7" />
        <path d="M18 34 L27 34 L28 39 L17 39 Z" fill="#3B3345" />

        {/* Swishing Tail */}
        <g transform="translate(-48 -14)">
          <g className={tailClass}>
            <path
              d="M0 0 C-14 4 -18 20 -13 34"
              stroke="#F5EFE6"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M-13 32 C-18 36 -17 44 -11 46 C-6 44 -7 35 -13 32 Z" fill="#352E3F" />
          </g>
        </g>

        {/* Pink Udder with sculpted teats */}
        <ellipse cx="-16" cy="14" rx="15" ry="10" fill="#FFAEC6" />
        <rect x="-24" y="20" width="3.5" height="6" rx="1.7" fill="#FF8FB1" />
        <rect x="-17" y="21" width="3.5" height="6" rx="1.7" fill="#FF8FB1" />
        <rect x="-10" y="20" width="3.5" height="6" rx="1.7" fill="#FF8FB1" />

        {/* Contoured Storybook Body with breathing motion */}
        <g className={styles.cowBodyBreathe}>
          <path
            d="M-48 -12 C-48 -26 -34 -30 -16 -28 C2 -26 18 -30 34 -26 C46 -22 50 -10 48 4 C46 16 32 20 12 20 C-8 20 -26 18 -38 14 C-46 10 -48 0 -48 -12 Z"
            fill="url(#cowCoatGrad)"
            stroke="#DFD6C8"
            strokeWidth="1.4"
          />

          {/* Organic Holstein black patches */}
          <path
            d="M-38 -25 C-22 -29 -6 -24 -4 -12 C-2 0 -18 4 -28 -2 C-38 -8 -44 -20 -38 -25 Z"
            fill="#342E3E"
          />
          <path
            d="M8 -27 C22 -29 38 -24 40 -12 C42 -2 28 6 16 0 C6 -5 2 -22 8 -27 Z"
            fill="#342E3E"
          />
          <ellipse cx="-6" cy="6" rx="9" ry="6" transform="rotate(-12 -6 6)" fill="#342E3E" />
        </g>

        {/* Near-side sculpted legs with knee joints & cloven hooves */}
        <path
          d="M-42 6 L-30 6 L-28 22 L-30 38 L-39 38 L-41 22 Z"
          fill="#FFFDF9"
          stroke="#E4DBCD"
          strokeWidth="1"
        />
        <path d="M-40 35 L-29 35 L-28 40 L-41 40 Z" fill="#2F2938" />

        <path
          d="M25 6 L37 6 L38 22 L36 38 L27 38 L26 22 Z"
          fill="#FFFDF9"
          stroke="#E4DBCD"
          strokeWidth="1"
        />
        <path d="M27 35 L37 35 L38 40 L26 40 Z" fill="#2F2938" />

        {/* Multi-Joint Grazing Neck & Expressive Head */}
        <g className={headClass}>
          {/* Sculpted Neck */}
          <path d="M32 -22 L54 -20 L50 6 L30 6 Z" fill="url(#cowCoatGrad)" />
          {/* Collar & Golden Cowbell */}
          <path
            d="M40 -20 L34 6"
            stroke={variant === 'stream' ? '#E65265' : '#3B9AE1'}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="38" cy="10" r="5" fill="#FFD449" stroke="#C98A00" strokeWidth="1.3" />
          <circle cx="38" cy="12" r="1.5" fill="#9C6500" />

          {/* Curved Horns */}
          <path d="M48 -28 C46 -37 53 -40 57 -33" fill="#F2CF88" stroke="#D4AC63" strokeWidth="1" />
          <path d="M60 -27 C61 -36 68 -37 69 -29" fill="#F2CF88" stroke="#D4AC63" strokeWidth="1" />

          {/* Flicking Ear */}
          <g className={styles.cowEarFlickRight}>
            <ellipse
              cx="42"
              cy="-23"
              rx="10"
              ry="5.2"
              transform="rotate(-22 42 -23)"
              fill="#342E3E"
            />
            <ellipse
              cx="42"
              cy="-23"
              rx="5.8"
              ry="2.6"
              transform="rotate(-22 42 -23)"
              fill="#FFB8CE"
            />
          </g>

          {/* Sculpted Head */}
          <path
            d="M42 -28 C54 -32 72 -28 76 -14 C78 -4 72 6 58 6 C46 6 38 -2 38 -14 C38 -22 40 -26 42 -28 Z"
            fill="#FFFDF9"
            stroke="#E2D9CA"
            strokeWidth="1.3"
          />
          {/* Forehead dark patch & white blaze */}
          <path d="M44 -28 C56 -31 68 -27 72 -17 C64 -13 52 -15 44 -28 Z" fill="#342E3E" />

          {/* Blinking Expressive Eyes */}
          <g className={blinkClass}>
            <circle cx="62" cy="-16" r="3.4" fill="#231C2E" />
            <circle cx="63.2" cy="-17.2" r="1.2" fill="#FFFFFF" />
            <circle cx="50" cy="-16" r="2.9" fill="#231C2E" />
            <circle cx="51" cy="-17.1" r="1" fill="#FFFFFF" />
          </g>

          {/* Soft Rosy Chewing Muzzle + Grass Blade in Mouth */}
          <g className={styles.cowJawChew}>
            <ellipse
              cx="70"
              cy="-2"
              rx="14"
              ry="10.5"
              fill="#FFC2D4"
              stroke="#F0A3BA"
              strokeWidth="1"
            />
            <ellipse cx="66" cy="-3" rx="2.2" ry="3" transform="rotate(-12 66 -3)" fill="#A84C6C" />
            <ellipse cx="75" cy="-3" rx="2.2" ry="3" transform="rotate(12 75 -3)" fill="#A84C6C" />
            <path
              d="M65 3 Q70 6 75 3"
              stroke="#A84C6C"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
            {variant === 'hero' && (
              <g className={styles.cowGrassBite}>
                <path
                  d="M76 3 Q86 6 92 12"
                  stroke="#56BE4B"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M77 4 Q88 1 95 4"
                  stroke="#45A33C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

/** Joyful shaggy Old English Sheepdog galloping along the white fence. */
export function FluffySheepdog({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Dynamic ground shadow */}
      <ellipse cx="-14" cy="30" rx="38" ry="7" fill="#367E32" fillOpacity="0.28" />

      <g className={styles.dogRunBody}>
        {/* Wagging shaggy tail */}
        <g transform="translate(28 -4)">
          <g className={styles.dogTailHappy}>
            <path d="M0 0 C12 -8 18 -20 12 -26 C6 -28 2 -16 -4 -6 Z" fill="#6D7786" />
            <circle cx="11" cy="-23" r="5" fill="#F8F9FA" />
          </g>
        </g>

        {/* Back galloping legs */}
        <g transform="translate(18 10)">
          <g className={styles.dogLegsBack}>
            <ellipse cx="10" cy="8" rx="10" ry="5.5" transform="rotate(24 10 8)" fill="#6D7786" />
            <ellipse cx="17" cy="13" rx="6" ry="4.5" fill="#FFFFFF" />
            <ellipse cx="2" cy="12" rx="9" ry="5" transform="rotate(32 2 12)" fill="#E9ECEF" />
          </g>
        </g>

        {/* Front galloping legs */}
        <g transform="translate(-20 10)">
          <g className={styles.dogLegsFront}>
            <ellipse
              cx="-10"
              cy="8"
              rx="10"
              ry="5.5"
              transform="rotate(-26 -10 8)"
              fill="#FFFFFF"
            />
            <ellipse cx="-2" cy="12" rx="9" ry="5" transform="rotate(-14 -2 12)" fill="#DEE2E6" />
          </g>
        </g>

        {/* Shaggy scalloped grey & white coat */}
        <path
          d="M-24 -6 C-26 -18 -10 -22 4 -18 C18 -22 34 -14 34 0 C34 12 20 18 4 16 C-8 18 -22 14 -24 -6 Z"
          fill="#717B8A"
        />
        <path
          d="M-28 -2 C-28 -14 -14 -18 -4 -12 C2 -6 0 10 -10 14 C-20 16 -28 10 -28 -2 Z"
          fill="#F8F9FA"
        />
        {/* Fluffy fur tufts */}
        <circle cx="8" cy="-14" r="9" fill="#7D8796" />
        <circle cx="20" cy="-10" r="8" fill="#697280" />

        {/* Fluffy Expressive Sheepdog Head */}
        <g transform="translate(-28 -12)">
          <circle cx="0" cy="0" r="15" fill="#FFFFFF" />
          <circle cx="-6" cy="-6" r="9" fill="#FFFFFF" />
          {/* Floppy dark ear */}
          <g className={styles.dogEarFlop}>
            <ellipse cx="8" cy="0" rx="6.5" ry="11" transform="rotate(-16 8 0)" fill="#596270" />
          </g>
          {/* Cute nose, bright eye & happy pink panting tongue */}
          <circle cx="-6" cy="-3" r="2.3" fill="#1F242D" />
          <circle cx="-6.7" cy="-3.8" r="0.8" fill="#FFFFFF" />
          <ellipse cx="-14" cy="1" rx="3.4" ry="2.6" fill="#232730" />
          <path d="M-12 5 C-14 11 -8 13 -7 7 Z" fill="#FF7597" />
        </g>
      </g>
    </g>
  );
}

/** Detailed Rooster, Hen, Hopping Chicks & Cozy Nesting Wheelbarrow Hen. */
export function FarmChickenFlock({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Scattered golden corn seeds on grass */}
      {[18, 28, 36, 48, 56, 64].map((gx, idx) => (
        <ellipse key={gx} cx={gx} cy={28 + (idx % 2) * 4} rx="2.2" ry="1.4" fill="#FFD166" />
      ))}

      {/* 1. Proud Colorful Rooster (foraging + fluttering wing) */}
      <g>
        <ellipse cx="0" cy="29" rx="22" ry="5.5" fill="#357D30" fillOpacity="0.28" />
        {/* Legs */}
        <path
          d="M-3 19 L-4 29 M-7 29 L0 29"
          stroke="#E09F3E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M5 19 L6 29 M3 29 L10 29"
          stroke="#E09F3E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <g className={styles.roosterPeck}>
          {/* Iridescent arched tail plumes */}
          <path d="M-12 8 C-30 -16 -44 -2 -32 14 C-40 4 -44 18 -26 20 Z" fill="#134E5E" />
          <path d="M-10 6 C-24 -18 -36 -10 -26 6 Z" fill="#1D7874" />
          <path d="M-8 10 C-26 -4 -34 10 -20 16 Z" fill="#2A9D8F" />

          {/* Plump rust-orange body & golden neck hackles */}
          <path
            d="M-16 8 C-16 -4 8 -6 16 6 C20 16 8 23 -6 22 C-14 21 -16 14 -16 8 Z"
            fill="#C84630"
          />
          <path d="M6 -6 C14 -6 20 2 16 10 C10 10 4 6 6 -6 Z" fill="#F4A261" />

          {/* Fluttering sculpted wing */}
          <g transform="translate(4 5)">
            <g className={styles.roosterWing}>
              <ellipse cx="-6" cy="4" rx="11" ry="7" transform="rotate(-12 -6 4)" fill="#9E2A2B" />
              <ellipse cx="-5" cy="4" rx="7" ry="4" transform="rotate(-12 -5 4)" fill="#E07A5F" />
            </g>
          </g>

          {/* Head, serrated red comb, wattle & beak */}
          <circle cx="14" cy="-5" r="8.5" fill="#E76F51" />
          <path
            d="M8 -12 C9 -20 14 -19 14 -13 C17 -20 22 -18 20 -12 C24 -15 26 -10 21 -8 Z"
            fill="#E63946"
          />
          <polygon points="21,-6 30,-3 21,0" fill="#FFB703" />
          <ellipse cx="20" cy="2" rx="3" ry="4.5" fill="#E63946" />
          <circle cx="16.5" cy="-6.5" r="1.8" fill="#1D1E2C" />
          <circle cx="17" cy="-7" r="0.6" fill="#FFFFFF" />
        </g>
      </g>

      {/* 2. Plump Warm Brown Hen (facing left, pecking) */}
      <g transform="translate(82 5)">
        <ellipse cx="0" cy="24" rx="19" ry="4.8" fill="#357D30" fillOpacity="0.26" />
        <path
          d="M-3 17 L-4 25 M-7 25 L-1 25"
          stroke="#E09F3E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M4 17 L5 25 M2 25 L8 25"
          stroke="#E09F3E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <g className={styles.henPeck}>
          <path d="M12 4 L22 -4 L20 10 L12 12 Z" fill="#8D512D" />
          <ellipse cx="0" cy="8" rx="16" ry="11.5" fill="#B56B3D" />
          <ellipse cx="2" cy="9" rx="10" ry="6.5" fill="#9C562C" />
          <circle cx="-13" cy="-2" r="7.8" fill="#C97E4B" />
          <path d="M-16 -9 C-15 -14 -10 -14 -10 -9 C-8 -13 -5 -10 -8 -7 Z" fill="#E63946" />
          <polygon points="-20,-2 -28,0 -20,3" fill="#FFB703" />
          <ellipse cx="-18" cy="4" rx="2.2" ry="3.2" fill="#E63946" />
          <circle cx="-15" cy="-3.2" r="1.6" fill="#1D1E2C" />
        </g>
      </g>

      {/* 3. Hopping Fluffy Yellow Chicks */}
      <g transform="translate(38 23)">
        <g className={styles.chickHopA}>
          <circle cx="0" cy="0" r="6.5" fill="#FFE156" />
          <circle cx="5.5" cy="-4.5" r="4.8" fill="#FFE97D" />
          <polygon points="9.5,-4.5 14,-3.2 9.5,-1.5" fill="#F77F00" />
          <circle cx="6.8" cy="-5.5" r="1.1" fill="#1D1E2C" />
        </g>
      </g>
      <g transform="translate(56 26)">
        <g className={styles.chickHopB}>
          <circle cx="0" cy="0" r="5.8" fill="#FFE156" />
          <circle cx="-5" cy="-4" r="4.4" fill="#FFE97D" />
          <polygon points="-9,-4 -13,-2.8 -9,-1.2" fill="#F77F00" />
          <circle cx="-6.2" cy="-5" r="1" fill="#1D1E2C" />
        </g>
      </g>

      {/* 4. Wooden Wheelbarrow with Golden Hay & Cozy Nesting Hens */}
      <g transform="translate(168 -14)">
        <ellipse cx="0" cy="36" rx="36" ry="7" fill="#357D30" fillOpacity="0.26" />
        {/* Golden hay mound */}
        <path d="M-26 4 Q0 -20 30 -4 L24 16 L-20 16 Z" fill="url(#hayGrad)" />
        {/* Cute nesting hen peeking from the hay */}
        <ellipse cx="-6" cy="-4" rx="11" ry="8" fill="#D98A54" />
        <circle cx="-14" cy="-10" r="6" fill="#E69B66" />
        <path d="M-16 -16 C-15 -20 -11 -19 -11 -15 Z" fill="#E63946" />
        <polygon points="-19,-10 -24,-8.5 -19,-7" fill="#FFB703" />
        <circle cx="-15.5" cy="-11" r="1.2" fill="#1D1E2C" />
        {/* Wooden barrow body */}
        <path d="M-30 4 L30 4 L22 22 L-20 22 Z" fill="#8D5834" stroke="#633B20" strokeWidth="2" />
        <line
          x1="-26"
          y1="14"
          x2="-48"
          y2="25"
          stroke="#633B20"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <line
          x1="-12"
          y1="22"
          x2="-16"
          y2="34"
          stroke="#633B20"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="15" cy="28" r="11.5" fill="#59351E" stroke="#3B2112" strokeWidth="2.5" />
        <circle cx="15" cy="28" r="4" fill="#E3B24C" />
      </g>
    </g>
  );
}

/** Swimming Mallard & Cinnamon Ducks with expanding water wake rings. */
export function SwimmingDuckPair() {
  return (
    <g>
      {/* Duck 1: Glossy Mallard */}
      <g transform="translate(1024 862)">
        <g className={styles.duckSwimA}>
          <ellipse
            className={styles.duckWakeRing}
            cx="0"
            cy="13"
            rx="30"
            ry="6.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <ellipse cx="0" cy="13" rx="24" ry="5" fill="#E0F7FF" fillOpacity="0.65" />
          {/* Upturned tail & sculpted plumage */}
          <path d="M-24 6 L-31 -2 L-20 2 Z" fill="#6F4B2F" />
          <path d="M-24 6 C-18 -8 10 -8 20 6 C14 15 -14 15 -24 6 Z" fill="#9E6B43" />
          <ellipse cx="-2" cy="6" rx="12" ry="5.5" fill="#7F5332" />
          {/* Crisp white neck collar & emerald head */}
          <path d="M9 -1 L18 -1 L19 3 L8 3 Z" fill="#FFFFFF" />
          <circle cx="14" cy="-7" r="9.5" fill="#1B7A58" />
          <path d="M22 -7 C28 -7 33 -5 33 -3 C33 -1 27 -1 22 -2 Z" fill="#FFB703" />
          <circle cx="16.8" cy="-8.5" r="1.8" fill="#181820" />
          <circle cx="17.3" cy="-9" r="0.6" fill="#FFFFFF" />
        </g>
      </g>

      {/* Duck 2: Warm Cinnamon Duck */}
      <g transform="translate(1114 830) scale(0.88)">
        <g className={styles.duckSwimB}>
          <ellipse
            className={styles.duckWakeRing}
            cx="0"
            cy="13"
            rx="28"
            ry="6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <ellipse cx="0" cy="13" rx="22" ry="4.5" fill="#E0F7FF" fillOpacity="0.6" />
          <path d="M-22 6 L-28 -1 L-18 2 Z" fill="#9C6230" />
          <path d="M-22 6 C-16 -7 8 -7 18 6 C12 14 -12 14 -22 6 Z" fill="#C68446" />
          <ellipse cx="-2" cy="6" rx="11" ry="5" fill="#AD6F36" />
          <circle cx="12" cy="-6" r="8.8" fill="#D69656" />
          <path d="M19 -6 C25 -6 30 -4 30 -2.5 C30 -1 24 -1 19 -2 Z" fill="#FFB703" />
          <circle cx="14.5" cy="-7.5" r="1.7" fill="#181820" />
          <circle cx="15" cy="-8" r="0.6" fill="#FFFFFF" />
        </g>
      </g>
    </g>
  );
}

/** Pastel butterfly with flapping 3D wings along a gentle flight path. */
export function FlutteringButterfly({
  x,
  y,
  variant = 'A',
}: {
  x: number;
  y: number;
  variant?: 'A' | 'B';
}) {
  const pathClass = variant === 'A' ? styles.butterflyPathA : styles.butterflyPathB;
  const wingPrimary = variant === 'A' ? '#FFE066' : '#90E0EF';
  const wingAccent = variant === 'A' ? '#FF8FAB' : '#CDB4DB';

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={pathClass}>
        <g className={styles.butterflyWingBeat}>
          <ellipse
            cx="-6"
            cy="-5"
            rx="8"
            ry="5.5"
            transform="rotate(-24 -6 -5)"
            fill={wingPrimary}
          />
          <ellipse cx="6" cy="-5" rx="8" ry="5.5" transform="rotate(24 6 -5)" fill={wingPrimary} />
          <ellipse cx="-4" cy="2" rx="5.5" ry="4" transform="rotate(18 -4 2)" fill={wingAccent} />
          <ellipse cx="4" cy="2" rx="5.5" ry="4" transform="rotate(-18 4 2)" fill={wingAccent} />
        </g>
        <ellipse cx="0" cy="-1" rx="1.8" ry="6.5" fill="#4A355B" />
      </g>
    </g>
  );
}
