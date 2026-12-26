var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-textile', kind: 'surface', name: 'Blink wall',
  line: 'Sweep across offset rows of eye prints.', paper: '#f8aac9',
  sample: '<div></div>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return textile(s, eye, 'brick'); },
});
`;export{e as default};