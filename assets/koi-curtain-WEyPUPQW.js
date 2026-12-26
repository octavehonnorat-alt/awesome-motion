var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-curtain', kind: 'reveal', name: 'Koi sweep',
  line: 'The fish leads a sweep reveal. Click to replay.', paper: '#89e2e4',
  sample: '<button type="button">Dive in ↻</button>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return curtain(s, koi, 'sweep'); },
});
`;export{e as default};