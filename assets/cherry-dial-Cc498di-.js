var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-dial', kind: 'slider', name: 'Cherry steps',
  line: 'Drag the cherry along the steps, or use the arrow keys.', paper: '#ffd2e6',
  sample: '<div><input type="range" value="44" aria-label="Cherry level"></div>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return dial(s, cherry, 'steps'); },
});
`;export{e as default};