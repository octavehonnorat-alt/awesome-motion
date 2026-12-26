var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-flock', kind: 'cursor', name: 'Voltage halo',
  line: 'Move the pointer to lead a halo of bolt prints.', paper: '#bdb6fa',
  sample: '<div></div>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return flock(s, bolt, 'halo'); },
});
`;export{e as default};