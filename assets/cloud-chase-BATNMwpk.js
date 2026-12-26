var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-chase', kind: 'loader', name: 'Drizzle orbit',
  line: 'Dots circle a moving cloud.', paper: '#b9e8ff',
  sample: '<div></div>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return chase(s, cloud, 'orbit'); },
});
`;export{e as default};