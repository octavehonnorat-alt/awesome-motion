var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-toy', kind: 'object', name: 'Monarch stretches',
  line: 'Two pairs of wings fold together. Click and the butterfly stretches.', paper: '#b4efce',
  sample: '<button type="button" aria-label="Animate the butterfly"></button>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return toy(s, butterfly, 'stretch'); },
});
`;export{e as default};