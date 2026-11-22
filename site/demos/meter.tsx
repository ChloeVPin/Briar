import { Meter } from '@briar-ui/react/meter';

export default function MeterDemo() {
  return (
    <Meter.Root value={62}>
      <Meter.Label>Storage used</Meter.Label>
      <Meter.Value />
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}
