var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-lettering', kind: 'type', name: 'Seedling float type',
  line: 'A plant rides above the letters as they float.', paper: '#e2f0be',
  sample: '<h2>Grow</h2>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return lettering(s, sprout, 'float'); },
});
`;export{e as default};