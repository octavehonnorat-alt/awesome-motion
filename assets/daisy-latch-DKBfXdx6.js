var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-latch', kind: 'toggle', name: 'Daisy vault',
  line: 'The knob leaps across the track as the flower changes sides.', paper: '#d6ccff',
  sample: '<button type="button" aria-label="Enable Daisy"></button>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return latch(s, daisy, 'vault'); },
});
`;export{e as default};