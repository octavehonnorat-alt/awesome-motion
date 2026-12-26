var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { cloud } from '../prints';

export default element({
  id: 'cloud-flock', kind: 'cursor', name: 'Drizzle fan',
  line: 'Move the pointer to lead a fan of cloud prints.', paper: '#b9e8ff',
  sample: '<div></div>',
  params: paints('#5894ff', '#ffe139'),
  setup(s) { return flock(s, cloud, 'fan'); },
});
`;export{e as default};