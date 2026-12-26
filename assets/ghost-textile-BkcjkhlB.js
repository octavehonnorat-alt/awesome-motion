var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-textile', kind: 'surface', name: 'Phantom compass',
  line: 'Each ghost turns to face your pointer.', paper: '#b99cff',
  sample: '<div></div>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return textile(s, ghost, 'tilt'); },
});
`;export{e as default};