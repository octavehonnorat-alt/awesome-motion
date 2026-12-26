var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-dial', kind: 'slider', name: 'Crystal wave',
  line: 'Drag the diamond along the wave, or use the arrow keys.', paper: '#ffdee4',
  sample: '<div><input type="range" value="44" aria-label="Crystal level"></div>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return dial(s, gem, 'wave'); },
});
`;export{e as default};