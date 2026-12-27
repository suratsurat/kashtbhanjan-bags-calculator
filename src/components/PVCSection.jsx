import { useRef } from 'react';
import { Layers } from 'lucide-react';
import { PVC_RATES, PVC_THICKNESSES, formatINR } from '../utils/calculations';
import { NumberField, SectionCard, SelectField } from './ui';

export default function PVCSection({ values, onChange, pvcCost }) {
  const input2Ref = useRef(null);

  return (
    <SectionCard
      title="PVC"
      icon={Layers}
      tooltip="PVC Cost = (Input 1 × Input 2 × Thickness ÷ 119) × Rate&#10;Note: Thickness MM is used as 0.00X (e.g. 8 MM = 0.008)"
    >
      <div className="grid gap-2 sm:grid-cols-2">
        <NumberField
          id="pvcInput1"
          label="Input 1"
          value={values.pvcInput1}
          onChange={(value) => onChange('pvcInput1', value)}
          placeholder="0"
          onAutoTab={() => input2Ref.current?.focus()}
        />
        <NumberField
          id="pvcInput2"
          label="Input 2"
          value={values.pvcInput2}
          onChange={(value) => onChange('pvcInput2', value)}
          placeholder="0"
          ref={input2Ref}
        />
        <SelectField
          id="pvcThickness"
          label="PVC Thickness"
          value={values.pvcThickness}
          onChange={(value) => onChange('pvcThickness', value)}
          options={PVC_THICKNESSES.map((thickness) => ({ value: thickness, label: `${thickness} MM` }))}
        />
        <SelectField
          id="pvcRate"
          label="PVC Rate"
          value={values.pvcRate}
          onChange={(value) => onChange('pvcRate', value)}
          options={PVC_RATES.map((rate) => ({ value: rate, label: `₹${rate}` }))}
        />
      </div>

      <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
        <div className="flex items-end justify-between gap-1.5">
          <span className="text-[9px] font-medium text-slate-600">PVC Cost</span>
          <span className="text-xs font-bold text-navy-900">{formatINR(pvcCost)}</span>
        </div>
      </div>
    </SectionCard>
  );
}
