var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-badge', kind: 'button', name: 'Sonar tag',
  line: 'Press the tag to set the radar in motion.', paper: '#a9e3ce',
  sample: '<button type="button">Scan now</button>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return badge(s, radar, 'tag'); },
});
`;export{e as default};