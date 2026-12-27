export const PVC_THICKNESSES = [6, 8, 10, 12, 14];
export const PVC_RATES = [150, 160];
// Per-GSM rates calibrated from known data points:
//   14×15×60 = ₹2.60  → rate ≈ 0.00020635
//   12×15×60 = ₹2.20  → rate ≈ 0.00020370  (avg at 60 GSM ≈ 0.000205)
//   12×15×70 = ₹2.50  → rate ≈ 0.00019841  (at 70 GSM ≈ 0.000198)
// Linear interpolation between anchors for other GSM values.
const NON_WOVEN_GSM_RATES = [
  { gsm: 60,  rate: 0.000205 },
  { gsm: 70,  rate: 0.000198 },
  { gsm: 80,  rate: 0.000192 },
];

export const NON_WOVEN_THICKNESSES = NON_WOVEN_GSM_RATES.map((p) => p.gsm);

function getNonWovenRate(gsm) {
  const points = NON_WOVEN_GSM_RATES;
  if (gsm <= points[0].gsm) return points[0].rate;
  if (gsm >= points[points.length - 1].gsm) return points[points.length - 1].rate;
  for (let i = 0; i < points.length - 1; i++) {
    if (gsm >= points[i].gsm && gsm <= points[i + 1].gsm) {
      const t = (gsm - points[i].gsm) / (points[i + 1].gsm - points[i].gsm);
      return points[i].rate + t * (points[i + 1].rate - points[i].rate);
    }
  }
  return 0.000205;
}
export const BAG_TYPES = {
  plastic: { label: 'Plastic Bag' },
  plasticNonWoven: { label: 'Plastic-Non Woven Bag' }
};
export const RUNNER_TYPES = {
  normal: { label: 'Normal', price: 0.18 },
  color: { label: 'Color', price: 0.5 }
};
export const RUNNER_QUANTITIES = [1, 2];
export const LABOUR_OPTIONS = [2, 3, 4, 4.5, 5];
export const PRINT_COST = 0.50;
export const PRINT_HANDLE_COST = 2;

export const DEFAULT_INPUTS = {
  bagType: 'plastic',
  pvc1Input1: '',
  pvc1Input2: '',
  pvc1Thickness: 8,
  pvc1Rate: 160,
  pvc2Input1: '',
  pvc2Input2: '',
  pvc2Thickness: 8,
  pvc2Rate: 160,
  pvcInput1: '',
  pvcInput2: '',
  pvcThickness: 8,
  pvcRate: 160,
  nonWovenInput1: '',
  nonWovenInput2: '',
  nonWovenThickness: 60,
  chainInput: '',
  pipingInput: '',
  redPiping: false,
  runnerType: 'normal',
  runnerQuantity: 1,
  labourCharge: 3,
  printIncluded: false,
  printHandle: false,
};

export function sanitizeNumberInput(value) {
  if (value === '') return '';
  const cleaned = String(value).replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length > 2) return `${parts[0]}.${parts.slice(1).join('')}`;
  return cleaned;
}

