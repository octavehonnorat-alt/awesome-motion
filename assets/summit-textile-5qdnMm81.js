var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-textile', kind: 'surface', name: 'Alpine ripples',
  line: 'Waves of mountain prints grow from the pointer.', paper: '#d4e5ff',
  sample: '<div></div>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return textile(s, summit, 'ripple'); },
});
`;export{e as default};