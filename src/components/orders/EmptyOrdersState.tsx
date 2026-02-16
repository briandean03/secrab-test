import { LuPackage } from 'react-icons/lu';

interface Props {
  message: string;
}

export default function EmptyOrdersState({ message }: Props) {
  return (
    <div className="text-center py-12">
      <LuPackage className="mx-auto h-12 w-12 text-gray-400" />
      <h3 className="mt-2 text-sm font-medium text-gray-900">No Orders Found</h3>
      <p className="mt-1 text-sm text-gray-500">{message}</p>
    </div>
  );
}