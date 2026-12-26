var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-latch', kind: 'toggle', name: 'Voltage roll',
  line: 'The knob rolls to the other side as the bolt changes sides.', paper: '#bdb6fa',
  sample: '<button type="button" aria-label="Enable Voltage"></button>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return latch(s, bolt, 'roll'); },
});
`;export{e as default};