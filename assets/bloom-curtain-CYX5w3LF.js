var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-curtain', kind: 'reveal', name: 'Dahlia blinds',
  line: 'The blossom leads a blinds reveal. Click to replay.', paper: '#f9c4df',
  sample: '<button type="button">Bloom ↻</button>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return curtain(s, bloom, 'blinds'); },
});
`;export{e as default};