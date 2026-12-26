var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-curtain', kind: 'reveal', name: 'Novan iris',
  line: 'The star leads an iris reveal. Click to replay.', paper: '#ffb2ca',
  sample: '<button type="button">Spark it ↻</button>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return curtain(s, nova, 'circle'); },
});
`;export{e as default};