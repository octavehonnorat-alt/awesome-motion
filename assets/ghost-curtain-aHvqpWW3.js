var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-curtain', kind: 'reveal', name: 'Phantom iris',
  line: 'The ghost leads an iris reveal. Click to replay.', paper: '#b99cff',
  sample: '<button type="button">Boo! ↻</button>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return curtain(s, ghost, 'circle'); },
});
`;export{e as default};