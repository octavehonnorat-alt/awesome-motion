var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-flock', kind: 'cursor', name: 'Sonar swarm',
  line: 'Move the pointer to lead a swarm of radar prints.', paper: '#a9e3ce',
  sample: '<div></div>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return flock(s, radar, 'swarm'); },
});
`;export{e as default};