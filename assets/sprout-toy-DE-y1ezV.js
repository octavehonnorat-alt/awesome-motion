var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-toy', kind: 'object', name: 'Seedling swings',
  line: 'Four leaves catch the breeze. Click and the plant swings.', paper: '#e2f0be',
  sample: '<button type="button" aria-label="Animate the plant"></button>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return toy(s, sprout, 'swing'); },
});
`;export{e as default};