var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-latch', kind: 'toggle', name: 'Monarch vault',
  line: 'The knob leaps across the track as the butterfly changes sides.', paper: '#b4efce',
  sample: '<button type="button" aria-label="Enable Monarch"></button>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return latch(s, butterfly, 'vault'); },
});
`;export{e as default};