var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-poster', kind: 'card', name: 'Liftoff postcard',
  line: 'Tilt the postcard to bring the rocket to life.', paper: '#b6c4ff',
  sample: '<button type="button">Liftoff No. 16</button>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return poster(s, rocket, 'postage'); },
});
`;export{e as default};