var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-poster', kind: 'card', name: 'Blink pass',
  line: 'Tilt the pass to bring the eye to life.', paper: '#f8aac9',
  sample: '<button type="button">Blink No. 14</button>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return poster(s, eye, 'pass'); },
});
`;export{e as default};