var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-poster', kind: 'card', name: 'Vinyl sleeve',
  line: 'Tilt the sleeve to bring the record to life.', paper: '#ffcaa9',
  sample: '<button type="button">Vinyl No. 04</button>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return poster(s, vinyl, 'cover'); },
});
`;export{e as default};