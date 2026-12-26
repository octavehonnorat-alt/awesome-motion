var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-dial', kind: 'slider', name: 'Citrus valley',
  line: 'Drag the slice along the valley, or use the arrow keys.', paper: '#fff0a3',
  sample: '<div><input type="range" value="44" aria-label="Citrus level"></div>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return dial(s, orange, 'dip'); },
});
`;export{e as default};