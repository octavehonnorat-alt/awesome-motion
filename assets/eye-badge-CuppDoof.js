var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-badge', kind: 'button', name: 'Blink bubble',
  line: 'Press the bubble to set the eye in motion.', paper: '#f8aac9',
  sample: '<button type="button">Peek in</button>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return badge(s, eye, 'bubble'); },
});
`;export{e as default};