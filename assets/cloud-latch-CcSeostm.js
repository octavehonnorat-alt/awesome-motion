var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-latch', kind: 'toggle', name: 'Drizzle vault',
  line: 'The knob leaps across the track as the cloud changes sides.', paper: '#b9e8ff',
  sample: '<button type="button" aria-label="Enable Drizzle"></button>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return latch(s, cloud, 'vault'); },
});
`;export{e as default};