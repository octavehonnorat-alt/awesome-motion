var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-badge', kind: 'button', name: 'Citrus stamp',
  line: 'Press the stamp to set the slice in motion.', paper: '#fff0a3',
  sample: '<button type="button">Squeeze</button>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return badge(s, orange, 'stamp'); },
});
`;export{e as default};