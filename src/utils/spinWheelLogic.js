/**
 * Spin & Win wheel configuration, mathematical rotation calculation,
 * and demonstration coupon code generation.
 */

export const SPIN_REWARDS = [
  {
    id: 'reward-5-off',
    label: '5% OFF',
    shortLabel: '5% OFF',
    title: '5% OFF Festive Welcome Offer',
    description: 'Enjoy 5% off on your favorite traditional and contemporary Bharat Vastra styles.',
    codePrefix: 'BV5',
    isWin: true,
    iconType: 'percent',
    bgColor: '#B32632',
    textColor: '#FFF4DF',
    accentColor: '#E7B83D',
  },
  {
    id: 'reward-10-off',
    label: '10% OFF',
    shortLabel: '10% OFF',
    title: '10% OFF Royal Style Deal',
    description: 'Unlock 10% instant savings across curated Men’s, Women’s, and Kids’ outfits.',
    codePrefix: 'BV10',
    isWin: true,
    iconType: 'tag',
    bgColor: '#FFFBF4',
    textColor: '#292522',
    accentColor: '#B32632',
  },
  {
    id: 'reward-15-off',
    label: '15% OFF',
    shortLabel: '15% OFF',
    title: '15% OFF Couture Privilege',
    description: 'Save 15% on handwoven Banarasi kurtas, Kanjeevaram sarees, and festive wear.',
    codePrefix: 'BV15',
    isWin: true,
    iconType: 'sparkles',
    bgColor: '#57345C',
    textColor: '#FFF4DF',
    accentColor: '#E7B83D',
  },
  {
    id: 'reward-20-off',
    label: '20% OFF',
    shortLabel: '20% OFF',
    title: '20% OFF Mega Utsav Offer',
    description: 'Congratulations! You unlocked our grand 20% celebratory fashion reward.',
    codePrefix: 'BV20',
    isWin: true,
    iconType: 'crown',
    bgColor: '#E68A23',
    textColor: '#292522',
    accentColor: '#FFF4DF',
  },
  {
    id: 'reward-100-off',
    label: '₹100 OFF',
    shortLabel: '₹100 OFF',
    title: 'Flat ₹100 OFF Festive Bonus',
    description: 'Take flat ₹100 off your next Bharat Vastra wardrobe pick.',
    codePrefix: 'BV100',
    isWin: true,
    iconType: 'wallet',
    bgColor: '#8F1D27',
    textColor: '#FFF4DF',
    accentColor: '#E7B83D',
  },
  {
    id: 'reward-free-shipping',
    label: 'FREE SHIPPING',
    shortLabel: 'FREE SHIP',
    title: 'Complimentary Express Shipping',
    description: 'Enjoy free pan-India express delivery on your next festive order.',
    codePrefix: 'BVSHIP',
    isWin: true,
    iconType: 'truck',
    bgColor: '#E7B83D',
    textColor: '#292522',
    accentColor: '#B32632',
  },
  {
    id: 'reward-free-gift',
    label: 'FREE GIFT',
    shortLabel: 'FREE GIFT',
    title: 'Complimentary Festive Surprise Gift',
    description: 'Receive a handcrafted ethnic accessory surprise with your celebration outfit.',
    codePrefix: 'BVGIFT',
    isWin: true,
    iconType: 'gift',
    bgColor: '#3F2443',
    textColor: '#FFF4DF',
    accentColor: '#E7B83D',
  },
  {
    id: 'reward-try-again',
    label: 'BETTER LUCK NEXT TIME',
    shortLabel: 'TRY AGAIN',
    title: 'Better Luck Next Time!',
    description: 'No discount this round—but your luck is unlimited! Spin the wheel again right away.',
    codePrefix: null,
    isWin: false,
    iconType: 'refresh',
    bgColor: '#292522',
    textColor: '#FFF4DF',
    accentColor: '#E68A23',
  },
];

/**
 * Selects a random segment index from the rewards list.
 */
export function selectRandomRewardIndex(rewards = SPIN_REWARDS) {
  return Math.floor(Math.random() * rewards.length);
}

/**
 * Computes the next clockwise CSS rotation (in degrees) so that the winning
 * segment aligns directly underneath the top (12 o'clock) pointer.
 *
 * Segment `i` is drawn clockwise starting at 0 deg (12 o'clock),
 * spanning `[i * sliceAngle, (i + 1) * sliceAngle]`.
 */
export function calculateTargetRotation(
  currentRotation,
  winningIndex,
  totalSegments = SPIN_REWARDS.length
) {
  const sliceAngle = 360 / totalSegments;
  const segmentCenter = winningIndex * sliceAngle + sliceAngle / 2;

  // Keep landing comfortably inside the inner 52% of the slice away from dividers
  const safeHalfBand = sliceAngle * 0.26;
  const jitter = (Math.random() * 2 - 1) * safeHalfBand;

  // Align `(segmentCenter + finalRotation) % 360` near 0 deg (top pointer)
  const desiredMod = (((360 - segmentCenter + jitter) % 360) + 360) % 360;
  const currentMod = (((currentRotation % 360) + 360) % 360);
  const deltaMod = (desiredMod - currentMod + 360) % 360;

  // Rotate 6 to 8 full turns clockwise for realistic momentum
  const extraFullTurns = (6 + Math.floor(Math.random() * 3)) * 360;

  return currentRotation + extraFullTurns + deltaMod;
}

/**
 * Generates a unique-looking frontend demonstration coupon code for winning rewards.
 * Returns null for non-winning segments.
 */
export function generateDemoCouponCode(reward) {
  if (!reward || !reward.isWin || !reward.codePrefix) {
    return null;
  }
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `${reward.codePrefix}-${suffix}`;
}

/**
 * Parses a Spin & Win demonstration coupon code (e.g. BV10-3BN7) and maps it
 * to its corresponding discount or perk for frontend cart preview.
 */
export function parseSpinDemoCoupon(rawCode) {
  const clean = (rawCode || '').trim().toUpperCase();
  const match = clean.match(/^(BV(?:5|10|15|20|100|SHIP|GIFT))-[A-Z0-9]{4}$/);
  if (!match) return null;

  const prefix = match[1];
  const reward = SPIN_REWARDS.find((r) => r.codePrefix === prefix);
  if (!reward || !reward.isWin) return null;

  switch (prefix) {
    case 'BV5':
    case 'BV10':
    case 'BV15':
    case 'BV20': {
      const percent = Number(prefix.replace('BV', ''));
      return {
        code: clean,
        percent,
        flatAmount: 0,
        freeShipping: false,
        freeGift: false,
        isSpinDemo: true,
        label: `Spin & Win Demo: ${percent}% Off`,
      };
    }
    case 'BV100':
      return {
        code: clean,
        percent: 0,
        flatAmount: 100,
        freeShipping: false,
        freeGift: false,
        isSpinDemo: true,
        label: 'Spin & Win Demo: ₹100 Off',
      };
    case 'BVSHIP':
      return {
        code: clean,
        percent: 0,
        flatAmount: 0,
        freeShipping: true,
        freeGift: false,
        isSpinDemo: true,
        label: 'Spin & Win Demo: Free Shipping',
      };
    case 'BVGIFT':
      return {
        code: clean,
        percent: 0,
        flatAmount: 0,
        freeShipping: false,
        freeGift: true,
        isSpinDemo: true,
        label: 'Spin & Win Demo: Free Festive Gift',
      };
    default:
      return null;
  }
}
