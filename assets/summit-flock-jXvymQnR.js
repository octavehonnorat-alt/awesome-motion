var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-flock', kind: 'cursor', name: 'Alpine fan',
  line: 'Move the pointer to lead a fan of mountain prints.', paper: '#d4e5ff',
  sample: '<div></div>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return flock(s, summit, 'fan'); },
});
`;export{e as default};