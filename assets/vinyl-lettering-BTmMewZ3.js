var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-lettering', kind: 'type', name: 'Vinyl stretch type',
  line: 'A record rides above the letters as they stretch.', paper: '#ffcaa9',
  sample: '<h2>Spin</h2>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return lettering(s, vinyl, 'stretch'); },
});
`;export{e as default};