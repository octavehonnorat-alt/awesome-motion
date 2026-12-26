var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-latch', kind: 'toggle', name: 'Liftoff bounce',
  line: 'The knob bounces twice as the rocket changes sides.', paper: '#b6c4ff',
  sample: '<button type="button" aria-label="Enable Liftoff"></button>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return latch(s, rocket, 'bounce'); },
});
`;export{e as default};