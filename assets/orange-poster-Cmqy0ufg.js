var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-poster', kind: 'card', name: 'Citrus deck',
  line: 'Tilt the deck to bring the slice to life.', paper: '#fff0a3',
  sample: '<button type="button">Citrus No. 05</button>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return poster(s, orange, 'deck'); },
});
`;export{e as default};