var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-toy', kind: 'object', name: 'Drizzle jumps',
  line: 'A cloud drops rain in five beats. Click and the cloud jumps.', paper: '#b9e8ff',
  sample: '<button type="button" aria-label="Animate the cloud"></button>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return toy(s, cloud, 'jump'); },
});
`;export{e as default};