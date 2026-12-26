var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-poster', kind: 'card', name: 'Cherry deck',
  line: 'Tilt the deck to bring the cherry to life.', paper: '#ffd2e6',
  sample: '<button type="button">Cherry No. 18</button>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return poster(s, cherry, 'deck'); },
});
`;export{e as default};