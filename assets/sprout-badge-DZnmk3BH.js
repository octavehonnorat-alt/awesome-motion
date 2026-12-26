var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-badge', kind: 'button', name: 'Seedling tag',
  line: 'Press the tag to set the plant in motion.', paper: '#e2f0be',
  sample: '<button type="button">Grow one</button>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return badge(s, sprout, 'tag'); },
});
`;export{e as default};