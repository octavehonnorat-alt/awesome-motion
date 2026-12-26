var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-flock', kind: 'cursor', name: 'Phantom chain',
  line: 'Move the pointer to lead a chain of ghost prints.', paper: '#b99cff',
  sample: '<div></div>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return flock(s, ghost, 'chain'); },
});
`;export{e as default};