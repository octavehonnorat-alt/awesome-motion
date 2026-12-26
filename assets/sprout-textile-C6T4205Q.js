var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-textile', kind: 'surface', name: 'Seedling wall',
  line: 'Sweep across offset rows of plant prints.', paper: '#e2f0be',
  sample: '<div></div>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return textile(s, sprout, 'brick'); },
});
`;export{e as default};