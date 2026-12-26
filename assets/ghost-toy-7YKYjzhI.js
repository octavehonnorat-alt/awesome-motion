var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-toy', kind: 'object', name: 'Phantom flips',
  line: 'A little ghost ripples its hem. Click and the ghost flips.', paper: '#b99cff',
  sample: '<button type="button" aria-label="Animate the ghost"></button>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return toy(s, ghost, 'flip'); },
});
`;export{e as default};