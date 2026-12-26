var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-toy', kind: 'object', name: 'Alpine jumps',
  line: 'The sun travels behind two peaks. Click and the mountain jumps.', paper: '#d4e5ff',
  sample: '<button type="button" aria-label="Animate the mountain"></button>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return toy(s, summit, 'jump'); },
});
`;export{e as default};