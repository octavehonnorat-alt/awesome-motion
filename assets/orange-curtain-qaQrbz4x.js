var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-curtain', kind: 'reveal', name: 'Citrus split',
  line: 'The slice leads a split reveal. Click to replay.', paper: '#fff0a3',
  sample: '<button type="button">Squeeze ↻</button>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return curtain(s, orange, 'split'); },
});
`;export{e as default};