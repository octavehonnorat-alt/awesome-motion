var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-badge', kind: 'button', name: 'Regatta bubble',
  line: 'Press the bubble to set the boat in motion.', paper: '#b0eaff',
  sample: '<button type="button">Set sail</button>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return badge(s, sail, 'bubble'); },
});
`;export{e as default};