var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-poster', kind: 'card', name: 'Alpine snapshot',
  line: 'Tilt the snapshot to bring the mountain to life.', paper: '#d4e5ff',
  sample: '<button type="button">Alpine No. 07</button>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return poster(s, summit, 'polaroid'); },
});
`;export{e as default};