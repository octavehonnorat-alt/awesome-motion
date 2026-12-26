var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-dial', kind: 'slider', name: 'Phantom valley',
  line: 'Drag the ghost along the valley, or use the arrow keys.', paper: '#b99cff',
  sample: '<div><input type="range" value="44" aria-label="Phantom level"></div>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return dial(s, ghost, 'dip'); },
});
`;export{e as default};