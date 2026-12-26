var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-lettering', kind: 'type', name: 'Regatta wave type',
  line: 'A boat rides above the letters as they wave.', paper: '#b0eaff',
  sample: '<h2>Tide</h2>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return lettering(s, sail, 'wave'); },
});
`;export{e as default};