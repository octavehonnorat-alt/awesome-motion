var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-poster', kind: 'card', name: 'Daisy snapshot',
  line: 'Tilt the snapshot to bring the flower to life.', paper: '#d6ccff',
  sample: '<button type="button">Daisy No. 01</button>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return poster(s, daisy, 'polaroid'); },
});
`;export{e as default};