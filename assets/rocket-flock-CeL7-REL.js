var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-flock', kind: 'cursor', name: 'Liftoff halo',
  line: 'Move the pointer to lead a halo of rocket prints.', paper: '#b6c4ff',
  sample: '<div></div>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return flock(s, rocket, 'halo'); },
});
`;export{e as default};