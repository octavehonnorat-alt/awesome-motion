var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-chase', kind: 'loader', name: 'Seedling orbit',
  line: 'Dots circle a moving plant.', paper: '#e2f0be',
  sample: '<div></div>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return chase(s, sprout, 'orbit'); },
});
`;export{e as default};