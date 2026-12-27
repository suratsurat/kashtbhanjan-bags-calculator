import { Link2 } from 'lucide-react';
import { formatINR } from '../utils/calculations';
import { NumberField, SectionCard } from './ui';

export default function ChainSection({ values, onChange, costs }) {
  return (
    <SectionCard
      title="Chain Cost"
      icon={Link2}
      tooltip={"Step 1 = 6600 ÷ Chain Input\nChain Cost = 420 ÷ Step 1"}
    >
      <NumberField
        id="chainInput"
        label="Chain Input"
        value={values.chainInput}
        onChange={(value) => onChange('chainInput', value)}
        placeholder="0"
        suffix="Inch"
      />

      <div className="mt-2">
        <div className="rounded bg-navy-50 px-2 py-1.5">
          <div className="flex items-end justify-between gap-1.5">
            <span className="text-[9px] font-medium text-slate-600">Chain Cost</span>
            <span className="text-xs font-bold text-navy-900">{formatINR(costs.chainCost)}</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
