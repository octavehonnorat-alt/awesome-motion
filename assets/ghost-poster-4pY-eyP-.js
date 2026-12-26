var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-poster', kind: 'card', name: 'Phantom snapshot',
  line: 'Tilt the snapshot to bring the ghost to life.', paper: '#b99cff',
  sample: '<button type="button">Phantom No. 19</button>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return poster(s, ghost, 'polaroid'); },
});
`;export{e as default};