var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-chase', kind: 'loader', name: 'Citrus relay',
  line: 'Two slices trade places and sizes.', paper: '#fff0a3',
  sample: '<div></div>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return chase(s, orange, 'relay'); },
});
`;export{e as default};