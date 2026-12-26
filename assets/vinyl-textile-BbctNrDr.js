var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-textile', kind: 'surface', name: 'Vinyl weave',
  line: 'Move through undulating columns of record prints.', paper: '#ffcaa9',
  sample: '<div></div>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return textile(s, vinyl, 'weave'); },
});
`;export{e as default};