var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-poster', kind: 'card', name: 'Saturn pass',
  line: 'Tilt the pass to bring the planet to life.', paper: '#bce8ff',
  sample: '<button type="button">Saturn No. 02</button>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return poster(s, saturn, 'pass'); },
});
`;export{e as default};