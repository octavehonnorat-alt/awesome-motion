var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-flock', kind: 'cursor', name: 'Dahlia mirrors',
  line: 'Four copies of the blossom mirror your movements.', paper: '#f9c4df',
  sample: '<div></div>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return flock(s, bloom, 'mirror'); },
});
`;export{e as default};