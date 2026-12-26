var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-dial', kind: 'slider', name: 'Dahlia wave',
  line: 'Drag the blossom along the wave, or use the arrow keys.', paper: '#f9c4df',
  sample: '<div><input type="range" value="44" aria-label="Dahlia level"></div>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return dial(s, bloom, 'wave'); },
});
`;export{e as default};