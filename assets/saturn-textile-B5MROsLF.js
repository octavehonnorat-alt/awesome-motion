var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-textile', kind: 'surface', name: 'Saturn compass',
  line: 'Each planet turns to face your pointer.', paper: '#bce8ff',
  sample: '<div></div>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return textile(s, saturn, 'tilt'); },
});
`;export{e as default};