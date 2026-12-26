var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-flock', kind: 'cursor', name: 'Vinyl chain',
  line: 'Move the pointer to lead a chain of record prints.', paper: '#ffcaa9',
  sample: '<div></div>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return flock(s, vinyl, 'chain'); },
});
`;export{e as default};