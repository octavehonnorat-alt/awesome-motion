var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-badge', kind: 'button', name: 'Phantom stamp',
  line: 'Press the stamp to set the ghost in motion.', paper: '#b99cff',
  sample: '<button type="button">Boo!</button>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return badge(s, ghost, 'stamp'); },
});
`;export{e as default};