export function toNumber(value) {
  const parsed = typeof value === 'number' ? value : parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function calculateCosts(inputs) {
  const bagType = inputs.bagType || 'plastic';

  const pvc1Input1 = toNumber(inputs.pvc1Input1);
  const pvc1Input2 = toNumber(inputs.pvc1Input2);
  const pvc1Thickness = Number(inputs.pvc1Thickness) || 0;
  const pvc1Rate = Number(inputs.pvc1Rate) || 0;
  const pvc1Cost = (pvc1Input1 * pvc1Input2 * (pvc1Thickness / 1000)) / 119 * pvc1Rate;

  const pvc2Input1 = toNumber(inputs.pvc2Input1);
  const pvc2Input2 = toNumber(inputs.pvc2Input2);
  const pvc2Thickness = Number(inputs.pvc2Thickness) || 0;
  const pvc2Rate = Number(inputs.pvc2Rate) || 0;
  const pvc2Cost = (pvc2Input1 * pvc2Input2 * (pvc2Thickness / 1000)) / 119 * pvc2Rate;

  const pvcInput1 = toNumber(inputs.pvcInput1);
  const pvcInput2 = toNumber(inputs.pvcInput2);
  const pvcThickness = Number(inputs.pvcThickness) || 0;
  const pvcRate = Number(inputs.pvcRate) || 0;
  const pvcCost = (pvcInput1 * pvcInput2 * (pvcThickness / 1000)) / 119 * pvcRate;

  const nonWovenInput1 = toNumber(inputs.nonWovenInput1);
  const nonWovenInput2 = toNumber(inputs.nonWovenInput2);
  const nonWovenThickness = Number(inputs.nonWovenThickness) || 0;
  const nonWovenRate = getNonWovenRate(nonWovenThickness);
  // Formula: Input1 × Input2 × GSM × rate(GSM)
  // Calibrated: 14×15×60 ≈ ₹2.60, 12×15×60 ≈ ₹2.20, 12×15×70 ≈ ₹2.50
  const nonWovenCost = nonWovenInput1 * nonWovenInput2 * nonWovenThickness * nonWovenRate;

  let totalPvcCost;
  if (bagType === 'plastic') {
    totalPvcCost = pvc1Cost + pvc2Cost;
  } else {
    totalPvcCost = pvcCost + nonWovenCost;
  }

  const chainInput = toNumber(inputs.chainInput);
  const chainStep1 = chainInput === 0 ? 0 : 6600 / chainInput;
  const chainCost = chainStep1 === 0 ? 0 : 420 / chainStep1;

  const redPiping = inputs.redPiping === true || inputs.redPiping === 'true';
  const pipingRate = redPiping ? 0.01 : 0.0184615385;
  const pipingCost = pipingRate * toNumber(inputs.pipingInput);

  const runnerType = RUNNER_TYPES[inputs.runnerType] || RUNNER_TYPES.normal;
  const runnerQuantity = Number(inputs.runnerQuantity) === 2 ? 2 : 1;
  const runnerCost = runnerQuantity * runnerType.price;

  const labourCharge = LABOUR_OPTIONS.includes(Number(inputs.labourCharge))
    ? Number(inputs.labourCharge)
    : 3;

  const printIncluded = inputs.printIncluded === true || inputs.printIncluded === 'true';
  const printHandle = inputs.printHandle === true || inputs.printHandle === 'true';
  const printCost = printIncluded ? PRINT_COST : 0;
  const handleCost = printHandle ? PRINT_HANDLE_COST : 0;

  const total = totalPvcCost + chainCost + pipingCost + runnerCost + labourCharge + printCost + handleCost;

  return {
    bagType,
    pvc1Cost,
    pvc2Cost,
    pvcCost,
    nonWovenCost,
    totalPvcCost,
    chainCost,
    chainStep1,
    pipingCost,
    runnerCost,
    runnerPrice: runnerType.price,
    runnerQuantity,
    labourCost: labourCharge,
    labourCharge,
    printCost,
    handleCost,
    printIncluded,
    printHandle,
    total
  };
}

export function formatINR(value) {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0;
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export function formatNumber(value) {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0;
  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export function buildCostBreakdownText(costs, inputs = {}, bagName = '', shopPrice = '') {
  const title = bagName && bagName.trim() ? bagName.trim() : 'KASHTBHANJAN BAGS';

  const lines = [
    title,
    'Manufacturing Cost Breakdown',
    ''
  ];

  function v(key) {
    const n = parseFloat(inputs[key]);
    return Number.isFinite(n) ? n : 0;
  }

  if (costs.bagType === 'plastic') {
    lines.push(`PVC1 (${v('pvc1Input1')}×${v('pvc1Input2')}-${v('pvc1Thickness')}MM): ${formatINR(costs.pvc1Cost)}`);
    lines.push(`PVC2 (${v('pvc2Input1')}×${v('pvc2Input2')}-${v('pvc2Thickness')}MM): ${formatINR(costs.pvc2Cost)}`);
  } else {
    lines.push(`PVC (${v('pvcInput1')}×${v('pvcInput2')}-${v('pvcThickness')}MM): ${formatINR(costs.pvcCost)}`);
    lines.push(`Non-Woven (${v('nonWovenInput1')}×${v('nonWovenInput2')}-${v('nonWovenThickness')}GSM): ${formatINR(costs.nonWovenCost)}`);
  }

  const runnerType = RUNNER_TYPES[inputs.runnerType]?.label ?? (inputs.runnerType || 'Normal');
  const runnerQty = Number(inputs.runnerQuantity) === 2 ? 2 : 1;

  lines.push(
    `Chain (${v('chainInput')} inch): ${formatINR(costs.chainCost)}`,
    `Piping (${v('pipingInput')} inch): ${formatINR(costs.pipingCost)}`,
    `Runner (${runnerType}-${runnerQty}): ${formatINR(costs.runnerCost)}`,
    `Labour: ${formatINR(costs.labourCost)}`,
    ...(costs.printIncluded ? [`Print: ${formatINR(costs.printCost)}`] : []),
    ...(costs.printHandle ? [`Handle: ${formatINR(costs.handleCost)}`] : []),
    '',
    `Total Manufacturing Cost: ${formatINR(costs.total)}`,
    ...(shopPrice && Number(shopPrice) > 0
      ? [`Selling Price: ${formatINR(Number(shopPrice))}`]
      : [])
  );

  return lines.join('\n');
}
