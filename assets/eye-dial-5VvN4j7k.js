var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-dial', kind: 'slider', name: 'Blink arch',
  line: 'Drag the eye along the arch, or use the arrow keys.', paper: '#f8aac9',
  sample: '<div><input type="range" value="44" aria-label="Blink level"></div>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return dial(s, eye, 'arch'); },
});
`;export{e as default};