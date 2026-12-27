import { useRef } from 'react';
import { Layers } from 'lucide-react';
import { PVC_RATES, PVC_THICKNESSES, formatINR } from '../utils/calculations';
import { NumberField, SectionCard, SelectField } from './ui';

export default function PVC2Section({ values, onChange, pvcCost }) {
  const input2Ref = useRef(null);

  return (
    <SectionCard
      title="PVC2"
      icon={Layers}
      tooltip="PVC2 Cost = (Input 1 × Input 2 × Thickness ÷ 119) × Rate&#10;Note: Thickness MM is used as 0.00X (e.g. 8 MM = 0.008)"
    >
      <div className="grid gap-2 sm:grid-cols-2">
        <NumberField
          id="pvc2Input1"
          label="Input 1"
          value={values.pvc2Input1}
          onChange={(value) => onChange('pvc2Input1', value)}
          placeholder="0"
          onAutoTab={() => input2Ref.current?.focus()}
        />
        <NumberField
          id="pvc2Input2"
          label="Input 2"
          value={values.pvc2Input2}
          onChange={(value) => onChange('pvc2Input2', value)}
          placeholder="0"
          ref={input2Ref}
        />
        <SelectField
          id="pvc2Thickness"
          label="PVC Thickness"
          value={values.pvc2Thickness}
          onChange={(value) => onChange('pvc2Thickness', value)}
          options={PVC_THICKNESSES.map((thickness) => ({ value: thickness, label: `${thickness} MM` }))}
        />
        <SelectField
          id="pvc2Rate"
          label="PVC Rate"
          value={values.pvc2Rate}
          onChange={(value) => onChange('pvc2Rate', value)}
          options={PVC_RATES.map((rate) => ({ value: rate, label: `₹${rate}` }))}
        />
      </div>

      <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
        <div className="flex items-end justify-between gap-1.5">
          <span className="text-[9px] font-medium text-slate-600">PVC2 Cost</span>
          <span className="text-xs font-bold text-navy-900">{formatINR(pvcCost)}</span>
        </div>
      </div>
    </SectionCard>
  );
}
