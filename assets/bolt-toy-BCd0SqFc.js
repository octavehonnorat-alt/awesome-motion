var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-toy', kind: 'object', name: 'Voltage spins',
  line: 'A lightning bolt shakes out sparks. Click and the bolt spins.', paper: '#bdb6fa',
  sample: '<button type="button" aria-label="Animate the bolt"></button>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return toy(s, bolt, 'spin'); },
});
`;export{e as default};