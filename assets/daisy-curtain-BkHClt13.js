var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-curtain', kind: 'reveal', name: 'Daisy fold',
  line: 'The flower leads a fold reveal. Click to replay.', paper: '#d6ccff',
  sample: '<button type="button">Open up ↻</button>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return curtain(s, daisy, 'fold'); },
});
`;export{e as default};