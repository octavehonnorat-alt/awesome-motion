var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-dial', kind: 'slider', name: 'Sonar slope',
  line: 'Drag the radar along the slope, or use the arrow keys.', paper: '#a9e3ce',
  sample: '<div><input type="range" value="44" aria-label="Sonar level"></div>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return dial(s, radar, 'slope'); },
});
`;export{e as default};