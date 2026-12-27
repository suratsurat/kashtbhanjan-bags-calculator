import { IndianRupee } from 'lucide-react';
import { LABOUR_OPTIONS, formatINR } from '../utils/calculations';
import { SectionCard, SelectField } from './ui';

export default function LabourSection({ values, onChange, labourCost }) {
  return (
    <SectionCard
      title="Labour Charges"
      icon={IndianRupee}
      tooltip="Labour Cost = selected fixed charge per bag"
    >
      <SelectField
        id="labourCharge"
        label="Labour Charge"
        value={values.labourCharge}
        onChange={(value) => onChange('labourCharge', value)}
        options={LABOUR_OPTIONS.map((charge) => ({ value: charge, label: `₹${charge}` }))}
      />

      <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
        <div className="flex items-end justify-between gap-1.5">
          <span className="text-[9px] font-medium text-slate-600">Labour Cost</span>
          <span className="text-xs font-bold text-navy-900">{formatINR(labourCost)}</span>
        </div>
      </div>
    </SectionCard>
  );
}
