var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-dial', kind: 'slider', name: 'Saturn slope',
  line: 'Drag the planet along the slope, or use the arrow keys.', paper: '#bce8ff',
  sample: '<div><input type="range" value="44" aria-label="Saturn level"></div>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return dial(s, saturn, 'slope'); },
});
`;export{e as default};