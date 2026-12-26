var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-dial', kind: 'slider', name: 'Drizzle arch',
  line: 'Drag the cloud along the arch, or use the arrow keys.', paper: '#b9e8ff',
  sample: '<div><input type="range" value="44" aria-label="Drizzle level"></div>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return dial(s, cloud, 'arch'); },
});
`;export{e as default};