var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { sprout } from '../prints';

export default element({
  id: 'sprout-curtain', kind: 'reveal', name: 'Seedling iris',
  line: 'The plant leads an iris reveal. Click to replay.', paper: '#e2f0be',
  sample: '<button type="button">Grow one ↻</button>',
  params: paints('#49c971', '#dcf047'),
  setup(s) { return curtain(s, sprout, 'circle'); },
});
`;export{e as default};