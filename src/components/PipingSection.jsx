import { Waves } from 'lucide-react';
import { formatINR } from '../utils/calculations';
import { NumberField, SectionCard } from './ui';

export default function PipingSection({ values, onChange, pipingCost }) {
  const redPiping = values.redPiping === true || values.redPiping === 'true';

  const redPipingToggle = (
    <label className="flex cursor-pointer items-center gap-1 select-none">
      {/* Custom checkbox */}
      <span
        onClick={() => onChange('redPiping', !redPiping)}
        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border-2 transition
          ${redPiping ? 'border-red-600 bg-red-600' : 'border-slate-400 bg-white'}`}
      >
        {redPiping && (
          <svg viewBox="0 0 10 10" className="h-2 w-2 text-white" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="1.5,5 4,7.5 8.5,2.5" />
          </svg>
        )}
      </span>
      <span
        onClick={() => onChange('redPiping', !redPiping)}
        className={`text-[9px] font-semibold transition ${redPiping ? 'text-red-600' : 'text-slate-400'}`}
      >
        Red
      </span>
    </label>
  );

  return (
    <SectionCard
      title="Piping Cost"
      icon={Waves}
      tooltip={`Piping Cost = rate × Piping Input\nNormal rate: 0.01846\nRed Piping rate: 0.01`}
      titleExtra={redPipingToggle}
    >
      <NumberField
        id="pipingInput"
        label="Piping Input"
        value={values.pipingInput}
        onChange={(value) => onChange('pipingInput', value)}
        placeholder="0"
        suffix="Inch"
      />

      <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
        <div className="flex items-end justify-between gap-1.5">
          <span className="text-[9px] font-medium text-slate-600">
            Piping Cost {redPiping && <span className="text-red-500">(Red)</span>}
          </span>
          <span className="text-xs font-bold text-navy-900">{formatINR(pipingCost)}</span>
        </div>
      </div>
    </SectionCard>
  );
}
