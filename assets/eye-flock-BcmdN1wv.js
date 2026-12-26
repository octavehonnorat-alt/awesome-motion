var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-flock', kind: 'cursor', name: 'Blink chain',
  line: 'Move the pointer to lead a chain of eye prints.', paper: '#f8aac9',
  sample: '<div></div>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return flock(s, eye, 'chain'); },
});
`;export{e as default};