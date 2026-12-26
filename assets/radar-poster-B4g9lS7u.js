var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-poster', kind: 'card', name: 'Sonar snapshot',
  line: 'Tilt the snapshot to bring the radar to life.', paper: '#a9e3ce',
  sample: '<button type="button">Sonar No. 13</button>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return poster(s, radar, 'polaroid'); },
});
`;export{e as default};