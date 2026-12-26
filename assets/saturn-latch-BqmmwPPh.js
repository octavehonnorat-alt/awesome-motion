var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-latch', kind: 'toggle', name: 'Saturn roll',
  line: 'The knob rolls to the other side as the planet changes sides.', paper: '#bce8ff',
  sample: '<button type="button" aria-label="Enable Saturn"></button>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return latch(s, saturn, 'roll'); },
});
`;export{e as default};