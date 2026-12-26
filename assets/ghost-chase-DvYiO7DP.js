var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-chase', kind: 'loader', name: 'Phantom duet',
  line: 'Two prints of a ghost pull each other along a dotted path.', paper: '#b99cff',
  sample: '<div></div>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return chase(s, ghost, 'pair'); },
});
`;export{e as default};