var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-toy', kind: 'object', name: 'Blink flips',
  line: 'An eye looks both ways and blinks. Click and the eye flips.', paper: '#f8aac9',
  sample: '<button type="button" aria-label="Animate the eye"></button>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return toy(s, eye, 'flip'); },
});
`;export{e as default};