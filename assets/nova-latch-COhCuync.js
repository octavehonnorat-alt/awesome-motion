var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-latch', kind: 'toggle', name: 'Nova squeeze',
  line: 'The knob squashes in the middle as the star changes sides.', paper: '#ffb2ca',
  sample: '<button type="button" aria-label="Enable Nova"></button>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return latch(s, nova, 'squash'); },
});
`;export{e as default};