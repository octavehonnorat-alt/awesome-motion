var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-textile', kind: 'surface', name: 'Citrus scatter',
  line: 'Stir a loose pattern of slice prints.', paper: '#fff0a3',
  sample: '<div></div>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return textile(s, orange, 'scatter'); },
});
`;export{e as default};