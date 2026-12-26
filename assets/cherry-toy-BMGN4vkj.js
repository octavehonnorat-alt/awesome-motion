var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-toy', kind: 'object', name: 'Cherry stretches',
  line: 'Two cherries swing on a single stem. Click and the cherry stretches.', paper: '#ffd2e6',
  sample: '<button type="button" aria-label="Animate the cherry"></button>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return toy(s, cherry, 'stretch'); },
});
`;export{e as default};