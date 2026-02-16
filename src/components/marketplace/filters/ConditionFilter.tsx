import { Condition } from '../../../types';

interface Props {
  selectedCondition: Condition | null;
  onConditionChange: (condition: Condition | null) => void;
}

const conditions: Condition[] = ['New', 'Used', 'Refurbished'];

export default function ConditionFilter({ selectedCondition, onConditionChange }: Props) {
  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-900">Condition</h3>
      <div className="space-y-1">
        <button
          onClick={() => onConditionChange(null)}
          className={`w-full text-left px-2 py-1 rounded-md text-sm ${
            !selectedCondition
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          Any Condition
        </button>
        {conditions.map((condition) => (
          <button
            key={condition}
            onClick={() => onConditionChange(condition)}
            className={`w-full text-left px-2 py-1 rounded-md text-sm ${
              selectedCondition === condition
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {condition}
          </button>
        ))}
      </div>
    </div>
  );
}