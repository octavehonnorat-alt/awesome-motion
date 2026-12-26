var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-poster', kind: 'card', name: 'Nova postcard',
  line: 'Tilt the postcard to bring the star to life.', paper: '#ffb2ca',
  sample: '<button type="button">Nova No. 03</button>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return poster(s, nova, 'postage'); },
});
`;export{e as default};