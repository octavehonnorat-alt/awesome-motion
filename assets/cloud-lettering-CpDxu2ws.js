var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-lettering', kind: 'type', name: 'Drizzle fan type',
  line: 'A cloud rides above the letters as they fan.', paper: '#b9e8ff',
  sample: '<h2>Rain</h2>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return lettering(s, cloud, 'fan'); },
});
`;export{e as default};