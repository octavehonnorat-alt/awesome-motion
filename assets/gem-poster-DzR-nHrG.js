var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-poster', kind: 'card', name: 'Crystal deck',
  line: 'Tilt the deck to bring the diamond to life.', paper: '#ffdee4',
  sample: '<button type="button">Crystal No. 12</button>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return poster(s, gem, 'deck'); },
});
`;export{e as default};