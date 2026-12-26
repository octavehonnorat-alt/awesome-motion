var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-toy', kind: 'object', name: 'Nova stretches',
  line: 'A star stretches its points. Click and the star stretches.', paper: '#ffb2ca',
  sample: '<button type="button" aria-label="Animate the star"></button>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return toy(s, nova, 'stretch'); },
});
`;export{e as default};