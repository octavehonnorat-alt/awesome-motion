var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-poster', kind: 'card', name: 'Dahlia pass',
  line: 'Tilt the pass to bring the blossom to life.', paper: '#f9c4df',
  sample: '<button type="button">Dahlia No. 20</button>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return poster(s, bloom, 'pass'); },
});
`;export{e as default};