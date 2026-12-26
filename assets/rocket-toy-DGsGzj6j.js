var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-toy', kind: 'object', name: 'Liftoff spins',
  line: 'The engine fires under a tilting rocket. Click and the rocket spins.', paper: '#b6c4ff',
  sample: '<button type="button" aria-label="Animate the rocket"></button>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return toy(s, rocket, 'spin'); },
});
`;export{e as default};