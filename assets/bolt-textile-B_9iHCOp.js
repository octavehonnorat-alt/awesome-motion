var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-textile', kind: 'surface', name: 'Voltage ripples',
  line: 'Waves of bolt prints grow from the pointer.', paper: '#bdb6fa',
  sample: '<div></div>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return textile(s, bolt, 'ripple'); },
});
`;export{e as default};