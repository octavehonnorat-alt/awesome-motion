var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-curtain', kind: 'reveal', name: 'Sonar blinds',
  line: 'The radar leads a blinds reveal. Click to replay.', paper: '#a9e3ce',
  sample: '<button type="button">Scan now ↻</button>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return curtain(s, radar, 'blinds'); },
});
`;export{e as default};