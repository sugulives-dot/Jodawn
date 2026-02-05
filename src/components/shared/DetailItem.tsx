
import { toProperCase } from '@/lib/utils';

export const DetailItem = ({ label, value }: { label: string, value: string | number | undefined }) => (
  <div className="flex justify-between py-2 text-sm border-b border-border/20 last:border-b-0">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-right truncate">{value ? toProperCase(String(value)) : ''}</span>
  </div>
);
