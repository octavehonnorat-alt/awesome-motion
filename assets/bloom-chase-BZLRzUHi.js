var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-chase', kind: 'loader', name: 'Dahlia trail',
  line: 'A blossom leaves a dotted tail behind.', paper: '#f9c4df',
  sample: '<div></div>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return chase(s, bloom, 'tail'); },
});
`;export{e as default};