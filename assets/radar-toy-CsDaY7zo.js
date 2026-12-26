var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-toy', kind: 'object', name: 'Sonar stretches',
  line: 'The sweep lights up three signals. Click and the radar stretches.', paper: '#a9e3ce',
  sample: '<button type="button" aria-label="Animate the radar"></button>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return toy(s, radar, 'stretch'); },
});
`;export{e as default};