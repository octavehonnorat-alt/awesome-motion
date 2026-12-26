var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-chase', kind: 'loader', name: 'Vinyl orbit',
  line: 'Dots circle a moving record.', paper: '#ffcaa9',
  sample: '<div></div>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return chase(s, vinyl, 'orbit'); },
});
`;export{e as default};