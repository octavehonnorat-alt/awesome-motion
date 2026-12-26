var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-chase', kind: 'loader', name: 'Blink trail',
  line: 'An eye leaves a dotted tail behind.', paper: '#f8aac9',
  sample: '<div></div>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return chase(s, eye, 'tail'); },
});
`;export{e as default};