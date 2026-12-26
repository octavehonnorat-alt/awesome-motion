var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-latch', kind: 'toggle', name: 'Citrus bounce',
  line: 'The knob bounces twice as the slice changes sides.', paper: '#fff0a3',
  sample: '<button type="button" aria-label="Enable Citrus"></button>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return latch(s, orange, 'bounce'); },
});
`;export{e as default};