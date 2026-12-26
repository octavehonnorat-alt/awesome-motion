var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-curtain', kind: 'reveal', name: 'Monarch fold',
  line: 'The butterfly leads a fold reveal. Click to replay.', paper: '#b4efce',
  sample: '<button type="button">Flutter ↻</button>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return curtain(s, butterfly, 'fold'); },
});
`;export{e as default};