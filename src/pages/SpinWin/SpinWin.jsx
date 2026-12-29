import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  RotateCw,
  Copy,
  Check,
  Gift,
  ArrowRight,
  ArrowLeft,
  Info,
  X,
  Trophy,
  Smile,
} from 'lucide-react';
import SpinWheel from '../../components/SpinWheel/SpinWheel';
import {
  SPIN_REWARDS,
  selectRandomRewardIndex,
  calculateTargetRotation,
  generateDemoCouponCode,
} from '../../utils/spinWheelLogic';
import './SpinWin.css';

const CONFETTI_PIECES = [
  { left: '6%', delay: '0s', color: '#B32632' },
  { left: '14%', delay: '0.12s', color: '#E7B83D' },
  { left: '22%', delay: '0.05s', color: '#57345C' },
  { left: '31%', delay: '0.18s', color: '#E68A23' },
  { left: '40%', delay: '0.08s', color: '#B32632' },
  { left: '49%', delay: '0.22s', color: '#E7B83D' },
  { left: '58%', delay: '0.04s', color: '#57345C' },
  { left: '67%', delay: '0.15s', color: '#E68A23' },
  { left: '76%', delay: '0.1s', color: '#B32632' },
  { left: '84%', delay: '0.2s', color: '#E7B83D' },
  { left: '92%', delay: '0.06s', color: '#57345C' },
];

