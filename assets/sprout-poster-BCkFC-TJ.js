var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-poster', kind: 'card', name: 'Seedling sleeve',
  line: 'Tilt the sleeve to bring the plant to life.', paper: '#e2f0be',
  sample: '<button type="button">Seedling No. 10</button>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return poster(s, sprout, 'cover'); },
});
`;export{e as default};