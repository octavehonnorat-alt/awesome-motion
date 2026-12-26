var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-latch', kind: 'toggle', name: 'Koi roll',
  line: 'The knob rolls to the other side as the fish changes sides.', paper: '#89e2e4',
  sample: '<button type="button" aria-label="Enable Koi"></button>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return latch(s, koi, 'roll'); },
});
`;export{e as default};