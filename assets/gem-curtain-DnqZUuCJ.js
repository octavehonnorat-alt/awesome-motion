var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-curtain', kind: 'reveal', name: 'Crystal iris',
  line: 'The diamond leads an iris reveal. Click to replay.', paper: '#ffdee4',
  sample: '<button type="button">Polish ↻</button>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return curtain(s, gem, 'circle'); },
});
`;export{e as default};