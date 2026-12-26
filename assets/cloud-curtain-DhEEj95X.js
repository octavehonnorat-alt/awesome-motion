var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-curtain', kind: 'reveal', name: 'Drizzle fold',
  line: 'The cloud leads a fold reveal. Click to replay.', paper: '#b9e8ff',
  sample: '<button type="button">Forecast ↻</button>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return curtain(s, cloud, 'fold'); },
});
`;export{e as default};