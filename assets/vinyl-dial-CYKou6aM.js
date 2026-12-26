var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { vinyl } from '../prints';

export default element({
  id: 'vinyl-dial', kind: 'slider', name: 'Vinyl steps',
  line: 'Drag the record along the steps, or use the arrow keys.', paper: '#ffcaa9',
  sample: '<div><input type="range" value="44" aria-label="Vinyl level"></div>',
  params: paints('#ff6838', '#ffe557'),
  setup(s) { return dial(s, vinyl, 'steps'); },
});
`;export{e as default};