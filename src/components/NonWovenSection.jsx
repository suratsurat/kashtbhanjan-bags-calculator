import { useRef } from 'react';
import { Layers } from 'lucide-react';
import { NON_WOVEN_THICKNESSES, formatINR } from '../utils/calculations';
import { NumberField, SectionCard, SelectField } from './ui';

export default function NonWovenSection({ values, onChange, nonWovenCost }) {
  const input2Ref = useRef(null);

  return (
    <SectionCard
      title="Non-Woven"
      icon={Layers}
      tooltip={'Non-Woven Cost = Input 1 × Input 2 × GSM × Rate(GSM)\n\nRate adjusts automatically by GSM:\n60 GSM → ₹0.000205,  70 GSM → ₹0.000198\n\nExample: 14×15×60 ≈ ₹2.60\nExample: 12×15×60 ≈ ₹2.20\nExample: 12×15×70 ≈ ₹2.50'}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        <NumberField
          id="nonWovenInput1"
          label="Input 1"
          value={values.nonWovenInput1}
          onChange={(value) => onChange('nonWovenInput1', value)}
          placeholder="0"
          onAutoTab={() => input2Ref.current?.focus()}
        />
        <NumberField
          id="nonWovenInput2"
          label="Input 2"
          value={values.nonWovenInput2}
          onChange={(value) => onChange('nonWovenInput2', value)}
          placeholder="0"
          ref={input2Ref}
        />
        <SelectField
          id="nonWovenThickness"
          label="GSM"
          value={values.nonWovenThickness}
          onChange={(value) => onChange('nonWovenThickness', value)}
          options={NON_WOVEN_THICKNESSES.map((gsm) => ({ value: gsm, label: `${gsm} GSM` }))}
        />
      </div>

      <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
        <div className="flex items-end justify-between gap-1.5">
          <span className="text-[9px] font-medium text-slate-600">Non-Woven Cost</span>
          <span className="text-xs font-bold text-navy-900">{formatINR(nonWovenCost)}</span>
        </div>
      </div>
    </SectionCard>
  );
}
