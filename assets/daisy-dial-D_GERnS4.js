var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-dial', kind: 'slider', name: 'Daisy wave',
  line: 'Drag the flower along the wave, or use the arrow keys.', paper: '#d6ccff',
  sample: '<div><input type="range" value="44" aria-label="Daisy level"></div>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return dial(s, daisy, 'wave'); },
});
`;export{e as default};