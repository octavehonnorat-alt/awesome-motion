var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-latch', kind: 'toggle', name: 'Alpine bounce',
  line: 'The knob bounces twice as the mountain changes sides.', paper: '#d4e5ff',
  sample: '<button type="button" aria-label="Enable Alpine"></button>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return latch(s, summit, 'bounce'); },
});
`;export{e as default};