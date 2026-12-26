var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-lettering', kind: 'type', name: 'Saturn wave type',
  line: 'A planet rides above the letters as they wave.', paper: '#bce8ff',
  sample: '<h2>Orbit</h2>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return lettering(s, saturn, 'wave'); },
});
`;export{e as default};