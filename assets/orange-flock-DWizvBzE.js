var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-flock', kind: 'cursor', name: 'Citrus mirrors',
  line: 'Four copies of the slice mirror your movements.', paper: '#fff0a3',
  sample: '<div></div>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return flock(s, orange, 'mirror'); },
});
`;export{e as default};