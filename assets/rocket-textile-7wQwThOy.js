var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-textile', kind: 'surface', name: 'Liftoff weave',
  line: 'Move through undulating columns of rocket prints.', paper: '#b6c4ff',
  sample: '<div></div>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return textile(s, rocket, 'weave'); },
});
`;export{e as default};