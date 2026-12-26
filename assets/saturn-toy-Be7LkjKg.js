var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-toy', kind: 'object', name: 'Saturn jumps',
  line: 'A moon circles the tilted rings. Click and the planet jumps.', paper: '#bce8ff',
  sample: '<button type="button" aria-label="Animate the planet"></button>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return toy(s, saturn, 'jump'); },
});
`;export{e as default};