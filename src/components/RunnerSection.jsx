import { Repeat } from 'lucide-react';
import { RUNNER_QUANTITIES, RUNNER_TYPES, formatINR } from '../utils/calculations';
import { SectionCard, SelectField } from './ui';

export default function RunnerSection({ values, onChange, costs }) {
  const runnerOptions = Object.entries(RUNNER_TYPES).map(([value, runner]) => ({
    value,
    label: runner.label
  }));

  return (
    <SectionCard
      title="Runner Cost"
      icon={Repeat}
      tooltip="Runner Cost = Quantity × Price per runner"
    >
      <div className="grid gap-2 sm:grid-cols-2">
        <SelectField
          id="runnerType"
          label="Runner Type"
          value={values.runnerType}
          onChange={(value) => onChange('runnerType', value)}
          options={runnerOptions}
        />
        <SelectField
          id="runnerQuantity"
          label="Quantity"
          value={values.runnerQuantity}
          onChange={(value) => onChange('runnerQuantity', value)}
          options={RUNNER_QUANTITIES.map((quantity) => ({ value: quantity, label: String(quantity) }))}
        />
      </div>

      <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
        <div className="mt-1 flex items-center justify-between gap-1.5">
          <span className="text-[9px] font-medium text-slate-600">Runner Cost</span>
          <span className="text-xs font-bold text-navy-900">{formatINR(costs.runnerCost)}</span>
        </div>
      </div>
    </SectionCard>
  );
}
