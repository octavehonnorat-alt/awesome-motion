var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-textile', kind: 'surface', name: 'Drizzle scatter',
  line: 'Stir a loose pattern of cloud prints.', paper: '#b9e8ff',
  sample: '<div></div>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return textile(s, cloud, 'scatter'); },
});
`;export{e as default};