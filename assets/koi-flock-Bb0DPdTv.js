var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-flock', kind: 'cursor', name: 'Koi chain',
  line: 'Move the pointer to lead a chain of fish prints.', paper: '#89e2e4',
  sample: '<div></div>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return flock(s, koi, 'chain'); },
});
`;export{e as default};