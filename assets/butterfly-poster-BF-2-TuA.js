var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-poster', kind: 'card', name: 'Monarch pass',
  line: 'Tilt the pass to bring the butterfly to life.', paper: '#b4efce',
  sample: '<button type="button">Monarch No. 08</button>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return poster(s, butterfly, 'pass'); },
});
`;export{e as default};