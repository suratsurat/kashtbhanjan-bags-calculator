import { Printer, ShoppingBag } from 'lucide-react';
import { PRINT_COST, PRINT_HANDLE_COST, formatINR } from '../utils/calculations';
import { SectionCard } from './ui';

function RadioOption({ name, value, checked, onChange, label }) {
  return (
    <label
      className={`flex flex-1 cursor-pointer items-center gap-1.5 rounded border px-2 py-1.5 transition
        ${checked ? 'border-navy-700 bg-navy-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'}`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span
        className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-full border-2 transition
          ${checked ? 'border-navy-900 bg-navy-900' : 'border-slate-400 bg-white'}`}
      >
        {checked && <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />}
      </span>
      <span className="text-[10px] font-medium text-slate-900">{label}</span>
    </label>
  );
}

export function PrintCostSection({ values, onChange, printCost }) {
  const included = values.printIncluded === true || values.printIncluded === 'true';

  return (
    <SectionCard
      title="Print"
      icon={Printer}
      tooltip={`Include print cost in total.\nPrint = ₹${PRINT_COST} per bag`}
    >
      <div className="flex gap-1.5">
        <RadioOption
          name="printIncluded"
          value="true"
          checked={included}
          onChange={() => onChange('printIncluded', true)}
          label="Yes"
        />
        <RadioOption
          name="printIncluded"
          value="false"
          checked={!included}
          onChange={() => {
            onChange('printIncluded', false);
            onChange('printHandle', false);
          }}
          label="No"
        />
      </div>

      {included && (
        <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
          <div className="flex items-end justify-between gap-1.5">
            <span className="text-[9px] font-medium text-slate-600">Print Cost</span>
            <span className="text-xs font-bold text-navy-900">{formatINR(printCost)}</span>
          </div>
        </div>
      )}
    </SectionCard>
  );
}

export function PrintHandleSection({ values, onChange, handleCost }) {
  const withHandle = values.printHandle === true || values.printHandle === 'true';

  return (
    <SectionCard
      title="Handle"
      icon={ShoppingBag}
      tooltip={`Add handle cost.\nHandle = ₹${PRINT_HANDLE_COST} per bag`}
    >
      <div className="flex gap-1.5">
        <RadioOption
          name="printHandle"
          value="true"
          checked={withHandle}
          onChange={() => onChange('printHandle', true)}
          label="Yes"
        />
        <RadioOption
          name="printHandle"
          value="false"
          checked={!withHandle}
          onChange={() => onChange('printHandle', false)}
          label="No"
        />
      </div>

      {withHandle && (
        <div className="mt-2 rounded bg-navy-50 px-2 py-1.5">
          <div className="flex items-end justify-between gap-1.5">
            <span className="text-[9px] font-medium text-slate-600">Handle Cost</span>
            <span className="text-xs font-bold text-navy-900">{formatINR(handleCost)}</span>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
