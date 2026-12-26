var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-badge', kind: 'button', name: 'Saturn tag',
  line: 'Press the tag to set the planet in motion.', paper: '#bce8ff',
  sample: '<button type="button">Explore</button>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return badge(s, saturn, 'tag'); },
});
`;export{e as default};