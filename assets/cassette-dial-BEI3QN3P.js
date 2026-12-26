var e=`import { element } from 'tachyscope';
import { dial, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-dial', kind: 'slider', name: 'Mixtape steps',
  line: 'Drag the tape along the steps, or use the arrow keys.', paper: '#cfc4ff',
  sample: '<div><input type="range" value="44" aria-label="Mixtape level"></div>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return dial(s, cassette, 'steps'); },
});
`;export{e as default};