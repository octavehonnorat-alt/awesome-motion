var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-textile', kind: 'surface', name: 'Dahlia ripples',
  line: 'Waves of blossom prints grow from the pointer.', paper: '#f9c4df',
  sample: '<div></div>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return textile(s, bloom, 'ripple'); },
});
`;export{e as default};