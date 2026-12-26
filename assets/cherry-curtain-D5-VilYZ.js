var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-curtain', kind: 'reveal', name: 'Cherry sweep',
  line: 'The cherry leads a sweep reveal. Click to replay.', paper: '#ffd2e6',
  sample: '<button type="button">Pick two ↻</button>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return curtain(s, cherry, 'sweep'); },
});
`;export{e as default};