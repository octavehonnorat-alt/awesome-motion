var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-chase', kind: 'loader', name: 'Koi echoes',
  line: 'Two smaller copies chase the fish.', paper: '#89e2e4',
  sample: '<div></div>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return chase(s, koi, 'echo'); },
});
`;export{e as default};