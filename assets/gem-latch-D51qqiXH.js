var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-latch', kind: 'toggle', name: 'Crystal squeeze',
  line: 'The knob squashes in the middle as the diamond changes sides.', paper: '#ffdee4',
  sample: '<button type="button" aria-label="Enable Crystal"></button>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return latch(s, gem, 'squash'); },
});
`;export{e as default};