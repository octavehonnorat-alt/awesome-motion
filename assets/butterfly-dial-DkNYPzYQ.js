var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-dial', kind: 'slider', name: 'Monarch valley',
  line: 'Drag the butterfly along the valley, or use the arrow keys.', paper: '#b4efce',
  sample: '<div><input type="range" value="44" aria-label="Monarch level"></div>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return dial(s, butterfly, 'dip'); },
});
`;export{e as default};