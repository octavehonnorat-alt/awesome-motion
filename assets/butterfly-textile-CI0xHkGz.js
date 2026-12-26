var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-textile', kind: 'surface', name: 'Monarch weave',
  line: 'Move through undulating columns of butterfly prints.', paper: '#b4efce',
  sample: '<div></div>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return textile(s, butterfly, 'weave'); },
});
`;export{e as default};