var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-poster', kind: 'card', name: 'Koi postcard',
  line: 'Tilt the postcard to bring the fish to life.', paper: '#89e2e4',
  sample: '<button type="button">Koi No. 09</button>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return poster(s, koi, 'postage'); },
});
`;export{e as default};