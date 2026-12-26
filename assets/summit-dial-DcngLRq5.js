var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-dial', kind: 'slider', name: 'Alpine steps',
  line: 'Drag the mountain along the steps, or use the arrow keys.', paper: '#d4e5ff',
  sample: '<div><input type="range" value="44" aria-label="Alpine level"></div>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return dial(s, summit, 'steps'); },
});
`;export{e as default};