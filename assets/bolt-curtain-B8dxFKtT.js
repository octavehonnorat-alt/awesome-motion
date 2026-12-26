var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-curtain', kind: 'reveal', name: 'Voltage sweep',
  line: 'The bolt leads a sweep reveal. Click to replay.', paper: '#bdb6fa',
  sample: '<button type="button">Power up ↻</button>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return curtain(s, bolt, 'sweep'); },
});
`;export{e as default};