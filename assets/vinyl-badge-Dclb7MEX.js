var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-badge', kind: 'button', name: 'Vinyl key',
  line: 'Press the key to set the record in motion.', paper: '#ffcaa9',
  sample: '<button type="button">Play sides</button>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return badge(s, vinyl, 'key'); },
});
`;export{e as default};