var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-poster', kind: 'card', name: 'Regatta deck',
  line: 'Tilt the deck to bring the boat to life.', paper: '#b0eaff',
  sample: '<button type="button">Regatta No. 06</button>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return poster(s, sail, 'deck'); },
});
`;export{e as default};