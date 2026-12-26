var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-badge', kind: 'button', name: 'Drizzle bubble',
  line: 'Press the bubble to set the cloud in motion.', paper: '#b9e8ff',
  sample: '<button type="button">Forecast</button>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return badge(s, cloud, 'bubble'); },
});
`;export{e as default};