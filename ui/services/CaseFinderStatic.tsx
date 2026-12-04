import { FinderPanel, StartStep } from '@/ui/services/FinderParts';

/** The finder's first question as plain links, shown until the script runs. */
export default function CaseFinderStatic() {
  return (
    <FinderPanel question={1}>
      <StartStep mode='links' />
    </FinderPanel>
  );
}
