var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-badge', kind: 'button', name: 'Liftoff tag',
  line: 'Press the tag to set the rocket in motion.', paper: '#b6c4ff',
  sample: '<button type="button">Launch</button>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return badge(s, rocket, 'tag'); },
});
`;export{e as default};