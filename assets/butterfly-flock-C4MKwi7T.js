var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-flock', kind: 'cursor', name: 'Monarch swarm',
  line: 'Move the pointer to lead a swarm of butterfly prints.', paper: '#b4efce',
  sample: '<div></div>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return flock(s, butterfly, 'swarm'); },
});
`;export{e as default};