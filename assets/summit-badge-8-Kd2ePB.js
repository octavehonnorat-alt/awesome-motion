var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-badge', kind: 'button', name: 'Alpine key',
  line: 'Press the key to set the mountain in motion.', paper: '#d4e5ff',
  sample: '<button type="button">Hike up</button>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return badge(s, summit, 'key'); },
});
`;export{e as default};