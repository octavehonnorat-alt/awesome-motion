var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-flock', kind: 'cursor', name: 'Cherry swarm',
  line: 'Move the pointer to lead a swarm of cherry prints.', paper: '#ffd2e6',
  sample: '<div></div>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return flock(s, cherry, 'swarm'); },
});
`;export{e as default};