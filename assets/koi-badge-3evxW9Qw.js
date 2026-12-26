var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-badge', kind: 'button', name: 'Koi pin',
  line: 'Press the pin to set the fish in motion.', paper: '#89e2e4',
  sample: '<button type="button">Dive in</button>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return badge(s, koi, 'pin'); },
});
`;export{e as default};