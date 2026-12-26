var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-flock', kind: 'cursor', name: 'Seedling mirrors',
  line: 'Four copies of the plant mirror your movements.', paper: '#e2f0be',
  sample: '<div></div>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return flock(s, sprout, 'mirror'); },
});
`;export{e as default};