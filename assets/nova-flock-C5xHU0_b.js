var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-flock', kind: 'cursor', name: 'Nova swarm',
  line: 'Move the pointer to lead a swarm of star prints.', paper: '#ffb2ca',
  sample: '<div></div>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return flock(s, nova, 'swarm'); },
});
`;export{e as default};