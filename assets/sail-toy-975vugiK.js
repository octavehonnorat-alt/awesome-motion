var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-toy', kind: 'object', name: 'Regatta spins',
  line: 'A striped hull rocks on the waves. Click and the boat spins.', paper: '#b0eaff',
  sample: '<button type="button" aria-label="Animate the boat"></button>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return toy(s, sail, 'spin'); },
});
`;export{e as default};