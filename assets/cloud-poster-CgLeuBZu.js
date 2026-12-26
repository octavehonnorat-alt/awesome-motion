var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-poster', kind: 'card', name: 'Drizzle sleeve',
  line: 'Tilt the sleeve to bring the cloud to life.', paper: '#b9e8ff',
  sample: '<button type="button">Drizzle No. 17</button>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return poster(s, cloud, 'cover'); },
});
`;export{e as default};