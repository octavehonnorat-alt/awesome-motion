var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-latch', kind: 'toggle', name: 'Phantom squeeze',
  line: 'The knob squashes in the middle as the ghost changes sides.', paper: '#b99cff',
  sample: '<button type="button" aria-label="Enable Phantom"></button>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return latch(s, ghost, 'squash'); },
});
`;export{e as default};