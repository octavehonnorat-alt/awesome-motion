var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-textile', kind: 'surface', name: 'Cherry wall',
  line: 'Sweep across offset rows of cherry prints.', paper: '#ffd2e6',
  sample: '<div></div>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return textile(s, cherry, 'brick'); },
});
`;export{e as default};