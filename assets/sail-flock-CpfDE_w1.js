var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-flock', kind: 'cursor', name: 'Regatta halo',
  line: 'Move the pointer to lead a halo of boat prints.', paper: '#b0eaff',
  sample: '<div></div>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return flock(s, sail, 'halo'); },
});
`;export{e as default};