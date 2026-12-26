var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-latch', kind: 'toggle', name: 'Cherry roll',
  line: 'The knob rolls to the other side as the cherry changes sides.', paper: '#ffd2e6',
  sample: '<button type="button" aria-label="Enable Cherry"></button>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return latch(s, cherry, 'roll'); },
});
`;export{e as default};