var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-toy', kind: 'object', name: 'Koi flips',
  line: 'A fish flicks its tail and blows a bubble. Click and the fish flips.', paper: '#89e2e4',
  sample: '<button type="button" aria-label="Animate the fish"></button>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return toy(s, koi, 'flip'); },
});
`;export{e as default};