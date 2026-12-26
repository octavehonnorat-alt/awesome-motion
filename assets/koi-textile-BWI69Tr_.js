var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-textile', kind: 'surface', name: 'Koi scatter',
  line: 'Stir a loose pattern of fish prints.', paper: '#89e2e4',
  sample: '<div></div>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return textile(s, koi, 'scatter'); },
});
`;export{e as default};