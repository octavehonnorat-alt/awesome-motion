var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-chase', kind: 'loader', name: 'Cherry relay',
  line: 'Two cherries trade places and sizes.', paper: '#ffd2e6',
  sample: '<div></div>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return chase(s, cherry, 'relay'); },
});
`;export{e as default};