var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-toy', kind: 'object', name: 'Vinyl flips',
  line: 'The needle sways over spinning grooves. Click and the record flips.', paper: '#ffcaa9',
  sample: '<button type="button" aria-label="Animate the record"></button>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return toy(s, vinyl, 'flip'); },
});
`;export{e as default};