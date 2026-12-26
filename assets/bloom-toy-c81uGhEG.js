var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-toy', kind: 'object', name: 'Dahlia swings',
  line: 'Three layers of petals turn in opposite directions. Click and the blossom swings.', paper: '#f9c4df',
  sample: '<button type="button" aria-label="Animate the blossom"></button>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return toy(s, bloom, 'swing'); },
});
`;export{e as default};