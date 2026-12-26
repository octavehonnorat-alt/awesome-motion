var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-dial', kind: 'slider', name: 'Liftoff slope',
  line: 'Drag the rocket along the slope, or use the arrow keys.', paper: '#b6c4ff',
  sample: '<div><input type="range" value="44" aria-label="Liftoff level"></div>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return dial(s, rocket, 'slope'); },
});
`;export{e as default};