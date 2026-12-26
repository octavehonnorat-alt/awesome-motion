var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-dial', kind: 'slider', name: 'Koi wave',
  line: 'Drag the fish along the wave, or use the arrow keys.', paper: '#89e2e4',
  sample: '<div><input type="range" value="44" aria-label="Koi level"></div>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return dial(s, koi, 'wave'); },
});
`;export{e as default};