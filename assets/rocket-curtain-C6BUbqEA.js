var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-curtain', kind: 'reveal', name: 'Liftoff split',
  line: 'The rocket leads a split reveal. Click to replay.', paper: '#b6c4ff',
  sample: '<button type="button">Launch ↻</button>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return curtain(s, rocket, 'split'); },
});
`;export{e as default};