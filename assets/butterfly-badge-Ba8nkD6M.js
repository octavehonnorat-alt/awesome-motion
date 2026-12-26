var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-badge', kind: 'button', name: 'Monarch stamp',
  line: 'Press the stamp to set the butterfly in motion.', paper: '#b4efce',
  sample: '<button type="button">Flutter</button>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return badge(s, butterfly, 'stamp'); },
});
`;export{e as default};