var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-latch', kind: 'toggle', name: 'Blink bounce',
  line: 'The knob bounces twice as the eye changes sides.', paper: '#f8aac9',
  sample: '<button type="button" aria-label="Enable Blink"></button>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return latch(s, eye, 'bounce'); },
});
`;export{e as default};