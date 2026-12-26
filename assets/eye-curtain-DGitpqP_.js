var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-curtain', kind: 'reveal', name: 'Blink split',
  line: 'The eye leads a split reveal. Click to replay.', paper: '#f8aac9',
  sample: '<button type="button">Peek in ↻</button>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return curtain(s, eye, 'split'); },
});
`;export{e as default};