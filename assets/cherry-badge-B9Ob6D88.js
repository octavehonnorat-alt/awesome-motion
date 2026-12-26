var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-badge', kind: 'button', name: 'Cherry key',
  line: 'Press the key to set the cherry in motion.', paper: '#ffd2e6',
  sample: '<button type="button">Pick two</button>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return badge(s, cherry, 'key'); },
});
`;export{e as default};