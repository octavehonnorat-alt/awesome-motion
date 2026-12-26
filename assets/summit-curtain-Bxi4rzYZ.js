var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-curtain', kind: 'reveal', name: 'Alpine split',
  line: 'The mountain leads a split reveal. Click to replay.', paper: '#d4e5ff',
  sample: '<button type="button">Hike up ↻</button>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return curtain(s, summit, 'split'); },
});
`;export{e as default};