export default function SpinWin() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [recentSpins, setRecentSpins] = useState([]);

  const isSpinningRef = useRef(false);
  const pendingResultRef = useRef(null);
  const hasSettledRef = useRef(false);
  const fallbackTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const clearSpinTimer = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearSpinTimer();
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, [clearSpinTimer]);

  const finalizeSpin = useCallback(() => {
    if (hasSettledRef.current || !pendingResultRef.current) return;
    hasSettledRef.current = true;
    clearSpinTimer();

    const settled = pendingResultRef.current;
    pendingResultRef.current = null;
    isSpinningRef.current = false;

    setIsSpinning(false);
    setSpinResult(settled);
    setCopied(false);
    setCopyError(false);
    setRecentSpins((prev) => [settled, ...prev].slice(0, 5));
  }, [clearSpinTimer]);

  const handleSpin = useCallback(() => {
    if (isSpinningRef.current) return;

    isSpinningRef.current = true;
    hasSettledRef.current = false;
    setSpinResult(null);
    setCopied(false);
    setCopyError(false);

    const winningIndex = selectRandomRewardIndex(SPIN_REWARDS);
    const reward = SPIN_REWARDS[winningIndex];
    const couponCode = generateDemoCouponCode(reward);

    pendingResultRef.current = {
      id: `${reward.id}-${Date.now()}`,
      reward,
      couponCode,
    };

    const nextRotation = calculateTargetRotation(rotation, winningIndex, SPIN_REWARDS.length);
    setIsSpinning(true);
    setRotation(nextRotation);

    // Fallback timer ensures modal triggers even if reduced-motion or tab switch skips transitionend
    clearSpinTimer();
    fallbackTimerRef.current = setTimeout(() => {
      finalizeSpin();
    }, 4800);
  }, [rotation, clearSpinTimer, finalizeSpin]);

  const handleWheelTransitionEnd = useCallback(
    (e) => {
      if (e.propertyName === 'transform' && isSpinningRef.current) {
        finalizeSpin();
      }
    },
    [finalizeSpin]
  );

  const handleCloseModal = useCallback(() => {
    setSpinResult(null);
  }, []);

  const handleSpinAgain = useCallback(() => {
    setSpinResult(null);
    // Start the next spin cleanly on the following frame after modal closes
    requestAnimationFrame(() => {
      handleSpin();
    });
  }, [handleSpin]);

  const handleCopyCoupon = useCallback(async (code) => {
    if (!code) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = code;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      setCopyError(false);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopyError(true);
    }
  }, []);

  // Close result modal with Escape key
  useEffect(() => {
    if (!spinResult) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spinResult, handleCloseModal]);

  return (
    <div className="min-h-screen bv-spinwin-hero-bg pb-16">
      {/* Top Festive Page Banner */}
      <div className="bg-gradient-to-r from-[#292522] via-[#57345C] to-[#B32632] text-[#FFF4DF] py-10 sm:py-12 border-b-4 border-[#E7B83D]">
        <div className="bv-container">
          <Link
            to="/offers"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E7B83D] hover:underline mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Festive Offers</span>
          </Link>

          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-[#E7B83D] mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="bv-eyebrow uppercase tracking-widest">
                Bharat Vastra Festive Privilege
              </span>
              <Sparkles className="w-4 h-4" />
            </div>

            <h1 className="bv-h1 text-[#FFF4DF] tracking-wide mb-2">SPIN &amp; WIN</h1>
            <p className="text-base sm:text-lg font-medium text-[#FFF4DF]/90">
              Your Shopping Luck Starts Here!
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Spin & Win Showcase */}
      <div className="bv-container pt-10 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left / Centerpiece: Interactive Prize Wheel */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="bv-spinwin-card w-full p-5 sm:p-8 flex flex-col items-center border-2 border-[#E7B83D]/55">
              <SpinWheel
                rewards={SPIN_REWARDS}
                rotation={rotation}
                isSpinning={isSpinning}
                onSpin={handleSpin}
                onTransitionEnd={handleWheelTransitionEnd}
              />

              <div className="mt-7 flex flex-col items-center gap-3 w-full max-w-sm text-center">
                <button
                  type="button"
                  onClick={handleSpin}
                  disabled={isSpinning}
                  className="bv-btn-primary w-full py-3.5 px-8 text-base shadow-md disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  <RotateCw className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
                  <span>{isSpinning ? 'Spinning the Wheel...' : 'SPIN NOW'}</span>
                </button>
                <p className="bv-caption text-[#5C534C]">
                  Unlimited spins available · Tap the center hub or button above to play
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: How to Play & Rewards Showcase */}
          <div className="lg:col-span-5 space-y-6">
            {/* How to Play Instructions */}
            <div className="bv-spinwin-card p-6 border border-[#B32632]/20">
              <div className="flex items-center gap-2 text-[#B32632] mb-3">
                <Gift className="w-5 h-5 text-[#E68A23]" />
                <h2 className="bv-h3 text-[#292522]">How to Play</h2>
              </div>

              <ol className="space-y-3 text-sm text-[#292522]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#B32632] text-[#FFF4DF] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Click the central <strong>SPIN</strong> button or <strong>SPIN NOW</strong> to set the royal prize wheel in motion.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#E68A23] text-[#292522] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Wait for the wheel to gently slow down and stop under the top gold pointer to reveal your reward.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#57345C] text-[#FFF4DF] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Copy your generated demonstration coupon code or click <strong>Spin Again</strong> anytime for another try!
                  </span>
                </li>
              </ol>
            </div>

            {/* All 8 Wheel Rewards Legend */}
            <div className="bv-spinwin-card p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="bv-h4 text-[#292522]">Festive Wheel Rewards</h2>
                <span className="bv-badge px-2.5 py-0.5 rounded bg-[#E7B83D]/35 text-[#292522]">
                  8 Segments
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {SPIN_REWARDS.map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-xl bg-[#FFF4DF]/75 border border-[#292522]/10 flex items-center gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-[#E7B83D]"
                      style={{ backgroundColor: item.bgColor }}
                    />
                    <span className="text-xs font-semibold text-[#292522] leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#292522]/10 flex items-start gap-2 text-[11px] text-[#5C534C]">
                <Info className="w-3.5 h-3.5 text-[#57345C] shrink-0 mt-0.5" />
                <span>
                  Demo experience: coupon codes generated on this wheel are for frontend preview only and are not server-validated.
                </span>
              </div>
            </div>

            {/* Session Spin Log */}
            {recentSpins.length > 0 && (
              <div className="bv-spinwin-card p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#57345C] mb-3">
                  Your Recent Spins (This Session)
                </h3>
                <div className="space-y-2">
                  {recentSpins.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FFF4DF]/70 border border-[#292522]/10 text-xs"
                    >
                      <span className="font-semibold text-[#292522] truncate">
                        {entry.reward.label}
                      </span>
                      {entry.couponCode ? (
                        <button
                          type="button"
                          onClick={() => handleCopyCoupon(entry.couponCode)}
                          className="font-mono font-bold text-[#B32632] hover:underline shrink-0 cursor-pointer"
                          title="Copy demo coupon code"
                        >
                          {entry.couponCode}
                        </button>
                      ) : (
                        <span className="text-[#7A6F67] shrink-0">No coupon</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Winning / Result Popup Modal */}
      {spinResult && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spin-result-title"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={handleCloseModal}
        >
          <div
            className="bv-coupon-reveal relative bg-[#FFFBF4] text-[#292522] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-2 border-[#E7B83D] overflow-hidden my-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Confetti celebration for winning spins */}
            {spinResult.reward.isWin && (
              <div className="bv-confetti-layer" aria-hidden="true">
                {CONFETTI_PIECES.map((piece, idx) => (
                  <span
                    key={idx}
                    className="bv-confetti-piece"
                    style={{
                      left: piece.left,
                      animationDelay: piece.delay,
                      backgroundColor: piece.color,
                    }}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close reward popup"
              className="absolute top-4 right-4 z-10 p-1.5 rounded-lg hover:bg-[#292522]/10 text-[#292522] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 text-center">
              <div
                className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-[#E7B83D] shadow-md ${
                  spinResult.reward.isWin
                    ? 'bg-[#B32632] text-[#FFF4DF]'
                    : 'bg-[#292522] text-[#E7B83D]'
                }`}
              >
                {spinResult.reward.isWin ? (
                  <Trophy className="w-8 h-8" />
                ) : (
                  <Smile className="w-8 h-8" />
                )}
              </div>

              <span className="bv-badge uppercase px-3 py-1 rounded-md bg-[#E7B83D] text-[#292522] inline-block mb-2">
                {spinResult.reward.isWin ? 'Congratulations!' : 'Spin Result'}
              </span>

              <h2 id="spin-result-title" className="bv-h2 text-[#B32632] mb-2">
                {spinResult.reward.label}
              </h2>

              <p className="bv-body-secondary text-[#5C534C] mb-5">
                {spinResult.reward.description}
              </p>

              {/* Coupon Code Box for Winning Rewards */}
              {spinResult.reward.isWin && spinResult.couponCode ? (
                <div className="mb-6 p-4 rounded-xl bg-[#FFF4DF] border-2 border-dashed border-[#B32632]">
                  <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#57345C] mb-1.5">
                    Your Demo Offer Code
                  </span>

                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <code className="px-4 py-2 rounded-lg bg-[#FFFBF4] border border-[#292522]/15 text-lg font-bold tracking-widest text-[#292522]">
                      {spinResult.couponCode}
                    </code>

                    <button
                      type="button"
                      onClick={() => handleCopyCoupon(spinResult.couponCode)}
                      className="bv-btn-secondary py-2 px-4 text-xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Coupon</span>
                        </>
                      )}
                    </button>
                  </div>

                  {copied && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="mt-2 text-xs font-semibold text-[#57345C]"
                    >
                      Coupon code copied to clipboard!
                    </p>
                  )}

                  {copyError && (
                    <p className="mt-2 text-xs text-[#B32632]">
                      Could not access clipboard automatically—please copy the code manually.
                    </p>
                  )}

                  <p className="mt-2.5 text-[11px] text-[#7A6F67]">
                    Demonstration coupon for frontend preview only (not server-validated).
                  </p>
                </div>
              ) : (
                <div className="mb-6 p-4 rounded-xl bg-[#FFF4DF] border border-[#292522]/15 text-xs text-[#5C534C]">
                  No coupon was generated for this round—tap <strong>Spin Again</strong> below to try immediately!
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={handleSpinAgain}
                  className="bv-btn-primary w-full sm:flex-1 py-3"
                >
                  <RotateCw className="w-4 h-4" />
                  <span>Spin Again</span>
                </button>

                <Link
                  to="/collections"
                  onClick={handleCloseModal}
                  className="bv-btn-outline w-full sm:flex-1 py-3"
                >
                  <span>Explore Styles</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
