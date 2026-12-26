var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { ghost } from '../prints';

export default element({
  id: 'ghost-lettering', kind: 'type', name: 'Phantom wave type',
  line: 'A ghost rides above the letters as they wave.', paper: '#b99cff',
  sample: '<h2>Boo</h2>',
  params: paints('#fffefa', '#ff87bc'),
  setup(s) { return lettering(s, ghost, 'wave'); },
});
`;export{e as default};