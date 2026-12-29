import React from 'react';
import { SPIN_REWARDS } from '../../utils/spinWheelLogic';
import './SpinWheel.css';

/**
 * Converts polar angle (clockwise from 12 o'clock = 0 deg) to SVG cartesian point.
 */
function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

/**
 * Builds an SVG pie-wedge path spanning [startAngle, endAngle] clockwise from top.
 */
function createSlicePath(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${cx} ${cy}`,
    `L ${start.x.toFixed(3)} ${start.y.toFixed(3)}`,
    `A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(3)} ${end.y.toFixed(3)}`,
    'Z',
  ].join(' ');
}

/**
 * Renders a small vector icon inside a wheel segment near the outer rim.
 */
function renderSegmentIcon(iconType, color) {
  switch (iconType) {
    case 'percent':
      return (
        <g stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round">
          <line x1="-7" y1="7" x2="7" y2="-7" />
          <circle cx="-5" cy="-5" r="2.3" />
          <circle cx="5" cy="5" r="2.3" />
        </g>
      );
    case 'tag':
      return (
        <path
          d="M-8 -8 H0 L8 0 L0 8 L-8 0 Z"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    case 'sparkles':
      return (
        <path
          d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4 Z"
          fill={color}
        />
      );
    case 'crown':
      return (
        <path
          d="M-8 6 L-9 -4 L-4 1 L0 -6 L4 1 L9 -4 L8 6 Z"
          fill={color}
          stroke={color}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      );
    case 'wallet':
      return (
        <g stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round">
          <rect x="-8" y="-6" width="16" height="12" rx="2.5" />
          <circle cx="4" cy="0" r="1.5" fill={color} />
        </g>
      );
    case 'truck':
      return (
        <g stroke={color} strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-9" y="-5" width="11" height="8" rx="1" />
          <path d="M2 -2 H6 L8 1 V3 H2 Z" />
          <circle cx="-5" cy="5.5" r="2" />
          <circle cx="5" cy="5.5" r="2" />
        </g>
      );
    case 'gift':
      return (
        <g stroke={color} strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-7" y="-2" width="14" height="9" rx="1" />
          <line x1="-8" y1="-2" x2="8" y2="-2" />
          <line x1="0" y1="-5" x2="0" y2="7" />
          <path d="M0 -2 C-3 -7 -7 -4 -2 -2 M0 -2 C3 -7 7 -4 2 -2" />
        </g>
      );
    default:
      return (
        <g stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round">
          <path d="M-6 -2 A7 7 0 1 1 -5 5" />
          <polyline points="-8,-6 -6,-1 -1,-2" />
        </g>
      );
  }
}

function splitSegmentLabel(label) {
  if (label === 'BETTER LUCK NEXT TIME') return ['BETTER LUCK', 'NEXT TIME'];
  if (label === 'FREE SHIPPING') return ['FREE', 'SHIPPING'];
  if (label === 'FREE GIFT') return ['FREE', 'GIFT'];
  const parts = label.split(' ');
  return parts.length > 1 ? [parts[0], parts.slice(1).join(' ')] : [label];
}

export default function SpinWheel({
  rewards = SPIN_REWARDS,
  rotation = 0,
  isSpinning = false,
  onSpin,
  onTransitionEnd,
}) {
  const cx = 250;
  const cy = 250;
  const radius = 236;
  const total = rewards.length;
  const sliceAngle = 360 / total;
  const studCount = 16;

  return (
    <div className="bv-wheel-stage">
      <div className="bv-wheel-glow" aria-hidden="true" />

      {/* Top Pointer */}
      <div
        className={`bv-wheel-pointer ${isSpinning ? 'bv-wheel-pointer--active' : ''}`}
        aria-hidden="true"
      >
        <svg width="44" height="52" viewBox="0 0 44 52">
          <defs>
            <linearGradient id="bvPointerGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF4DF" />
              <stop offset="45%" stopColor="#E7B83D" />
              <stop offset="100%" stopColor="#C87315" />
            </linearGradient>
          </defs>
          <path
            d="M22 50 L6 16 C3.5 9.5 8 2 16 2 H28 C36 2 40.5 9.5 38 16 Z"
            fill="#B32632"
            stroke="url(#bvPointerGold)"
            strokeWidth="3.5"
          />
          <circle cx="22" cy="15" r="5.5" fill="#E7B83D" stroke="#FFF4DF" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Gold Metallic Bezel & Wheel */}
      <div className="bv-wheel-bezel">
        {/* Decorative Gold Studs on Outer Rim */}
        <svg
          viewBox="0 0 500 500"
          className="pointer-events-none absolute inset-0 w-full h-full z-10"
          aria-hidden="true"
        >
          {Array.from({ length: studCount }).map((_, idx) => {
            const angle = (360 / studCount) * idx;
            const pos = polarToCartesian(250, 250, 241, angle);
            return (
              <circle
                key={idx}
                cx={pos.x}
                cy={pos.y}
                r={idx % 2 === 0 ? 4.2 : 3}
                fill={idx % 2 === 0 ? '#FFF4DF' : '#E7B83D'}
                stroke="#292522"
                strokeWidth="0.9"
              />
            );
          })}
        </svg>

        <div className="bv-wheel-inner-rim">
          <div
            className={`bv-wheel-rotor ${isSpinning ? 'bv-wheel-rotor--spinning' : ''}`}
            style={{ transform: `rotate(${rotation}deg)` }}
            onTransitionEnd={onTransitionEnd}
          >
            <svg
              viewBox="0 0 500 500"
              className="bv-wheel-svg"
              role="img"
              aria-label="Bharat Vastra Spin and Win Offers Wheel with 8 festive reward segments"
            >
              <defs>
                <radialGradient id="bvWheelSheen" cx="50%" cy="50%" r="50%">
                  <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#292522" stopOpacity="0.18" />
                </radialGradient>
              </defs>

              {rewards.map((reward, index) => {
                const startAngle = index * sliceAngle;
                const endAngle = startAngle + sliceAngle;
                const midAngle = startAngle + sliceAngle / 2;
                const pathData = createSlicePath(cx, cy, radius, startAngle, endAngle);
                const lines = splitSegmentLabel(reward.label);

                return (
                  <g key={reward.id}>
                    <path
                      d={pathData}
                      fill={reward.bgColor}
                      stroke="#E7B83D"
                      strokeWidth="2.2"
                    />

                    {/* Segment Icon & Text oriented along slice midline */}
                    <g transform={`translate(${cx}, ${cy}) rotate(${midAngle})`}>
                      {/* Outer icon near rim */}
                      <g transform="translate(0, -196)">
                        {renderSegmentIcon(reward.iconType, reward.accentColor)}
                      </g>

                      {/* Readable segment label */}
                      <text
                        x="0"
                        y={lines.length > 1 ? -144 : -138}
                        textAnchor="middle"
                        fill={reward.textColor}
                        fontFamily="Inter, sans-serif"
                        fontWeight="800"
                        fontSize={reward.label.length > 14 ? '13' : '15.5'}
                        letterSpacing="0.04em"
                      >
                        {lines.map((line, lineIdx) => (
                          <tspan key={lineIdx} x="0" dy={lineIdx === 0 ? 0 : 18}>
                            {line}
                          </tspan>
                        ))}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Subtle depth sheen & inner gold ring */}
              <circle cx={cx} cy={cy} r={radius} fill="url(#bvWheelSheen)" pointerEvents="none" />
              <circle
                cx={cx}
                cy={cy}
                r="76"
                fill="none"
                stroke="#E7B83D"
                strokeWidth="2.5"
                strokeOpacity="0.85"
              />
            </svg>
          </div>

          {/* Central Spin Button */}
          <button
            type="button"
            onClick={onSpin}
            disabled={isSpinning}
            aria-label={isSpinning ? 'Wheel is spinning' : 'Spin the offers wheel now'}
            className="bv-wheel-center-btn"
          >
            <span className="bv-wheel-center-label">
              {isSpinning ? '...' : 'SPIN'}
            </span>
            <span className="bv-wheel-center-sub">
              {isSpinning ? 'WAIT' : 'TAP'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
