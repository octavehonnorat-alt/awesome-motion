var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-chase', kind: 'loader', name: 'Monarch trail',
  line: 'A butterfly leaves a dotted tail behind.', paper: '#b4efce',
  sample: '<div></div>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return chase(s, butterfly, 'tail'); },
});
`;export{e as default};