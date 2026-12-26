var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-curtain', kind: 'reveal', name: 'Vinyl blinds',
  line: 'The record leads a blinds reveal. Click to replay.', paper: '#ffcaa9',
  sample: '<button type="button">Play sides ↻</button>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return curtain(s, vinyl, 'blinds'); },
});
`;export{e as default};