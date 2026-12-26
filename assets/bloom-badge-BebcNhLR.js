var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-badge', kind: 'button', name: 'Dahlia pin',
  line: 'Press the pin to set the blossom in motion.', paper: '#f9c4df',
  sample: '<button type="button">Bloom</button>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return badge(s, bloom, 'pin'); },
});
`;export{e as default};