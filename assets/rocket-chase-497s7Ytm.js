var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-chase', kind: 'loader', name: 'Liftoff echoes',
  line: 'Two smaller copies chase the rocket.', paper: '#b6c4ff',
  sample: '<div></div>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return chase(s, rocket, 'echo'); },
});
`;export{e as default};