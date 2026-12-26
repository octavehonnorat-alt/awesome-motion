var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-dial', kind: 'slider', name: 'Seedling slope',
  line: 'Drag the plant along the slope, or use the arrow keys.', paper: '#e2f0be',
  sample: '<div><input type="range" value="44" aria-label="Seedling level"></div>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return dial(s, sprout, 'slope'); },
});
`;export{e as default};