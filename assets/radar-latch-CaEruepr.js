var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-latch', kind: 'toggle', name: 'Sonar step',
  line: 'The knob eases into place as the radar changes sides.', paper: '#a9e3ce',
  sample: '<button type="button" aria-label="Enable Sonar"></button>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return latch(s, radar, 'step'); },
});
`;export{e as default};