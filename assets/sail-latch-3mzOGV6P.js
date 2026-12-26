var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-latch', kind: 'toggle', name: 'Regatta step',
  line: 'The knob eases into place as the boat changes sides.', paper: '#b0eaff',
  sample: '<button type="button" aria-label="Enable Regatta"></button>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return latch(s, sail, 'step'); },
});
`;export{e as default};